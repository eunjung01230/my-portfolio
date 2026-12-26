"use client";

import { useState } from "react";
import styles from "./labs.module.css";

const posts = [
  { episode: 2, title: "첫인상과 달랐던 두 주인공" },
  { episode: 4, title: "4화 마지막 장면 이야기" },
  { episode: 7, title: "복선이 이렇게 풀릴 줄은" },
  { episode: 12, title: "결말까지 본 사람만" },
];

export default function SpoilerLab() {
  const [seen, setSeen] = useState(4);

  return (
    <div className={styles.lab}>
      <h3>몇 화까지 보셨나요? {seen}화</h3>
      <input
        id="seen-episode"
        className={styles.range}
        type="range"
        min={1}
        max={12}
        value={seen}
        aria-label="내가 본 회차"
        onChange={(event) => setSeen(Number(event.target.value))}
      />
      <ul className={styles.posts}>
        {posts.map(({ episode, title }) => (
          <li key={episode} data-locked={episode > seen}>
            <span>
              {episode > seen ? `${episode}화까지 보면 열립니다` : title}
            </span>
            <span>{episode}화</span>
          </li>
        ))}
      </ul>
      <p>글쓴이가 고른 회차가 내 진도 이하일 때만 글이 열립니다.</p>
      <p className={styles.hint}>서비스의 규칙을 보여 주는 예시 글입니다.</p>
    </div>
  );
}
