import { Button, buttonStyles } from "@/components/tailgrids/core/button";
import { Button as UIButton } from "@/components/ui/button";

export function Page({ props, isDanger, flag }) {
  const cls = buttonStyles({ variant: "danger", appearance: "outline", size: "md" });
  return (
    <div>
      <Button variant="primary">Save</Button>
      <Button variant="danger" appearance="outline" size="sm">
        Delete
      </Button>
      <Button variant="success" appearance="fill">
        Ok
      </Button>
      <Button variant="ghost" appearance="outline">
        Ghost
      </Button>
      <Button size="md" disabled pending onPress={() => {}}>
        Saving
      </Button>
      <Button iconOnly>
        <Icon />
      </Button>
      <Button iconOnly size="sm">
        <Icon />
      </Button>
      <Button iconOnly={false} size="lg">
        Large
      </Button>
      <Button className="bg-button-primary-background hover:bg-button-primary-hover-background px-2">
        Custom
      </Button>
      <UIButton variant="primary">Other library</UIButton>
      <Button readOnly>Read only</Button>
      <Button variant={isDanger ? "danger" : "primary"}>Dynamic</Button>
      <Button iconOnly={flag}>Dynamic icon</Button>
      <Button {...props}>Spread</Button>
      <a className={cls} />
      <p className="dark:text-primary-400">Palette colour, not a Button token</p>
    </div>
  );
}
