import { Types } from "mongoose";
import getZernio from "../config/Zernio.js";
import { Account } from "../models/Account.js";
import { User } from "../models/User.js";

export const SUPPORTED_OAUTH_PLATFORMS = [
    "twitter",
    "facebook",
    "linkedin",
    "instagram",
] as const;

export interface ProfileUserLike {
    _id: Types.ObjectId | string;
    name?: string;
    email?: string;
    zernioProfileId?: string;
    createdAt?: Date;
}

type ZernioClient = ReturnType<typeof getZernio>;

const inFlightProfileOps = new Map<string, Promise<string>>();

const extractProfilesList = (data: any): any[] => {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.profiles)) return data.profiles;
    if (Array.isArray(data?.data)) return data.data;
    return [];
};

const extractAccountsList = (data: any): any[] => {
    if (Array.isArray(data?.accounts)) return data.accounts;
    if (Array.isArray(data)) return data;
    return [];
};

const extractZernioErrorInfo = (
    errOrResult: any
): { statusCode?: number; code?: string; message: string } => {
    const errObj = errOrResult?.error ?? errOrResult;
    const statusCode =
        errOrResult?.statusCode ??
        errOrResult?.response?.status ??
        errObj?.statusCode;
    const code = errObj?.code ?? errObj?.body?.code;

    if (typeof errObj === "string") {
        return { statusCode, code, message: errObj };
    }

    const message =
        errObj?.body?.error ||
        errObj?.body?.message ||
        errObj?.error ||
        errObj?.message ||
        "Zernio API request failed";

    return { statusCode, code, message };
};

const assertZernioOk = <T>(result: {
    data?: T;
    error?: any;
    response?: Response;
}): T => {
    if (result?.error) {
        const info = extractZernioErrorInfo(result);
        const error = new Error(info.message) as Error & {
            statusCode?: number;
            code?: string;
        };
        error.statusCode = info.statusCode;
        error.code = info.code;
        throw error;
    }
    return result.data as T;
};

const isNotFoundError = (err: any): boolean => {
    const info = extractZernioErrorInfo(err);
    return info.statusCode === 404;
};

const isConflictError = (err: any): boolean => {
    const info = extractZernioErrorInfo(err);
    return (
        info.statusCode === 409 ||
        info.code === "profile_external_id_conflict"
    );
};

const buildUniqueProfileName = (user: ProfileUserLike): string => {
    const base = (user.name || user.email || "User").trim().slice(0, 48);
    return `${base} (${String(user._id)})`;
};

const findProfileByExternalId = async (
    zernio: ZernioClient,
    userId: string
): Promise<any | null> => {
    const res = await zernio.profiles.listProfiles({
        query: { externalId: userId },
    });
    const data = assertZernioOk(res);
    const profiles = extractProfilesList(data);
    return (
        profiles.find((p) => p?.externalId === userId) ||
        profiles[0] ||
        null
    );
};

const createDedicatedZernioProfile = async (
    zernio: ZernioClient,
    user: ProfileUserLike
): Promise<string> => {
    const userId = String(user._id);

    const existing = await findProfileByExternalId(zernio, userId);
    if (existing) {
        const existingId = existing._id || existing.id;
        if (existingId) {
            await User.findByIdAndUpdate(user._id, { zernioProfileId: existingId });
            user.zernioProfileId = existingId;
            return existingId;
        }
    }

    try {
        const createResult = await zernio.profiles.createProfile({
            body: {
                name: buildUniqueProfileName(user),
                externalId: userId,
            },
        });
        const data = assertZernioOk(createResult);
        const created = (data as any)?.profile || data;
        const pid = created?._id || created?.id;

        if (!pid) {
            throw new Error("Failed to create Zernio profile - no ID returned");
        }

        await User.findByIdAndUpdate(user._id, { zernioProfileId: pid });
        user.zernioProfileId = pid;
        return pid;
    } catch (err: any) {
        if (isConflictError(err)) {
            const recovered = await findProfileByExternalId(zernio, userId);
            const recoveredId = recovered?._id || recovered?.id;
            if (recoveredId) {
                await User.findByIdAndUpdate(user._id, {
                    zernioProfileId: recoveredId,
                });
                user.zernioProfileId = recoveredId;
                return recoveredId;
            }
        }
        throw err;
    }
};

const getZernioProfileSafe = async (
    zernio: ZernioClient,
    profileId: string
): Promise<any | null> => {
    try {
        const res = await zernio.profiles.getProfile({
            path: { profileId },
        });
        const data = assertZernioOk(res);
        return (data as any)?.profile || data || null;
    } catch (err: any) {
        if (isNotFoundError(err)) {
            return null;
        }
        throw err;
    }
};

const syncAccountsForProfile = async (
    zernio: ZernioClient,
    userId: Types.ObjectId | string,
    profileId: string
): Promise<any[]> => {
    const res = await zernio.accounts.listAccounts({
        query: { profileId } as any,
    });
    const data = assertZernioOk(res);
    const zernioAccounts = extractAccountsList(data);

    const syncedAccounts: any[] = [];
    const syncedZernioIds: string[] = [];

    for (const zAccount of zernioAccounts) {
        const zid = zAccount._id || zAccount.id;
        if (!zid) {
            console.warn("Skipping account with no ID", zAccount);
            continue;
        }

        const rawPlatform = (zAccount.platform || zAccount.type || "").toLowerCase();
        const normalizedPlatform = SUPPORTED_OAUTH_PLATFORMS.find((p) =>
            rawPlatform.includes(p)
        );

        if (!normalizedPlatform) {
            console.log(`Skipping unsupported platform: "${rawPlatform}"`);
            continue;
        }

        const existingOther = await Account.findOne({
            zernioAccountId: zid,
            user: { $ne: userId },
        }).select("_id user zernioProfileId");

        if (existingOther) {
            const otherUser = await User.findById(existingOther.user).select(
                "_id zernioProfileId"
            );
            if (otherUser?.zernioProfileId === profileId) {
                console.warn(
                    `Refusing to reassign shared Zernio account ${zid} while profile ${profileId} is still shared`
                );
                continue;
            }
            // Remove stale ownership left over from the legacy shared-profile bug
            await Account.deleteOne({ _id: existingOther._id });
        }

        const account = await Account.findOneAndUpdate(
            { user: userId, zernioAccountId: zid },
            {
                user: userId,
                platform: normalizedPlatform,
                handle:
                    zAccount.username ||
                    zAccount.name ||
                    zAccount.handle ||
                    "Unknown",
                zernioAccountId: zid,
                zernioProfileId: profileId,
                status: "connected",
                avatarUrl:
                    zAccount.avatarUrl ||
                    zAccount.picture ||
                    zAccount.profile_image_url,
            },
            { upsert: true, returnDocument: "after" }
        );

        syncedZernioIds.push(zid);
        syncedAccounts.push(account);
    }

    await Account.deleteMany({
        user: userId,
        zernioAccountId: {
            $exists: true,
            $nin: [null, "", ...syncedZernioIds],
        },
    });

    return syncedAccounts;
};

const pickPrimaryProfileOwner = (
    sharingUsers: ProfileUserLike[],
    remoteProfile: any
): ProfileUserLike => {
    if (remoteProfile?.externalId) {
        const byExternalId = sharingUsers.find(
            (u) => String(u._id) === String(remoteProfile.externalId)
        );
        if (byExternalId) return byExternalId;
    }

    if (remoteProfile?.name) {
        const nameMatches = sharingUsers.filter(
            (u) => `${u.name || u.email}'s workspace` === remoteProfile.name
        );
        if (nameMatches.length === 1) {
            return nameMatches[0];
        }
    }

    return sharingUsers[0];
};

/**
 * Splits a legacy shared Zernio profile so only its primary owner keeps it,
 * while all other users are detached and stripped of shared Account rows.
 * Returns the profileId if the requesting user is the primary owner, or null otherwise.
 */
const reconcileSharedZernioProfile = async (
    zernio: ZernioClient,
    sharedPid: string,
    requestingUser: ProfileUserLike
): Promise<string | null> => {
    const sharingUsers = await User.find({ zernioProfileId: sharedPid })
        .sort({ createdAt: 1, _id: 1 })
        .select("_id name email zernioProfileId createdAt");

    if (sharingUsers.length <= 1) {
        return sharedPid;
    }

    const remoteProfile = await getZernioProfileSafe(zernio, sharedPid);
    if (!remoteProfile) {
        await User.updateMany(
            { _id: { $in: sharingUsers.map((u) => u._id) } },
            { $unset: { zernioProfileId: 1 } }
        );
        await Account.deleteMany({
            user: { $in: sharingUsers.map((u) => u._id) },
            zernioProfileId: sharedPid,
        });
        requestingUser.zernioProfileId = undefined;
        return null;
    }

    const primaryOwner = pickPrimaryProfileOwner(sharingUsers, remoteProfile);
    const otherUserIds = sharingUsers
        .filter((u) => String(u._id) !== String(primaryOwner._id))
        .map((u) => u._id);

    const accountsRes = await zernio.accounts.listAccounts({
        query: { profileId: sharedPid } as any,
    });
    const accountsData = assertZernioOk(accountsRes);
    const sharedZernioAccountIds = extractAccountsList(accountsData)
        .map((a) => a._id || a.id)
        .filter(Boolean);

    if (otherUserIds.length > 0) {
        await User.updateMany(
            { _id: { $in: otherUserIds } },
            { $unset: { zernioProfileId: 1 } }
        );

        const cleanupFilter: any[] = [{ zernioProfileId: sharedPid }];
        if (sharedZernioAccountIds.length > 0) {
            cleanupFilter.push({
                zernioAccountId: { $in: sharedZernioAccountIds },
            });
        }

        await Account.deleteMany({
            user: { $in: otherUserIds },
            $or: cleanupFilter,
        });
    }

    const primaryId = String(primaryOwner._id);
    if (remoteProfile.externalId !== primaryId) {
        try {
            await zernio.profiles.updateProfile({
                path: { profileId: sharedPid },
                body: { externalId: primaryId },
            });
        } catch (err: any) {
            console.warn(
                `Could not bind externalId on legacy profile ${sharedPid}:`,
                extractZernioErrorInfo(err).message
            );
        }
    }

    await syncAccountsForProfile(zernio, primaryOwner._id, sharedPid);

    if (String(requestingUser._id) === primaryId) {
        return sharedPid;
    }

    requestingUser.zernioProfileId = undefined;
    return null;
};

const resolveUserZernioProfile = async (
    user: ProfileUserLike,
    verifyOnZernio: boolean,
    zernio: ZernioClient
): Promise<string> => {
    const userId = String(user._id);

    if (user.zernioProfileId) {
        const currentPid = user.zernioProfileId;
        const isSharedInDb = await User.exists({
            _id: { $ne: user._id },
            zernioProfileId: currentPid,
        });

        if (isSharedInDb) {
            const keptPid = await reconcileSharedZernioProfile(
                zernio,
                currentPid,
                user
            );
            if (keptPid) {
                return keptPid;
            }
        } else if (!verifyOnZernio) {
            return currentPid;
        } else {
            const remoteProfile = await getZernioProfileSafe(zernio, currentPid);
            if (
                remoteProfile &&
                (!remoteProfile.externalId || remoteProfile.externalId === userId)
            ) {
                if (!remoteProfile.externalId) {
                    try {
                        await zernio.profiles.updateProfile({
                            path: { profileId: currentPid },
                            body: { externalId: userId },
                        });
                    } catch (err: any) {
                        if (isConflictError(err)) {
                            const owned = await findProfileByExternalId(
                                zernio,
                                userId
                            );
                            const ownedId = owned?._id || owned?.id;
                            if (ownedId) {
                                await User.findByIdAndUpdate(user._id, {
                                    zernioProfileId: ownedId,
                                });
                                user.zernioProfileId = ownedId;
                                return ownedId;
                            }
                        }
                    }
                }
                return currentPid;
            }

            // Profile was deleted or belongs to a different externalId
            await User.findByIdAndUpdate(user._id, {
                $unset: { zernioProfileId: 1 },
            });
            await Account.deleteMany({
                user: user._id,
                zernioProfileId: currentPid,
            });
            user.zernioProfileId = undefined;
        }
    }

    return createDedicatedZernioProfile(zernio, user);
};

/**
 * Ensures the given user owns a dedicated, non-shared Zernio profile.
 */
export const ensureUserZernioProfile = async (
    user: ProfileUserLike,
    options: { verifyOnZernio?: boolean; zernio?: ZernioClient } = {}
): Promise<string> => {
    const key = String(user._id);
    const existingPromise = inFlightProfileOps.get(key);
    if (existingPromise) {
        return existingPromise;
    }

    const zernio = options.zernio ?? getZernio();
    const runPromise = resolveUserZernioProfile(
        user,
        Boolean(options.verifyOnZernio),
        zernio
    ).finally(() => {
        inFlightProfileOps.delete(key);
    });

    inFlightProfileOps.set(key, runPromise);
    return runPromise;
};

/**
 * Syncs only the authenticated user's dedicated Zernio profile accounts into MongoDB.
 */
export const syncUserZernioAccounts = async (
    user: ProfileUserLike,
    options: { zernio?: ZernioClient } = {}
): Promise<any[]> => {
    const zernio = options.zernio ?? getZernio();
    const profileId = await ensureUserZernioProfile(user, {
        verifyOnZernio: true,
        zernio,
    });
    return syncAccountsForProfile(zernio, user._id, profileId);
};

/**
 * Lightweight guard for account-read and scheduling paths:
 * Only hits Zernio if the user shares a zernioProfileId with another user or has
 * conflicting/unlinked Zernio Account records in MongoDB.
 */
export const ensureUserAccountIsolation = async (
    userId: Types.ObjectId | string,
    options: { zernio?: ZernioClient } = {}
): Promise<void> => {
    const user = await User.findById(userId).select(
        "_id name email zernioProfileId createdAt"
    );
    if (!user) return;

    if (user.zernioProfileId) {
        const isShared = await User.exists({
            _id: { $ne: user._id },
            zernioProfileId: user.zernioProfileId,
        });
        if (isShared) {
            await ensureUserZernioProfile(user, {
                verifyOnZernio: true,
                zernio: options.zernio,
            });
            return;
        }
    }

    const userZernioAccounts = await Account.find({
        user: user._id,
        zernioAccountId: { $exists: true, $nin: [null, ""] },
    })
        .select("_id zernioAccountId")
        .lean();

    if (userZernioAccounts.length === 0) return;

    const zids = userZernioAccounts
        .map((a) => a.zernioAccountId)
        .filter((id): id is string => Boolean(id));

    const hasDuplicateOwnership = await Account.exists({
        user: { $ne: user._id },
        zernioAccountId: { $in: zids },
    });

    if (!user.zernioProfileId || hasDuplicateOwnership) {
        await syncUserZernioAccounts(user, { zernio: options.zernio });
    }
};
