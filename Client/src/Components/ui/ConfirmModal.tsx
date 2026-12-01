import React from "react";
import { AlertTriangleIcon } from "lucide-react";
import { Button } from "./Button";
import { Modal } from "./Modal";

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
}

/**
 * Confirmation dialog replacing native window.confirm() with design-system styling.
 */
export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  loading = false,
}) => {
  return (
    <Modal open={open} onClose={loading ? () => {} : onClose} title={title} maxWidthClass="max-w-sm">
      <div className="flex items-start gap-3.5">
        <div className="size-10 rounded-xl bg-[var(--ds-error-soft)] text-[var(--ds-error)] flex items-center justify-center shrink-0">
          <AlertTriangleIcon className="size-5" aria-hidden="true" />
        </div>
        <p className="text-sm text-[var(--ds-text-secondary)] leading-relaxed pt-0.5">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <Button variant="secondary" size="sm" onClick={onClose} disabled={loading}>
          {cancelLabel}
        </Button>
        <Button variant="danger" size="sm" onClick={onConfirm} loading={loading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
};
