import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1", className)}>
      <h2 className="text-[18px] font-normal leading-snug text-white light:text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="text-[14px] text-[#8f98a0] light:text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}


