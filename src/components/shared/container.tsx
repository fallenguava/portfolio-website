import { cn } from "@/lib/utils";

/** Page width and side gutters, shared by the navbar and every section. */
export const containerClass = "mx-auto w-full max-w-[84rem] px-5 sm:px-8 lg:px-10";

/** Centered, max-width page container used by every section. */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div className={cn(containerClass, className)} {...props} />;
}
