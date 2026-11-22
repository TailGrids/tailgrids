"use client";

import { cn } from "@/utils/cn";
import { Close } from "@tailgrids/icons";
import { cva, type VariantProps } from "class-variance-authority";
import {
  animate,
  AnimatePresence,
  cubicBezier,
  motion,
  useMotionValue
} from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode
} from "react";
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  Dialog as AriaDialog,
  type DialogProps as AriaDialogProps,
  Heading,
  type HeadingProps,
  Modal,
  ModalOverlay
} from "react-aria-components";

type DrawerSide = "top" | "right" | "bottom" | "left";

const MotionModal = motion.create(Modal);
const MotionModalOverlay = motion.create(ModalOverlay);

const inertiaTransition = {
  type: "inertia" as const,
  bounceStiffness: 300,
  bounceDamping: 40,
  timeConstant: 300
};

const staticTransition = {
  duration: 0.4,
  ease: cubicBezier(0.32, 0.72, 0, 1)
};

function getDragAxis(side: DrawerSide): "x" | "y" {
  return side === "left" || side === "right" ? "x" : "y";
}

function shouldClose(
  side: DrawerSide,
  offset: { x: number; y: number },
  velocity: { x: number; y: number },
  threshold: number
): boolean {
  const axis = getDragAxis(side);
  const o = axis === "x" ? offset.x : offset.y;
  const v = axis === "x" ? velocity.x : velocity.y;

  switch (side) {
    case "bottom":
      return o > threshold * 0.75 || v > 10;
    case "top":
      return o < -threshold * 0.75 || v < -10;
    case "right":
      return o > threshold * 0.75 || v > 10;
    case "left":
      return o < -threshold * 0.75 || v < -10;
  }
}

function getDragConstraints(side: DrawerSide) {
  switch (side) {
    case "bottom":
      return { top: 0 };
    case "top":
      return { bottom: 0 };
    case "right":
      return { left: 0 };
    case "left":
      return { right: 0 };
  }
}

function getOffScreenValue(side: DrawerSide): number {
  if (typeof window === "undefined") return 0;
  switch (side) {
    case "bottom":
      return window.innerHeight;
    case "top":
      return -window.innerHeight;
    case "right":
      return window.innerWidth;
    case "left":
      return -window.innerWidth;
  }
}

interface DrawerContextValue {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  showSwipeHandle: boolean;
}

const DrawerContext = createContext<DrawerContextValue>({
  isOpen: false,
  setOpen: () => {},
  showSwipeHandle: false
});

function useDrawer() {
  return useContext(DrawerContext);
}

export interface DrawerProps {
  children: ReactNode;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  defaultOpen?: boolean;
  showSwipeHandle?: boolean;
}

export function Drawer({
  children,
  isOpen: controlledIsOpen,
  onOpenChange,
  defaultOpen = false,
  showSwipeHandle = false
}: DrawerProps) {
  const [uncontrolledIsOpen, setUncontrolledIsOpen] = useState(defaultOpen);
  const isOpen = controlledIsOpen ?? uncontrolledIsOpen;

  const setOpen = useCallback(
    (value: boolean) => {
      onOpenChange?.(value);
      if (controlledIsOpen === undefined) {
        setUncontrolledIsOpen(value);
      }
    },
    [controlledIsOpen, onOpenChange]
  );

  return (
    <DrawerContext.Provider value={{ isOpen, setOpen, showSwipeHandle }}>
      {children}
    </DrawerContext.Provider>
  );
}

export interface DrawerTriggerProps extends AriaButtonProps {}

export function DrawerTrigger({ className, ...props }: DrawerTriggerProps) {
  const { setOpen } = useDrawer();
  return (
    <AriaButton
      onPress={() => setOpen(true)}
      className={cn("outline-none", className)}
      {...props}
    />
  );
}

export interface DrawerPortalProps {
  children: ReactNode;
}

export function DrawerPortal({ children }: DrawerPortalProps) {
  return <AnimatePresence>{children}</AnimatePresence>;
}

export interface DrawerOverlayProps extends ComponentProps<
  typeof MotionModalOverlay
> {}

export function DrawerOverlay({
  className,
  ...props
}: DrawerOverlayProps) {
  return (
    <MotionModalOverlay
      data-slot="drawer-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm",
        className
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={staticTransition}
      {...props}
    />
  );
}

export const drawerContentVariants = cva(
  "fixed z-50 flex flex-col bg-popover text-popover-foreground shadow-lg outline-none will-change-transform",
  {
    variants: {
      side: {
        bottom: "inset-x-0 bottom-0 rounded-t-xl border-t border-border",
        top: "inset-x-0 top-0 rounded-b-xl border-b border-border",
        right:
          "inset-y-0 right-0 h-full w-full max-w-sm rounded-l-xl border-l border-border",
        left: "inset-y-0 left-0 h-full w-full max-w-sm rounded-r-xl border-r border-border"
      }
    },
    defaultVariants: { side: "bottom" }
  }
);

export interface DrawerContentProps
  extends
    Omit<AriaDialogProps, "style" | "className">,
    VariantProps<typeof drawerContentVariants> {
  showCloseButton?: boolean;
  className?: string;
  snapThreshold?: number;
}

export function DrawerContent({
  children,
  className,
  side = "bottom",
  showCloseButton = true,
  snapThreshold,
  ...props
}: DrawerContentProps) {
  const { isOpen, setOpen, showSwipeHandle } = useDrawer();
  const axis = getDragAxis(side!);
  const motionVal = useMotionValue(0);

  const [offScreen, setOffScreen] = useState(() => getOffScreenValue(side!));

  useEffect(() => {
    setOffScreen(getOffScreenValue(side!));
  }, [side]);

  const threshold =
    snapThreshold ??
    (typeof window !== "undefined"
      ? (axis === "y" ? window.innerHeight : window.innerWidth) * 0.3
      : 200);

  const initialStyle =
    axis === "y" ? { y: offScreen, x: 0 } : { x: offScreen, y: 0 };
  const animateStyle = axis === "y" ? { y: 0, x: 0 } : { x: 0, y: 0 };
  const exitStyle =
    axis === "y" ? { y: offScreen, x: 0 } : { x: offScreen, y: 0 };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: {
      offset: { x: number; y: number };
      velocity: { x: number; y: number };
    }
  ) => {
    if (shouldClose(side!, info.offset, info.velocity, threshold)) {
      setOpen(false);
    } else {
      animate(motionVal, 0, { ...inertiaTransition, min: 0, max: 0 });
    }
  };

  return (
    <DrawerPortal>
      {isOpen && (
        <DrawerOverlay isOpen onOpenChange={setOpen} isDismissable>
          <MotionModal
            data-slot="drawer-content"
            data-side={side}
            className={cn(drawerContentVariants({ side }), className)}
            initial={initialStyle}
            animate={animateStyle}
            exit={exitStyle}
            transition={staticTransition}
            style={axis === "y" ? { y: motionVal } : { x: motionVal }}
            drag={axis}
            dragConstraints={getDragConstraints(side!)}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
          >
            {showSwipeHandle && <DrawerSwipeHandle side={side} />}

            <AriaDialog
              className="flex flex-1 flex-col gap-4 overflow-y-auto p-6 outline-none"
              {...props}
            >
              {({ close }) => (
                <>
                  {typeof children === "function"
                    ? children({ close })
                    : children}
                  {showCloseButton && (
                    <AriaButton
                      slot="close"
                      aria-label="Close"
                      data-slot="drawer-close"
                      className="absolute top-4 right-4 flex size-7 items-center justify-center rounded-md text-muted-foreground opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none [&>svg]:size-5"
                    >
                      <Close />
                      <span className="sr-only">Close</span>
                    </AriaButton>
                  )}
                </>
              )}
            </AriaDialog>
          </MotionModal>
        </DrawerOverlay>
      )}
    </DrawerPortal>
  );
}

export const drawerSwipeHandleVariants = cva(
  "shrink-0 rounded-full bg-muted-foreground transition-colors hover:bg-muted-foreground",
  {
    variants: {
      side: {
        bottom: "mx-auto mt-3 mb-1 h-1.5 w-12",
        top: "mx-auto mt-1 mb-3 h-1.5 w-12 order-last",
        right:
          "absolute top-1/2 left-1.5 h-12 w-1.5 -translate-y-1/2 order-last",
        left: "absolute top-1/2 right-1.5 h-12 w-1.5 -translate-y-1/2 order-last"
      }
    },
    defaultVariants: { side: "bottom" }
  }
);

export interface DrawerSwipeHandleProps extends VariantProps<
  typeof drawerSwipeHandleVariants
> {
  className?: string;
}

export function DrawerSwipeHandle({
  side = "bottom",
  className
}: DrawerSwipeHandleProps) {
  return (
    <div
      data-slot="drawer-swipe-handle"
      className={cn(drawerSwipeHandleVariants({ side }), className)}
      aria-hidden="true"
    />
  );
}

export interface DrawerHeaderProps extends ComponentProps<"div"> {}

export function DrawerHeader({ className, ...props }: DrawerHeaderProps) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex flex-col gap-1.5 text-left", className)}
      {...props}
    />
  );
}

export interface DrawerTitleProps extends HeadingProps {
  className?: string;
}

export function DrawerTitle({ className, ...props }: DrawerTitleProps) {
  return (
    <Heading
      slot="title"
      data-slot="drawer-title"
      className={cn("text-lg leading-none font-semibold text-title", className)}
      {...props}
    />
  );
}

export interface DrawerDescriptionProps extends ComponentProps<"p"> {}

export function DrawerDescription({
  className,
  ...props
}: DrawerDescriptionProps) {
  return (
    <p
      data-slot="drawer-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export interface DrawerFooterProps extends ComponentProps<"div"> {
  showCloseButton?: boolean;
}

export function DrawerFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: DrawerFooterProps) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        "mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {showCloseButton && <DrawerClose>Close</DrawerClose>}
      {children}
    </div>
  );
}

export interface DrawerCloseProps extends Omit<AriaButtonProps, "slot"> {}

export function DrawerClose({ className, ...props }: DrawerCloseProps) {
  return (
    <AriaButton
      slot="close"
      data-slot="drawer-close"
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-medium text-title outline-none transition hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      {...props}
    />
  );
}
