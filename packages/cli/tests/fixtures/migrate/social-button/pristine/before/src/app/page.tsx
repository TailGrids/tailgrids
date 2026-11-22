import { SocialButton } from "@/components/tailgrids/core/social-button";
import { SocialButton as UISocialButton } from "@/components/ui/social-button";

export function Page({ props, tone }) {
  return (
    <div>
      <SocialButton variant="primary">Google</SocialButton>
      <SocialButton variant="danger" size="sm">
        Danger
      </SocialButton>
      <SocialButton variant="ghost" appearance="outline">
        Ghost
      </SocialButton>
      <SocialButton appearance="fill">Fill</SocialButton>
      <SocialButton size="md" disabled pending onPress={() => {}}>
        Saving
      </SocialButton>
      <SocialButton iconOnly>
        <Icon />
      </SocialButton>
      <SocialButton iconOnly={false} size="lg">
        Large
      </SocialButton>
      <SocialButton readOnly>Read only</SocialButton>
      <UISocialButton variant="primary">Other library</UISocialButton>
      <SocialButton variant={tone}>Dynamic</SocialButton>
      <SocialButton {...props}>Spread</SocialButton>
    </div>
  );
}
