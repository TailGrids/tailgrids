import { Badge } from "@/components/tailgrids/core/badge";
import { Badge as UIBadge } from "@/components/ui/badge";

export function Page({ props, tone }) {
  return (
    <div>
      <Badge variant="secondary">Gray</Badge>
      <Badge variant="default" size="md">
        Primary
      </Badge>
      <Badge variant="destructive">Error</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning" size="lg">
        Warning
      </Badge>
      <Badge variant="cyan">Cyan</Badge>
      <Badge variant="rose">Rose</Badge>
      <Badge leadingIcon={<Icon />} trailingIcon={<Icon />}>
        Icons
      </Badge>
      <Badge>Default</Badge>
      <UIBadge color="primary">Other library</UIBadge>
      <Badge variant={tone}>Dynamic</Badge>
      <Badge {...props}>Spread</Badge>
    </div>
  );
}
