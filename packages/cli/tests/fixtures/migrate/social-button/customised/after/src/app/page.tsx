import { SocialButton } from "@/components/tailgrids/core/social-button";
import { SocialButton as UISocialButton } from "@/components/ui/social-button";

export function Page({ props, tone }) {
  return (
    <div>
      <SocialButton variant="default">Google</SocialButton>
      <SocialButton variant="destructive" size="sm">
        Danger
      </SocialButton>
      <SocialButton variant="ghost">
        Ghost
      </SocialButton>
      <SocialButton appearance="default">Fill</SocialButton>
      <SocialButton size="default" isDisabled isPending onPress={() => {}}>
        Saving
      </SocialButton>
      <SocialButton size="icon">
        <Icon />
      </SocialButton>
      <SocialButton size="lg">
        Large
      </SocialButton>
      <SocialButton readOnly>Read only</SocialButton>
      <UISocialButton variant="primary">Other library</UISocialButton>
      <SocialButton variant={tone}>Dynamic</SocialButton>
      <SocialButton {...props}>Spread</SocialButton>
    </div>
  );
}
