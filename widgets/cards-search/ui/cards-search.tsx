"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import styles from "./cards-search.module.scss";

type CardsSearchProps = {
  onSearch?: (query: string) => void;
};

export function CardsSearch({ onSearch }: CardsSearchProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = query.trim();
    if (!trimmed) return;

    onSearch?.(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Поиск объявлений..."
        className={styles.input}
        autoComplete="off"
      />
      <Button type="submit" className={styles.button}>
        Найти
      </Button>
    </form>
  );
}
