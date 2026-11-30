import { cn } from "@/utils/cn";
import { ChevronRight } from "@tailgrids/icons";

type PropsType = {
  items: {
    href: string;
    label: string;
    icon?: React.ReactNode;
  }[];
  dividerType?: "slash" | "chevron" | "dot";
  activeHref?: string;
};

export function Breadcrumbs({ items, dividerType = "slash" }: PropsType) {
  return (
    <ol
      className={cn(
        "flex items-center gap-2",
        dividerType === "dot" && "gap-2"
      )}
    >
      {items.map((item, index) => (
        <li
          key={item.href}
          className="contents text-muted-foreground [&_svg]:text-current!"
        >
          {index > 0 && <Divider type={dividerType} />}

          <a
            href={item.href}
            className={cn(
              "flex items-center gap-1 text-sm [&>svg]:size-4",
              index + 1 === items.length && "text-title"
            )}
          >
            {item.icon}

            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Divider({ type }: { type: PropsType["dividerType"] }) {
  switch (type) {
    case "chevron":
      return <ChevronRight className="size-4" />;

    case "dot":
      return <span className="size-1 rounded-full bg-muted-foreground/60" />;

    default:
      return <span>/</span>;
  }
}
