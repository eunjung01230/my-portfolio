"use client";

import { useState } from "react";
import styles from "./labs.module.css";

const before = 624592;
const after = 307203;

export default function TransferLab({
  children,
}: {
  children?: React.ReactNode;
}) {
  // 값이 바뀔 때마다 막대를 처음부터 다시 채운다.
  const [run, setRun] = useState(0);

  return (
    <div className={styles.lab}>
      <h3>로그인 화면이 처음 받는 양</h3>
      <div className={styles.bars} key={run} data-run={run > 0}>
        <div>
          고치기 전 <b>{before.toLocaleString("ko-KR")}B</b>
          <i style={{ width: "100%" }} />
        </div>
        <div>
          고친 뒤 <b>{after.toLocaleString("ko-KR")}B</b>
          <i style={{ width: `${(after / before) * 100}%` }} />
        </div>
      </div>
      <p>
        전송량은 50.8% 줄고 LCP는 3,534ms에서 3,011ms가 됐습니다.{" "}
        <strong>
          FCP는 2,555ms에서 2,784ms로 늘었고, 원인은 아직 찾지 못했습니다.
        </strong>
      </p>
      <div className={styles.foot}>
        <button
          type="button"
          className={styles.run}
          onClick={() => setRun(run + 1)}
        >
          같은 속도로 받아 보기
        </button>
        {children}
      </div>
      <p className={styles.hint}>
        Lighthouse 모바일, 로컬 측정 중앙값 (전 9회, 후 3회)
      </p>
    </div>
  );
}
