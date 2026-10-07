"use client";

import { History, House } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { HistoryModal } from "@/components/history/HistoryModal/HistoryModal";
import { Button } from "@/components/ui/Button/Button";
import { useHistory } from "@/hooks/useHistory";
import { cx } from "@/lib/cx";
import styles from "./AppShell.module.css";

const NAV = [
  { href: "/fill", label: "Enter details", home: false },
  { href: "/", label: "Home", home: true },
  { href: "/link", label: "Check a listing", home: false },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const history = useHistory();

  return (
    <div className={styles.page}>
      <main className={styles.frame}>
        <header className={styles.header}>
          <Link href="/" className={styles.logo} translate="no">
            carvexa<span className={styles.logoDot} aria-hidden="true" />
          </Link>

          <nav className={styles.tab} aria-label="Main">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cx(styles.tabLink, active && styles.tabLinkActive)}
                  aria-current={active ? "page" : undefined}
                >
                  {item.home ? <House size={15} aria-hidden="true" /> : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.headerActions}>
            <Button variant="secondary" onClick={history.open}>
              <History size={15} />
              History
            </Button>
          </div>
        </header>

        {children}
      </main>

      <HistoryModal open={history.isOpen} state={history.state} onClose={history.close} onRetry={history.retry} />
    </div>
  );
}
