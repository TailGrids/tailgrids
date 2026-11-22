import { Link, linkStyles } from "@/components/tailgrids/core/link";
import { Link as UILink } from "@/components/ui/link";

export function Page({ props, tone }) {
  const cls = linkStyles({ variant: "dark", size: "md" });
  return (
    <div>
      <Link href="/a" variant="dark">
        Dark
      </Link>
      <Link href="/b" variant="primary" size="md">
        Primary
      </Link>
      <Link href="/c">Default</Link>
      <UILink href="/d" variant="dark">
        Other library
      </UILink>
      <Link href="/e" variant={tone}>
        Dynamic
      </Link>
      <Link href="/f" {...props}>
        Spread
      </Link>
      <a className={cls} />
    </div>
  );
}
