"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { XIcon } from "@/components/site-header-client";
import { cn } from "@/lib/utils";

export function SiteFooter({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <footer className={cn("w-full border-t border-border", className)}>
      <div className="flex h-14 items-center justify-end gap-3">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="w-7 h-7 flex cursor-pointer items-center justify-center rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          aria-label="Toggle theme"
        >
          <Sun className="w-[14px] h-[14px] hidden dark:block" />
          <Moon className="w-[14px] h-[14px] block dark:hidden" />
        </button>
        <a
          href="https://x.com/heysolomon"
          target="_blank"
          rel="noreferrer"
          aria-label="Solomon on X"
          className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
        >
          <XIcon className="w-[14px] h-[14px]" />
        </a>
      </div>
    </footer>
  );
}
