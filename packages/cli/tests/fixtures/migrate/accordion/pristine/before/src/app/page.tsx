import {
  AccordionContent,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger
} from "@/components/tailgrids/core/accordion";
import { AccordionRoot as OtherAccordionRoot } from "@/components/ui/accordion";

export function Page({ dynamic }: { dynamic: string }) {
  return (
    <div>
      <AccordionRoot variant="style_five">
        <AccordionItem value="one">
          <AccordionTrigger>One</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
        <AccordionItem value={dynamic}>
          <AccordionTrigger>Dynamic</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </AccordionRoot>
      <AccordionRoot type="multiple" collapsible>
        <AccordionItem id="two">
          <AccordionTrigger>Two</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </AccordionRoot>
      <AccordionRoot {...{ variant: "style_one" }}>
        <AccordionItem id="three">
          <AccordionTrigger>Three</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </AccordionRoot>
      <OtherAccordionRoot>Other library</OtherAccordionRoot>
    </div>
  );
}
