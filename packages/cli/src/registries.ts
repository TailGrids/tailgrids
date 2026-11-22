import type { Registry } from "./types/registry.ts";

export const REGISTRIES: Registry[] = [
  {
    id: "accordion",
    name: "Accordion",
    description:
      "Fully accessible accordion component with multiple style variants",
    type: "component",
    exampleCount: 6,
    files: [
      {
        type: "core",
        path: "/core/accordion.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "@tailgrids/icons"]
  },
  {
    id: "alert",
    name: "Alert",
    description:
      "A component to display important messages to the user, with support for different variants.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/alert.tsx"
      }
    ],
    dependencies: [
      "class-variance-authority",
      "react-aria-components",
      "@tailgrids/icons"
    ],
    exampleCount: 5
  },
  {
    id: "alert-dialog",
    name: "Alert Dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/alert-dialog.tsx"
      }
    ],
    dependencies: ["react-aria-components"],
    exampleCount: 3,
    requires: ["overlay", "dialog"]
  },
  {
    id: "aspect-ratio",
    name: "Aspect Ratio",
    description:
      "Aspect ratio component to maintain the aspect ratio of an element.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/aspect-ratio.tsx"
      }
    ],
    dependencies: ["class-variance-authority"]
  },
  {
    id: "avatar",
    name: "Avatar",
    description: "An image element with a fallback for representing a user.",
    type: "component",
    exampleCount: 6,
    files: [
      {
        type: "core",
        path: "/core/avatar.tsx"
      }
    ],
    dependencies: ["@base-ui/react"]
  },
  {
    id: "badge",
    name: "Badge",
    description:
      "Badge component with multiple colors, sizes, and support for prefix/suffix icons.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/badge.tsx"
      }
    ],
    dependencies: ["class-variance-authority"]
  },
  {
    id: "breadcrumbs",
    name: "Breadcrumbs",
    description:
      "Breadcrumbs component with multiple variants and support for icons.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/breadcrumbs.tsx"
      }
    ],
    dependencies: ["@tailgrids/icons"],
    exampleCount: 2
  },
  {
    id: "button",
    name: "Button",
    description:
      "Button component with multiple variants, sizes, and support for icons.",
    type: "component",
    exampleCount: 6,
    files: [
      {
        type: "core",
        path: "/core/button.tsx"
      }
    ],
    dependencies: ["react-aria-components", "class-variance-authority"]
  },
  {
    id: "button-group",
    name: "Button Group",
    description: "A component with multiple buttons grouped together.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/button-group.tsx"
      }
    ],
    dependencies: ["class-variance-authority"]
  },
  {
    id: "calendar",
    name: "Calendar",
    description: "A calendar component with internationalization support.",
    type: "component",
    exampleCount: 8,
    files: [
      {
        type: "core",
        path: "/core/calendar.tsx"
      }
    ],
    dependencies: [
      "react-aria-components",
      "@tailgrids/icons",
      "class-variance-authority",
      "@internationalized/date"
    ],
    requires: ["button"]
  },
  {
    id: "card",
    name: "Card",
    description:
      "A card component with ultimate flexibility and customization.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/card.tsx"
      }
    ],
    exampleCount: 7
  },
  {
    id: "carousel",
    name: "Carousel",
    description:
      "A powerful, flexible carousel component built with Embla Carousel.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/carousel.tsx"
      }
    ],
    dependencies: ["embla-carousel-react", "@tailgrids/icons"],
    requires: ["button"],
    exampleCount: 5
  },
  {
    id: "chart",
    name: "Chart",
    description: "A chart component with multiple variants.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/chart.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "recharts"],
    exampleCount: 5,
    cssVars: {
      theme: {
        "color-chart-1": "var(--chart-1)",
        "color-chart-2": "var(--chart-2)",
        "color-chart-3": "var(--chart-3)",
        "color-chart-4": "var(--chart-4)",
        "color-chart-5": "var(--chart-5)"
      },
      light: {
        "chart-1": "oklch(0.544 0.241 267.876)",
        "chart-2": "oklch(0.725 0.143 168.741)",
        "chart-3": "oklch(0.667 0.169 53.381)",
        "chart-4": "oklch(0.606 0.219 292.717)",
        "chart-5": "oklch(0.593 0.151 245.368)"
      },
      dark: {
        "chart-1": "oklch(0.646 0.183 267.813)",
        "chart-2": "oklch(0.773 0.153 163.223)",
        "chart-3": "oklch(0.772 0.173 65.367)",
        "chart-4": "oklch(0.709 0.159 293.541)",
        "chart-5": "oklch(0.692 0.16 240.379)"
      }
    }
  },
  {
    id: "checkbox",
    name: "Checkbox",
    description: "A checkbox component with label and multiple states.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/checkbox.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "@tailgrids/icons"]
  },
  {
    id: "collapsible",
    name: "Collapsible",
    description:
      "A high-performance context menu component that appears when triggered by a right-click or long-press.",
    type: "component",
    exampleCount: 6,
    files: [
      {
        type: "core",
        path: "/core/collapsible.tsx"
      }
    ],
    dependencies: ["@base-ui/react", "@tailgrids/icons"]
  },
  {
    id: "context-menu",
    name: "Context Menu",
    description: "A context menu component with multiple variants.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/context-menu.tsx"
      }
    ],
    dependencies: ["react-aria-components"]
  },
  {
    id: "combobox",
    name: "Combobox",
    description: "A combobox component with multiple variants.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/combobox/combobox.tsx",
        targetPath: "/core/combobox/combobox.tsx"
      },
      {
        type: "core",
        path: "/core/combobox/multi-combobox.tsx",
        targetPath: "/core/combobox/multi-combobox.tsx"
      },
      {
        type: "core",
        path: "/core/combobox/index.ts",
        targetPath: "/core/combobox/index.ts"
      }
    ],
    dependencies: ["react-aria-components", "@tailgrids/icons"],
    exampleCount: 10,
    requires: ["badge"]
  },
  {
    id: "command",
    name: "Command",
    description: "A command menu component with multiple variants.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/command.tsx"
      }
    ],
    dependencies: ["react-aria-components", "@tailgrids/icons"]
  },
  {
    id: "date-field",
    name: "Date Field",
    description: "A React date field component that lets users input a date.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/date-field.tsx",
        targetPath: "/core/date-field.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "react-aria-components"],
    exampleCount: 9
  },
  {
    id: "date-picker",
    name: "Date Picker",
    description: "A component to select a date.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/date-picker.tsx",
        targetPath: "/core/date-picker.tsx"
      }
    ],
    dependencies: ["react-aria-components"],
    exampleCount: 11
  },
  {
    id: "description",
    name: "Description",
    description:
      "A description component that provides additional context or instructions for form fields.",
    type: "component",
    exampleCount: 2,
    files: [
      {
        type: "core",
        path: "/core/description.tsx"
      }
    ],
    dependencies: ["react-aria-components"]
  },
  {
    id: "dialog",
    name: "Dialog",
    description:
      "A dialog component that display a modal overlay above the main page content.",
    type: "component",
    exampleCount: 9,
    files: [
      {
        type: "core",
        path: "/core/dialog.tsx"
      }
    ],
    dependencies: ["react-aria-components", "@tailgrids/icons"],
    requires: ["button", "overlay"]
  },
  {
    id: "drawer",
    name: "Drawer",
    description:
      "A drawer component that slides in from the edge of the screen, typically used for navigation or displaying additional content.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/drawer.tsx"
      }
    ],
    dependencies: [
      "react-aria-components",
      "@tailgrids/icons",
      "class-variance-authority"
    ]
  },
  {
    id: "dropdown",
    name: "Dropdown",
    description:
      "A dropdown component with multiple variants and support for icons.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/dropdown.tsx"
      }
    ],
    dependencies: ["react-aria-components"]
  },
  {
    id: "field",
    name: "Field",
    description:
      "A collection of components for building accessible and flexible form fields.",
    type: "component",
    exampleCount: 5,
    files: [
      {
        type: "core",
        path: "/core/field.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "react-aria-components"]
  },
  {
    id: "hover-card",
    name: "Hover Card",
    description:
      "A hover card component that displays information when the user hovers over an element.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/hover-card.tsx"
      }
    ],
    dependencies: ["@base-ui/react"],
    exampleCount: 4
  },
  {
    id: "input",
    name: "Input",
    description:
      "An input component with multiple variants and support for icons.",
    type: "component",
    exampleCount: 6,
    files: [
      {
        type: "core",
        path: "/core/input.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "react-aria-components"]
  },
  {
    id: "input-group",
    name: "Input Group",
    description:
      "A flexible and accessible input group component that allows you to combine multiple input elements, such as text inputs, buttons, and icons, into a single cohesive unit.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/input-group.tsx"
      }
    ],
    dependencies: ["class-variance-authority"],
    exampleCount: 4,
    requires: ["input", "text-area", "button"]
  },
  {
    id: "label",
    name: "Label",
    description: "A label component for form fields.",
    type: "component",
    exampleCount: 2,
    files: [
      {
        type: "core",
        path: "/core/label.tsx"
      }
    ],
    dependencies: ["react-aria-components"]
  },
  {
    id: "link",
    name: "Link",
    description: "A link component with multiple variants.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/link.tsx"
      }
    ],
    dependencies: ["class-variance-authority"]
  },
  {
    id: "list",
    name: "List",
    description: "A list component with multiple variants.",
    type: "component",
    exampleCount: 9,
    files: [
      {
        type: "core",
        path: "/core/list.tsx"
      }
    ],
    dependencies: ["class-variance-authority"]
  },
  {
    id: "menubar",
    name: "Menubar",
    description:
      "A responsive menu bar component that provides a horizontal row of menu triggers, each opening a dropdown menu.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/menubar.tsx"
      }
    ],
    dependencies: ["@base-ui/react", "@tailgrids/icons"]
  },
  {
    id: "native-select",
    name: "Native Select",
    description: "A native select component with multiple variants.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/native-select.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "@tailgrids/icons"]
  },
  {
    id: "navigation-menu",
    name: "Navigation Menu",
    description:
      "A navigation menu component that provides a clear visual structure for the primary links of a website or application.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/navigation-menu.tsx"
      }
    ],
    dependencies: ["@base-ui/react", "@tailgrids/icons"]
  },
  {
    id: "number-field",
    name: "Number Field",
    description:
      "A component for entering numeric values with increment and decrement buttons.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/number-field.tsx"
      }
    ],
    exampleCount: 9,
    dependencies: ["react-aria-components", "class-variance-authority"]
  },
  {
    id: "otp-input",
    name: "OTP Input",
    description: "A component for entering one-time passwords.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/otp-input.tsx"
      }
    ],
    exampleCount: 5
  },
  {
    id: "overlay",
    name: "Overlay",
    description: "A component for displaying content in a floating container.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/overlay.tsx"
      }
    ],
    dependencies: ["react-aria-components"],
    exampleCount: 3
  },
  {
    id: "pagination",
    name: "Pagination",
    description: "A component for navigating between pages.",
    type: "component",
    exampleCount: 5,
    files: [
      {
        type: "core",
        path: "/core/pagination.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "@tailgrids/icons"],
    requires: ["button"]
  },
  {
    id: "popover",
    name: "Popover",
    description:
      "A popover component that displays content in a floating container.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/popover.tsx"
      }
    ],
    dependencies: ["react-aria-components"],
    requires: ["button", "overlay"]
  },
  {
    id: "progress",
    name: "Progress",
    description: "A progress bar component with multiple variants.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/progress.tsx"
      }
    ],
    exampleCount: 3
  },
  {
    id: "radio-input",
    name: "Radio Input",
    description: "A radio button component with label and multiple states.",
    type: "component",
    exampleCount: 7,
    files: [
      {
        type: "core",
        path: "/core/radio-input.tsx"
      }
    ],
    dependencies: ["class-variance-authority"]
  },
  {
    id: "range-calendar",
    name: "Range Calendar",
    description: "A calendar component for selecting a range of dates.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/range-calendar.tsx"
      }
    ],
    dependencies: [
      "@tailgrids/icons",
      "class-variance-authority",
      "react-aria-components",
      "@internationalized/date"
    ],
    requires: ["button"],
    exampleCount: 9
  },
  {
    id: "resizable",
    name: "Resizable",
    description:
      "Accessible resizable panel groups and layouts with keyboard support.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/resizable.tsx"
      }
    ],
    dependencies: ["react-resizable-panels"],
    exampleCount: 3
  },
  {
    id: "scroll-area",
    name: "Scroll Area",
    description: "A scroll area component to add scrollbars to an element.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/scroll-area.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "@base-ui/react"],
    exampleCount: 3
  },
  {
    id: "select",
    name: "Select",
    description: "A select component with multiple variants.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/select.tsx"
      }
    ],
    dependencies: ["react-aria-components", "@tailgrids/icons"],
    exampleCount: 9,
    requires: ["button"]
  },
  {
    id: "separator",
    name: "Separator",
    description: "A separator component to separate content.",
    type: "component",
    exampleCount: 1,
    files: [
      {
        type: "core",
        path: "/core/separator.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "react-aria-components"]
  },
  {
    id: "sheet",
    name: "Sheet",
    description:
      "A sheet component that slides in from the edge of the screen, typically used for navigation or displaying additional content.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/sheet.tsx"
      }
    ],
    dependencies: [
      "react-aria-components",
      "@tailgrids/icons",
      "class-variance-authority"
    ]
  },
  {
    id: "sidebar",
    name: "Sidebar",
    description: "A reusable, responsive, and accessible sidebar component.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/sidebar.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "react-aria-components"],
    requires: ["input", "separator", "skeleton"],
    exampleCount: 4,
    cssVars: {
      theme: {
        "color-sidebar": "var(--sidebar)",
        "color-sidebar-foreground": "var(--sidebar-foreground)",
        "color-sidebar-primary": "var(--sidebar-primary)",
        "color-sidebar-primary-foreground": "var(--sidebar-primary-foreground)",
        "color-sidebar-accent": "var(--sidebar-accent)",
        "color-sidebar-accent-foreground": "var(--sidebar-accent-foreground)",
        "color-sidebar-border": "var(--sidebar-border)",
        "color-sidebar-ring": "var(--sidebar-ring)"
      },
      light: {
        sidebar: "oklch(1 0 0)",
        "sidebar-foreground": "oklch(0.52 0.017 264.418)",
        "sidebar-primary": "oklch(0.544 0.241 267.876)",
        "sidebar-primary-foreground": "oklch(1 0 0)",
        "sidebar-accent": "oklch(0.21 0.034 263.436 / 5%)",
        "sidebar-accent-foreground": "oklch(0.21 0.034 263.436)",
        "sidebar-border": "oklch(0.928 0.006 264.531)",
        "sidebar-ring": "oklch(0.544 0.241 267.876)"
      },
      dark: {
        sidebar: "oklch(0.21 0.032 264.665)",
        "sidebar-foreground": "oklch(0.707 0.022 261.749)",
        "sidebar-primary": "oklch(0.544 0.241 267.876)",
        "sidebar-primary-foreground": "oklch(1 0 0)",
        "sidebar-accent": "oklch(1 0 0 / 7%)",
        "sidebar-accent-foreground": "oklch(1 0 0 / 90%)",
        "sidebar-border": "oklch(0.373 0.034 260.169 / 70%)",
        "sidebar-ring": "oklch(0.646 0.183 267.813)"
      }
    }
  },
  {
    id: "skeleton",
    name: "Skeleton",
    description: "A component to indicate a loading state.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/skeleton.tsx"
      }
    ],
    exampleCount: 9
  },
  {
    id: "slider",
    name: "Slider",
    description: "A slider component to select a value from a range.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/slider.tsx"
      }
    ],
    dependencies: ["react-aria-components", "react-stately"],
    exampleCount: 5
  },
  {
    id: "social-button",
    name: "Social Button",
    description: "A button component for social media actions.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/social-button.tsx"
      }
    ],
    requires: ["button"]
  },
  {
    id: "spinner",
    name: "Spinner",
    description: "A spinner component to indicate a loading state.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/spinner/index.tsx",
        targetPath: "/core/spinner/index.tsx"
      },
      {
        type: "core",
        path: "/core/spinner/default.tsx",
        targetPath: "/core/spinner/default.tsx"
      },
      {
        type: "core",
        path: "/core/spinner/dotted.tsx",
        targetPath: "/core/spinner/dotted.tsx"
      },
      {
        type: "core",
        path: "/core/spinner/dotted-round.tsx",
        targetPath: "/core/spinner/dotted-round.tsx"
      }
    ],
    exampleCount: 4
  },
  {
    id: "table",
    name: "Table",
    description: "A table component with multiple variants.",
    type: "component",
    exampleCount: 4,
    files: [
      {
        type: "core",
        path: "/core/table.tsx"
      }
    ],
    dependencies: ["class-variance-authority"]
  },
  {
    id: "tabs",
    name: "Tabs",
    description: "A tabs component with multiple variants.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/tabs.tsx"
      }
    ],
    dependencies: ["class-variance-authority"],
    exampleCount: 5,
    requires: ["badge"]
  },
  {
    id: "text-area",
    name: "Text Area",
    description: "A multiline text input component.",
    type: "component",
    exampleCount: 7,
    files: [
      {
        type: "core",
        path: "/core/text-area.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "react-aria-components"]
  },
  {
    id: "text-field",
    name: "Text Field",
    description: "A wrapper for text inputs.",
    type: "component",
    exampleCount: 5,
    files: [
      {
        type: "core",
        path: "/core/text-field.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "react-aria-components"]
  },
  {
    id: "time-field",
    name: "Time Field",
    description: "A segment-based time input component.",
    type: "component",
    exampleCount: 7,
    files: [
      {
        type: "core",
        path: "/core/time-field.tsx"
      }
    ],
    dependencies: ["react-aria-components"]
  },
  {
    id: "time-picker",
    name: "Time Picker",
    description: "A component to select a time.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/time-picker.tsx"
      }
    ],
    dependencies: ["react-aria-components"]
  },
  {
    id: "toast",
    name: "Toast",
    description: "A toast component for displaying notifications.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/toast.tsx"
      }
    ],
    dependencies: ["class-variance-authority", "@tailgrids/icons"],
    exampleCount: 5,
    requires: ["avatar", "button", "link"]
  },
  {
    id: "toggle",
    name: "Toggle",
    description: "A toggle switch component.",
    type: "component",
    files: [
      {
        type: "core",
        path: "/core/toggle.tsx"
      }
    ],
    exampleCount: 3
  },
  {
    id: "tooltip",
    name: "Tooltip",
    description: "A tooltip component.",
    type: "component",
    exampleCount: 3,
    files: [
      {
        type: "core",
        path: "/core/tooltip.tsx"
      }
    ],
    dependencies: ["@floating-ui/react"]
  }
];
