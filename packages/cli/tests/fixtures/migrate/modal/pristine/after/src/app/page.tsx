import { Modal } from "@/components/tailgrids/core/modal";

export function Page({ open, close }) {
  return (
    <Modal open={open} onClose={close} className="max-w-lg">
      <div className="p-6">Content</div>
    </Modal>
  );
}
