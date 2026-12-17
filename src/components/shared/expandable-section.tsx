"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ExpandableSectionProps {
  children: React.ReactNode;
  collapsedHeight?: number;
  label?: string;
}

/**
 * Clips its content to `collapsedHeight` with a fade and a "Show more" button.
 * When the content fits, it renders as-is with no button.
 */
export function ExpandableSection({
  children,
  collapsedHeight = 400,
  label = "section",
}: ExpandableSectionProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(true);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const observer = new ResizeObserver(() => {
      setOverflows(content.scrollHeight > collapsedHeight + 40);
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [collapsedHeight]);

  const clipped = overflows && !expanded;

  return (
    <div className="relative">
      <motion.div
        initial={false}
        animate={{ height: clipped ? collapsedHeight : "auto" }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="overflow-hidden"
      >
        <div ref={contentRef}>{children}</div>
      </motion.div>

      <AnimatePresence>
        {clipped && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-card via-card/80 to-transparent"
          />
        )}
      </AnimatePresence>

      {overflows && (
        <div
          className={cn(
            "relative z-10 flex justify-center",
            expanded ? "mt-6" : "-mt-6",
          )}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="gap-2 rounded-full border-blue-500/50 bg-background/90 px-5 text-blue-600 shadow-md backdrop-blur-sm hover:bg-blue-500 hover:text-white dark:text-blue-300"
          >
            {expanded ? (
              <>
                Show Less
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show More {label}
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
