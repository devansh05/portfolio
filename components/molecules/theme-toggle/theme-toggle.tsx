"use client";

import { useRef, useSyncExternalStore } from "react";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";

import Button from "@/components/atoms/button/button";
import Icon from "@/components/atoms/icon/icon";

import styles from "./theme-toggle.module.css";

type ThemeToggleProps = Readonly<{
  goDark: string;
  goLight: string;
  useSystem: string;
}>;

const subscribe = () => () => {};
// Server cannot access your computer's internet connectivity.
// Therefore, we provide a default values of true & false for server rendering and initial hydration.
const getClientSnapshot = () => true; // returns true after hydration to let react know if we need to display the icon
const getServerSnapshot = () => false; // return false to let react know that hydration is not completed hence wait

export default function ThemeToggle({
  goDark,
  goLight,
  useSystem,
}: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isHydrated = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const isManualTheme = isHydrated && (theme === "light" || theme === "dark");

  function handleThemeChange() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  function handleSystemTheme() {
    setTheme("system");
    toggleRef.current?.focus();
  }

  return (
    <div className="inline-flex items-center">
      <Button ref={toggleRef} onClick={handleThemeChange}>
        <span className={styles.goDark}>
          <Icon icon={Moon} />
          {goDark}
        </span>

        <span className={styles.goLight}>
          <Icon icon={Sun} />
          {goLight}
        </span>
      </Button>

      <Button
        onClick={handleSystemTheme}
        aria-label={useSystem}
        title={useSystem}
        className={isManualTheme ? "" : "invisible"}
        disabled={!isManualTheme}
      >
        <Icon icon={Monitor} />
      </Button>
    </div>
  );
}
