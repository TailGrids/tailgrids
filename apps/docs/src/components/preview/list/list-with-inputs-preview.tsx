import { Checkbox } from "@/registry/core/checkbox";
import { List } from "@/registry/core/list";
import { RadioGroup, RadioGroupItem } from "@/registry/core/radio-input";

export default function ListWithInputsPreview() {
  const features = [
    "Complete documentation work.",
    "Add new template to TailAdmin.",
    "Try to make Meku.dev featureful",
    "Review Sera UI pr's",
    "Review TailAdmin pr's"
  ];

  return (
    <div className="flex w-full justify-center gap-6">
      {/* Checkbox List */}
      <List className="max-w-70">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <Checkbox className="gap-2">{feature}</Checkbox>
          </li>
        ))}
      </List>

      {/* Radio List */}
      <RadioGroup aria-label="Features" className="max-w-70 gap-0">
        {features.map((feature, index) => (
          <li key={index}>
            <RadioGroupItem value={`feature-${index}`}>{feature}</RadioGroupItem>
          </li>
        ))}
      </RadioGroup>
    </div>
  );
}
