"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  FormEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Clock, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  MIN_SEARCH_LENGTH,
  readRecentSearches,
  writeRecentSearch,
} from "../lib/recent-searches";
import styles from "./cards-search.module.scss";

const DESKTOP_MQ = "(min-width: 701px)";

type CardsSearchProps = {
  onSearch?: (query: string) => void;
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_MQ);
    const sync = () => setIsDesktop(media.matches);

    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  return isDesktop;
}

export function CardsSearch({ onSearch }: CardsSearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q")?.trim() ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const isDesktop = useIsDesktop();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownId = useId();

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setRecentSearches(readRecentSearches());
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const open = useCallback(() => {
    if (!isDesktop) return;
    setRecentSearches(readRecentSearches());
    setIsOpen(true);
  }, [isDesktop]);

  useEffect(() => {
    if (!isDesktop && isOpen) {
      setIsOpen(false);
    }
  }, [isDesktop, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        inputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  const runSearch = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();

      if (trimmed.length < MIN_SEARCH_LENGTH) {
        return;
      }

      setRecentSearches(writeRecentSearch(trimmed));
      onSearch?.(trimmed);
      close();
      inputRef.current?.blur();
      router.push(`/?q=${encodeURIComponent(trimmed)}`);
    },
    [close, onSearch, router],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runSearch(query);
  };

  const trimmedQuery = query.trim();

  return (
    <div
      className={styles.root}
      data-open={isOpen && isDesktop ? "true" : "false"}
    >
      {isOpen && isDesktop ? (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Закрыть поиск"
          onClick={() => {
            close();
            inputRef.current?.blur();
          }}
        />
      ) : null}

      <div className={styles.shell}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={open}
            placeholder="Поиск объявлений..."
            className={styles.input}
            autoComplete="off"
            aria-expanded={isOpen && isDesktop}
            aria-controls={isOpen && isDesktop ? dropdownId : undefined}
            aria-haspopup="listbox"
          />
          <Button type="submit" className={styles.button}>
            Найти
          </Button>
        </form>

        {isOpen && isDesktop ? (
          <div
            id={dropdownId}
            className={styles.dropdown}
            role="listbox"
            aria-label="Подсказки поиска"
          >
            {trimmedQuery.length >= MIN_SEARCH_LENGTH ? (
              <button
                type="button"
                className={styles.dropdownHintButton}
                onClick={() => runSearch(trimmedQuery)}
              >
                <Search className={styles.dropdownHintIcon} aria-hidden />
                Искать «{trimmedQuery}»
              </button>
            ) : null}

            {recentSearches.length > 0 ? (
              <>
                <p className={styles.dropdownHint}>Недавние запросы</p>
                <ul className={styles.suggestions}>
                  {recentSearches.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        className={styles.suggestion}
                        role="option"
                        onClick={() => runSearch(item)}
                      >
                        <Clock
                          className={styles.suggestionIcon}
                          aria-hidden
                        />
                        <span className={styles.suggestionText}>{item}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            ) : trimmedQuery.length < MIN_SEARCH_LENGTH ? (
              <p className={styles.dropdownHint}>Пока нет недавних запросов</p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
