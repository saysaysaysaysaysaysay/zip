import Link from "next/link";

import { Button } from "@/components/ui/button";

import styles from "./not-found.module.scss";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <p className={styles.code} aria-hidden>
          404
        </p>
        <h1 className={styles.title}>Такой страницы нет</h1>
        <p className={styles.text}>
          Либо её уже убрали, либо в адресе закралась опечатка.
        </p>
        <Button
          nativeButton={false}
          render={<Link href="/" />}
          className={styles.cta}
          size="lg"
        >
          Найти объявления
        </Button>
      </main>
    </div>
  );
}
