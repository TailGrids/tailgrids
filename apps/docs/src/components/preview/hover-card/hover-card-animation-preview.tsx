"use client";

import { HoverCard, HoverCardTrigger } from "@/components/tailgrids/hover-card";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const triggerStyles =
  "inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none";

export default function HoverCardAnimationPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-center p-10">
      <HoverCardTrigger isOpen={open} onOpenChange={setOpen}>
        <a href="#" className={triggerStyles}>
          Animated Hover
        </a>
        <AnimatePresence>
          {open && (
            <HoverCard className="w-64 border-none bg-transparent p-0 shadow-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 15, rotateX: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10, rotateX: -5 }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 25,
                  mass: 1
                }}
                className="w-64 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-xl ring-1 ring-border outline-hidden"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-linear-to-br from-blue-500 to-indigo-600 shadow-inner" />
                    <div>
                      <h4 className="text-[14px] font-bold text-title">
                        Framer Motion
                      </h4>
                      <p className="text-[10px] font-medium text-muted-foreground">
                        Enhanced Animations
                      </p>
                    </div>
                  </div>
                  <p className="text-[13px] leading-relaxed font-medium text-muted-foreground">
                    This hover card uses <code>framer-motion</code> primitives
                    and spring physics for a more dynamic and responsive feel.
                  </p>
                  <div className="flex gap-2 pt-1">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{
                          delay: 0.2,
                          duration: 1,
                          ease: "easeInOut"
                        }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </HoverCard>
          )}
        </AnimatePresence>
      </HoverCardTrigger>
    </div>
  );
}
