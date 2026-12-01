import { CheckCircleIcon, ExternalLinkIcon, Loader2Icon } from "lucide-react";
import { PLATFORMS } from "../assets/assets";
import { Modal } from "./ui/Modal";

interface PlatformPickerModalProps {
  open?: boolean;
  connectedIds: string[];
  connecting: string | null;
  onClose: () => void;
  onConnect: (platformId: string) => void;
}

const PlatformPickerModal = ({
  open = true,
  connectedIds,
  connecting,
  onClose,
  onConnect,
}: PlatformPickerModalProps) => {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Choose a platform"
      subtitle="Connect a social channel via OAuth to publish from Be Social"
      maxWidthClass="max-w-md"
    >
      <div className="flex flex-col gap-2.5">
        {PLATFORMS.map((P) => {
          const isConnected = connectedIds.includes(P.id);
          const isConnecting = connecting === P.id;

          return (
            <button
              type="button"
              key={P.id}
              onClick={() => onConnect(P.id)}
              disabled={isConnected || isConnecting}
              className={[
                "flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition-all duration-150",
                isConnected
                  ? "border-[var(--ds-primary-border)] bg-[var(--ds-primary-soft)] cursor-not-allowed"
                  : "border-[var(--ds-border-subtle)] bg-[var(--ds-bg-surface)] hover:border-[var(--ds-border-strong)] hover:bg-[var(--ds-bg-surface-muted)] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
              ].join(" ")}
            >
              <div className="size-10 rounded-lg bg-[var(--ds-bg-surface-muted)] border border-[var(--ds-border-subtle)] flex items-center justify-center shrink-0">
                <P.icon
                  className={`size-5 ${
                    isConnected ? "text-[var(--ds-primary-text)]" : "text-[var(--ds-text-primary)]"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div
                  className={`text-sm font-semibold ${
                    isConnected ? "text-[var(--ds-primary-text)]" : "text-[var(--ds-text-primary)]"
                  }`}
                >
                  {P.name}
                </div>
                <div className="truncate text-xs text-[var(--ds-text-muted)] mt-0.5">
                  {isConnected ? "Already connected" : P.description}
                </div>
              </div>

              {isConnected && (
                <CheckCircleIcon
                  className="size-4 shrink-0 text-[var(--ds-primary-text)]"
                  aria-hidden="true"
                />
              )}

              {isConnecting && (
                <Loader2Icon
                  className="size-4 shrink-0 animate-spin text-[var(--ds-primary-text)]"
                  aria-hidden="true"
                />
              )}

              {!isConnected && !isConnecting && (
                <ExternalLinkIcon
                  className="size-4 shrink-0 text-[var(--ds-text-muted)]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </Modal>
  );
};

export default PlatformPickerModal;
