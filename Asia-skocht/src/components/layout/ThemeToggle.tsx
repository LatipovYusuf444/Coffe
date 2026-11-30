"use client";

import { Moon, Sun } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { useTheme } from "@/hooks/useTheme";
import { IconButton } from "@/components/ui/IconButton";

export function ThemeToggle() {
  const { t } = useI18n();
  const { theme, setTheme } = useTheme();
  const isDark = theme !== "light";
  return (
    <IconButton
      label={isDark ? t.nav.toLight : t.nav.toDark}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      suppressHydrationWarning
    >
      {/* Both icons rendered; CSS picks the right one → no hydration mismatch. */}
      <Sun aria-hidden className="hidden size-[18px] dark:block" />
      <Moon aria-hidden className="size-[18px] dark:hidden" />
    </IconButton>
  );
}
