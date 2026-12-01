import { useState } from "react";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  Share2Icon,
  UnplugIcon,
} from "lucide-react";
import { PLATFORMS } from "../assets/assets";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";
import { ConfirmModal } from "./ui/ConfirmModal";
import { EmptyState } from "./ui/EmptyState";

interface AccountRecord {
  _id: string;
  platform: string;
  handle: string;
  status: string;
}

interface AccountListProps {
  accounts: AccountRecord[];
  onDisconnect: (accountId: string) => Promise<void>;
}

const AccountList = ({ accounts, onDisconnect }: AccountListProps) => {
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [disconnecting, setDisconnecting] = useState(false);

  const handleConfirmDisconnect = async () => {
    if (!confirmId) return;
    setDisconnecting(true);
    try {
      await onDisconnect(confirmId);
      setConfirmId(null);
    } finally {
      setDisconnecting(false);
    }
  };

  if (accounts.length === 0) {
    return (
      <Card className="border-dashed border-2 border-[var(--ds-border-strong)]">
        <EmptyState
          icon={<Share2Icon className="size-6" aria-hidden="true" />}
          title="No accounts connected"
          description="Connect your first social platform to start scheduling and automating your content."
        />
      </Card>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {accounts.map((account) => {
          const meta = PLATFORMS.find((p) => p.id === account.platform);
          if (!meta) return null;

          const isConnected = account.status === "connected";

          return (
            <Card
              key={account._id}
              interactive
              className="group flex items-center gap-4"
            >
              <div className="size-10 rounded-xl bg-[var(--ds-bg-surface-muted)] border border-[var(--ds-border-subtle)] flex items-center justify-center shrink-0">
                <meta.icon className="size-5 text-[var(--ds-text-primary)]" aria-hidden="true" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-[var(--ds-text-primary)] truncate">
                  {account.handle}
                </div>
                <div className="text-xs text-[var(--ds-text-muted)] mt-0.5">{meta.name}</div>
              </div>

              <Badge variant={isConnected ? "success" : "neutral"} className="shrink-0">
                {isConnected ? (
                  <>
                    <CheckCircleIcon className="size-3.5" aria-hidden="true" />
                    Connected
                  </>
                ) : (
                  <>
                    <AlertCircleIcon className="size-3.5" aria-hidden="true" />
                    Disconnected
                  </>
                )}
              </Badge>

              <button
                type="button"
                onClick={() => setConfirmId(account._id)}
                title="Disconnect account"
                aria-label={`Disconnect ${meta.name} account ${account.handle}`}
                className="p-2 rounded-lg text-[var(--ds-text-muted)] hover:text-[var(--ds-error)] hover:bg-[var(--ds-error-soft)] transition-colors cursor-pointer shrink-0"
              >
                <UnplugIcon className="size-4" aria-hidden="true" />
              </button>
            </Card>
          );
        })}
      </div>

      <ConfirmModal
        open={Boolean(confirmId)}
        onClose={() => setConfirmId(null)}
        onConfirm={handleConfirmDisconnect}
        loading={disconnecting}
        title="Disconnect social account?"
        description="Are you sure you want to disconnect this account? Scheduled posts targeting this account may not publish until reconnected."
        confirmLabel="Disconnect"
      />
    </>
  );
};

export default AccountList;
