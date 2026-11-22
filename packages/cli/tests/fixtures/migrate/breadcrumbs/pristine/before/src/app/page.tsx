import { Breadcrumbs } from "@/components/tailgrids/core/breadcrumbs";

export function Page() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/docs", label: "Docs" },
          { href: "/docs/components", label: "Components", icon: <Icon /> }
        ]}
        dividerType="dot"
        activeHref="/docs/components"
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }]} dividerType="slash" />
      <Breadcrumbs items={[]} dividerType="chevron" />
    </div>
  );
}
