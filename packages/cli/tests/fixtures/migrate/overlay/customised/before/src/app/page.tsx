import { Backdrop, OverlayWrapper } from "@/components/tailgrids/core/overlay";
import { Button } from "@/components/tailgrids/core/button";

export function Page({ isOpen, onOpenChange }) {
  return (
    <OverlayWrapper>
      <Button>Open</Button>
      <Backdrop isDismissable={false}>
        <div className="p-6">Dialog</div>
      </Backdrop>
    </OverlayWrapper>
  );
}

export function Controlled({ isOpen, onOpenChange }) {
  return (
    <Backdrop isOpen={isOpen} onOpenChange={onOpenChange}>
      <div className="p-6">Controlled</div>
    </Backdrop>
  );
}
