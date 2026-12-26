import { cn } from "@/lib/cn";

type TagListProps = {
  items: string[];
  label: string;
  className?: string;
};

export function TagList({ items, label, className }: TagListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}
