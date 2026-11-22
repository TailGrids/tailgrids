import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage
} from "@/components/tailgrids/core/avatar";
import { Avatar as UIAvatar } from "@/components/ui/avatar";

export function Page({ props, size }) {
  return (
    <div>
      <Avatar size="default">
        <AvatarImage src="/a.png" alt="A" />
        <AvatarFallback>A</AvatarFallback>
        <AvatarBadge size="default" status="online" />
      </Avatar>
      <Avatar size="sm">
        <AvatarFallback>B</AvatarFallback>
      </Avatar>
      <AvatarGroup>
        <Avatar size="lg">
          <AvatarFallback>C</AvatarFallback>
        </Avatar>
        <AvatarGroupCount size="default">+3</AvatarGroupCount>
      </AvatarGroup>
      <UIAvatar size="md">Other library</UIAvatar>
      <Avatar size={size}>Dynamic</Avatar>
      <Avatar {...props}>Spread</Avatar>
    </div>
  );
}
