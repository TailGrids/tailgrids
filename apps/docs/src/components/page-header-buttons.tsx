"use client";

import claudeIcon from "@/assets/logo/anthropic.svg";
import chatGptIcon from "@/assets/logo/chat-gpt.svg";
import grokIcon from "@/assets/logo/grok.svg";
import v0Icon from "@/assets/logo/v0.svg";
import { ChevronRightIcon, CopyIcon } from "@/components/ui/icons";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/registry/ui/dropdown";
import { cn } from "@/utils/cn";
import { Check, FileText, RefreshCircle1Clockwise } from "@tailgrids/icons";
import copy from "copy-text-to-clipboard";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "react-aria-components";
import { usePageContent } from "./page-content-provider";

export function PageHeaderButtons() {
  const content = usePageContent();
  const pathname = usePathname();
  const [isCoping, setIsCoping] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const normalizedPathname = pathname.replace(/^\/docs(?=\/|$)/, "") || "/";
  const markdownPath =
    normalizedPathname === "/"
      ? "/docs/index.md"
      : `/docs${normalizedPathname}.md`;

  const slug = pathname.split("/").filter(Boolean).pop();
  const componentName = slug
    ? slug.charAt(0).toUpperCase() + slug.slice(1)
    : "Component";

  const getPrompt = (base?: string) => {
    const url = `https://tailgrids.com/docs${pathname}`;
    const prompt = `I need help understanding the ${componentName} component from the Tailgrids UI library. Here is the link: ${url}\n\nPlease explain the available props, styling options, and provide usage examples.`;
    if (base) {
      return `${base}${encodeURIComponent(prompt)}`;
    }
    return prompt;
  };

  const handleCopy = () => {
    setIsCoping(true);
    copy(content);

    setTimeout(() => {
      setIsCoping(false);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1500);
    }, 500);
  };

  const menuItems = [
    {
      label: "View as Markdown",
      icon: <FileText className="size-5 font-normal dark:text-white/75" />,
      onAction: () => {
        window.open(markdownPath, "_blank");
      }
    },
    {
      label: "ChatGPT",
      icon: (
        <Image src={chatGptIcon} alt="ChatGPT" className="size-5 dark:invert" />
      ),
      href: getPrompt("https://chatgpt.com/?q=")
    },
    {
      label: "Claude",
      icon: (
        <Image src={claudeIcon} alt="Claude" className="size-5 dark:invert" />
      ),
      href: getPrompt("https://claude.ai/new?q=")
    },
    {
      label: "v0",
      icon: <Image src={v0Icon} alt="v0" className="size-5 dark:invert" />,
      href: getPrompt("https://v0.dev/chat?q=")
    },
    {
      label: "Grok",
      icon: <Image src={grokIcon} alt="Grok" className="size-5 dark:invert" />,
      href: getPrompt("https://grok.com/?q=")
    }
  ];

  const buttonClasses =
    "group flex items-center gap-1.5 pl-2.5 pr-3 py-1.5 text-sm font-medium text-gray-500 dark:text-gray-400 -tracking-[0.2px] bg-white dark:bg-white/5 leading-5 rounded-[10px] shadow-navbar-icon dark:shadow-none hover:text-title hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:shadow-none transition-colors outline-none dark:border-[#111827] border border-transparent";

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleCopy}
        className={cn(
          buttonClasses,
          "text-[#374151] hover:text-[#374151] dark:text-white"
        )}
      >
        {isCoping ? (
          <RefreshCircle1Clockwise className="size-5 stroke-[1.5] animate-spin" />
        ) : isCopied ? (
          <Check className="size-5 stroke-[1.5]" />
        ) : (
          <CopyIcon className="size-5 stroke-[1.5]" />
        )}
        <span>
          {isCoping ? "Copying..." : isCopied ? "Copied" : "Copy Page"}
        </span>
      </button>

      <DropdownMenuTrigger isOpen={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
        <Button
          data-state={isDropdownOpen ? "open" : "closed"}
          className={cn(
            buttonClasses,
            "group pr-2 text-[#374151] hover:text-[#374151] dark:text-white"
          )}
        >
          <span>Open in</span>
          <ChevronRightIcon className="size-5 transition-transform duration-200 rotate-90 group-data-[state=open]:-rotate-90 dark:group-hover:text-white" />
        </Button>

        <DropdownMenu className="w-52 p-2 border border-[#EDEDED] shadow-lg rounded-xl bg-white text-gray-700 dark:bg-gray-950 dark:border-gray-800 dark:text-gray-300">
          {menuItems.map(item => (
            <DropdownMenuItem
              key={item.label}
              onAction={item.onAction}
              href={item.href}
              target={item.href ? "_blank" : undefined}
              className="pl-2.5 py-2.5 rounded-lg cursor-pointer text-gray-700 hover:bg-gray-100 hover:text-gray-900 focus:bg-gray-100 focus:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white dark:focus:bg-gray-800 dark:focus:text-white"
            >
              {item.icon}
              <span className="text-sm font-medium leading-5 -tracking-[0.2px]">
                {item.label}
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenu>
      </DropdownMenuTrigger>
    </div>
  );
}
