"use client";

import { useState } from "react";
import styles from "./FoldItem.module.css";

/** 휴대폰에서만 일부를 접어 두는 목록 항목. 접을 요소에는 data-fold 를 붙인다. */
export default function FoldItem({
  about,
  more,
  defaultOpen = false,
  children,
}: {
  /** 화면 읽기에서 같은 이름의 버튼을 구분하는 말 */
  about: string;
  more: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <li className={styles.item} data-open={open}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="sr-only">{about}: </span>
        {open ? "접기" : more}
      </button>
      {children}
    </li>
  );
}
