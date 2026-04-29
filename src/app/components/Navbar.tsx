"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

type NavbarProps = {
  onSearch: (query: string) => void;
};

const Navbar = ({ onSearch }: NavbarProps) => {
  const [query, setQuery] = useState("");

  const handleQueryChange = (value: string) => {
    setQuery(value);

    if (value.trim() === "") {
      onSearch("");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(query);
  };

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        <span className={styles.logoMark}>M</span>
        <span className={styles.logoText}>
          Movie<span>World</span>
        </span>
      </Link>

      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <span className={styles.searchIcon} aria-hidden="true" />
        <input
          className={styles.searchInput}
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          placeholder="Search movies..."
          type="search"
        />
        <button className={styles.searchButton} type="submit">
          Search
        </button>
      </form>

      <div className={styles.links}>
        <Link href="/" className={styles.activeLink}>
          Home
        </Link>
        <Link href="/movies">Movies</Link>
        <Link href="/about">About</Link>
      </div>
    </nav>
  );
};

export default Navbar;

