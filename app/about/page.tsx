import Link from "next/link";

interface TagBadgeProps {
  tag: string;
  count?: number;
  size?: "sm" | "md";
}

export default function TagBadge({ tag, count, size = "md" }: TagBadgeProps) {
  const sizeClass = size === "sm" ? "text-xs px-2 py-0.5" : "";
  return (
    <Link
      href={"/tags/" + encodeURIComponent(tag.toLowerCase())}
      className={"tag-badge " + sizeClass}
    >
      {"#" + tag}
      {count !== undefined && (
        <span className="ml-1 text-sky-500 dark:text-sky-400 font-semibold">{count}</span>
      )}
    </Link>
  );
}
