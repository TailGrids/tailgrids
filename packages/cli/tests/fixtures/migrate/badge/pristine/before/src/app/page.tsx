import { Badge } from "@/components/tailgrids/core/badge";
import { Badge as UIBadge } from "@/components/ui/badge";

export function Page({ props, tone }) {
  return (
    <div>
      <Badge color="gray">Gray</Badge>
      <Badge color="primary" size="md">
        Primary
      </Badge>
      <Badge color="error">Error</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="warning" size="lg">
        Warning
      </Badge>
      <Badge color="cyan">Cyan</Badge>
      <Badge color="rose">Rose</Badge>
      <Badge prefixIcon={<Icon />} suffixIcon={<Icon />}>
        Icons
      </Badge>
      <Badge>Default</Badge>
      <UIBadge color="primary">Other library</UIBadge>
      <Badge color={tone}>Dynamic</Badge>
      <Badge {...props}>Spread</Badge>
    </div>
  );
}
