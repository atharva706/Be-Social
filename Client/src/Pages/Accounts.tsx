import { useEffect, useState } from "react";
import { PlusIcon } from "lucide-react";
import AccountList from "../Components/AccountList";
import PlatformPickerModal from "../Components/PlatformPickerModal";
import { Button } from "../Components/ui/Button";
import { Card } from "../Components/ui/Card";
import { Skeleton } from "../Components/ui/Skeleton";
import toast from "react-hot-toast";
import api from "../api/axios";

interface AccountItem {
  _id: string;
  platform: string;
  handle: string;
  status: string;
}

const getErrorMsg = (error: unknown, fallback: string) => {
  if (typeof error === "object" && error !== null) {
    const err = error as { response?: { data?: { message?: string } }; message?: string };
    return err.response?.data?.message || err.message || fallback;
  }
  return fallback;
};

const Accounts = () => {
  const [accounts, setAccounts] = useState<AccountItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [showPlatformPicker, setShowPlatformPicker] = useState(false);

  const fetchAccounts = async (
    isSync = false,
    platform?: string | null,
    successMsg?: string,
  ) => {
    try {
      if (isSync) {
        const label = platform
          ? platform.charAt(0).toUpperCase() + platform.slice(1)
          : "Social Media";
        toast.loading(`Syncing ${label} account...`, { id: "sync" });
      }
      const { data } = await api.get("/api/accounts");
      setAccounts(data);
      if (isSync) {
        const label = platform
          ? platform.charAt(0).toUpperCase() + platform.slice(1)
          : "Social Media";
        const handle = successMsg ? ` ${successMsg}` : "";
        toast.success(`${label}${handle} connected!`, { id: "sync" });
      }
    } catch (error: unknown) {
      toast.dismiss("sync");
      toast.error(getErrorMsg(error, "Failed to load accounts"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const run = async () => {
      const params = new URLSearchParams(window.location.search);
      const connectedPlatform = params.get("connected");
      const connectedUserName = params.get("username");

      const syncNeeded = params.get("sync") === "true";
      const errorMsg = params.get("error");

      window.history.replaceState({}, document.title, window.location.pathname);

      if (connectedPlatform) {
        const label =
          connectedPlatform.charAt(0).toUpperCase() + connectedPlatform.slice(1);
        const handle = connectedUserName ? `(@${connectedUserName})` : "";
        toast.loading(`Syncing ${label} account...`, { id: "sync" });
        try {
          await api.get("/api/oauth/sync");
        } catch (error: unknown) {
          toast.dismiss("sync");
          toast.error(getErrorMsg(error, "Sync failed"));
          setLoading(false);
          return;
        }
        void fetchAccounts(true, connectedPlatform, `${label}${handle} connected!`);
      } else if (errorMsg) {
        toast.error(`Connected failed: ${decodeURIComponent(errorMsg)}`);
        void fetchAccounts();
      } else if (syncNeeded) {
        void fetchAccounts(true, null, "Accounts synced!");
      } else {
        void fetchAccounts();
      }
    };

    void run();
  }, []);

  const handleConnect = async (platformId: string) => {
    setConnecting(platformId);
    try {
      const { data } = await api.get(`/api/oauth/${platformId}/url`);
      window.location.href = data.url;
    } catch (error: unknown) {
      toast.error(getErrorMsg(error, `Failed to connect ${platformId}`));
      setConnecting(null);
    }
  };

  const handleDisconnect = async (accountId: string) => {
    try {
      await api.delete(`/api/accounts/${accountId}`);
      toast.success("Account disconnected");
      await fetchAccounts();
    } catch (error: unknown) {
      toast.error(getErrorMsg(error, "Failed to disconnect"));
    }
  };

  const connectedIds = accounts.map((a) => a.platform);

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[var(--ds-text-primary)]">
            Connected Accounts
          </h2>
          <p className="mt-1 text-sm text-[var(--ds-text-secondary)]">
            {loading
              ? "Loading connected channels..."
              : `${accounts.length} ${accounts.length === 1 ? "platform" : "platforms"} connected`}
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setShowPlatformPicker(true)}
          className="w-full sm:w-auto"
        >
          <PlusIcon className="size-4" aria-hidden="true" />
          Connect Account
        </Button>
      </div>

      {/* Platform picker modal */}
      <PlatformPickerModal
        open={showPlatformPicker}
        connectedIds={connectedIds}
        connecting={connecting}
        onClose={() => setShowPlatformPicker(false)}
        onConnect={handleConnect}
      />

      {/* Connected accounts list */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, idx) => (
            <Card key={idx} className="flex items-center gap-4">
              <Skeleton className="size-10 rounded-xl shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-6 w-20 rounded-full" />
            </Card>
          ))}
        </div>
      ) : (
        <AccountList accounts={accounts} onDisconnect={handleDisconnect} />
      )}
    </div>
  );
};

export default Accounts;
