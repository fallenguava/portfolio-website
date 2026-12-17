import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TechStackBadgesProps {
  items: string[];
  /** Show at most this many badges, then a "+N" badge. */
  limit?: number;
  /** Smaller badges for cards. */
  compact?: boolean;
}

export function TechStackBadges({
  items,
  limit,
  compact = false,
}: TechStackBadgesProps) {
  const visible = limit ? items.slice(0, limit) : items;
  const hidden = items.length - visible.length;
  const badgeClass = compact ? "text-xs font-normal" : undefined;

  return (
    <div className={cn("flex flex-wrap", compact ? "gap-1.5" : "gap-2")}>
      {visible.map((tech) => (
        <Badge key={tech} variant="secondary" className={badgeClass}>
          {tech}
        </Badge>
      ))}
      {hidden > 0 && (
        <Badge variant="secondary" className={badgeClass}>
          +{hidden}
        </Badge>
      )}
    </div>
  );
}
