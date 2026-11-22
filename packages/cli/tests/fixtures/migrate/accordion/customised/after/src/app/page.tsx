import {
  AccordionContent,
  AccordionItem,
  Accordion,
  AccordionTrigger
} from "@/components/tailgrids/core/accordion";
import { Accordion as OtherAccordionRoot } from "@/components/ui/accordion";

export function Page({ dynamic }: { dynamic: string }) {
  return (
    <div>
      <Accordion variant="style_five">
        <AccordionItem id="one">
          <AccordionTrigger>One</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
        <AccordionItem id={dynamic}>
          <AccordionTrigger>Dynamic</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion type="multiple" collapsible>
        <AccordionItem id="two">
          <AccordionTrigger>Two</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion {...{ variant: "style_one" }}>
        <AccordionItem id="three">
          <AccordionTrigger>Three</AccordionTrigger>
          <AccordionContent>Body</AccordionContent>
        </AccordionItem>
      </Accordion>
      <OtherAccordionRoot>Other library</OtherAccordionRoot>
    </div>
  );
}
