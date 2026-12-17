import { cn } from "@/lib/utils";

const dotColors = {
  blue: "bg-blue-500",
  rose: "bg-rose-500",
  emerald: "bg-emerald-500",
} as const;

interface BulletListProps {
  items: string[];
  dot?: keyof typeof dotColors;
  className?: string;
  itemClassName?: string;
}

/** Vertical list with small coloured dots, used across cards and dialogs. */
export function BulletList({
  items,
  dot = "blue",
  className,
  itemClassName,
}: BulletListProps) {
  return (
    <ul className={cn("space-y-1.5 text-sm text-muted-foreground", className)}>
      {items.map((item, index) => (
        <li key={index} className={cn("flex gap-2", itemClassName)}>
          <span
            className={cn(
              "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
              dotColors[dot],
            )}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
