import Link from "next/link";

import styles from "./app-footer.module.scss";

const legalLinks = [
  { href: "/terms", label: "Условия использования" },
  { href: "/privacy", label: "Политика конфиденциальности" },
  { href: "/cookies", label: "Политика cookie" },
  { href: "/consent", label: "Согласие на обработку персональных данных" },
] as const;

export function AppFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {year} Пром-склад.рф
        </p>
        <nav className={styles.nav} aria-label="Юридическая информация">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
