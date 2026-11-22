import { Button, buttonVariants } from "@/components/tailgrids/core/button";
import { Button as UIButton } from "@/components/ui/button";

export function Page({ props, isDanger, flag }) {
  const cls = buttonVariants({ variant: "destructive", appearance: "outline", size: "default" });
  return (
    <div>
      <Button variant="default">Save</Button>
      <Button variant="destructive" appearance="outline" size="sm">
        Delete
      </Button>
      <Button variant="success">
        Ok
      </Button>
      <Button variant="ghost">
        Ghost
      </Button>
      <Button size="default" isDisabled isPending onPress={() => {}}>
        Saving
      </Button>
      <Button size="icon">
        <Icon />
      </Button>
      <Button size="icon-sm">
        <Icon />
      </Button>
      <Button size="lg">
        Large
      </Button>
      <Button className="bg-primary hover:bg-primary/70 px-2">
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
