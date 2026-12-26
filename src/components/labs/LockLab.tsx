"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./labs.module.css";

type Chip = { request: "A" | "B"; waiting?: boolean };
type Scene = {
  shop: Chip[];
  staff: Chip[];
  text: string;
  tone?: "bad" | "good";
};

const names = { A: "담당자 변경", B: "예약 등록" };
const intro = {
  before: "버튼을 누르면 담당자 변경과 예약 등록이 함께 출발합니다.",
  after: "같은 두 요청을 고친 코드로 보내 봅니다.",
};

// projects.ts 의 차곡 첫 번째 사례를 요청 두 개로 줄인 것
const scenes: Record<"before" | "after", Scene[]> = {
  before: [
    {
      shop: [],
      staff: [{ request: "A" }],
      text: "담당자 변경이 직원 행부터 잠급니다.",
    },
    {
      shop: [{ request: "B" }],
      staff: [{ request: "A" }],
      text: "예약 등록은 정비소 행부터 잠급니다. 순서가 반대입니다.",
    },
    {
      shop: [{ request: "B" }, { request: "A", waiting: true }],
      staff: [{ request: "A" }, { request: "B", waiting: true }],
      text: "서로 상대가 놓기를 기다립니다. 교착 상태가 되어 한 요청은 500 오류로 끝납니다.",
      tone: "bad",
    },
  ],
  after: [
    {
      shop: [{ request: "A" }],
      staff: [],
      text: "담당자 변경도 이제 정비소 행부터 잠급니다.",
    },
    {
      shop: [{ request: "A" }, { request: "B", waiting: true }],
      staff: [{ request: "A" }],
      text: "예약 등록은 입구에서 차례를 기다립니다.",
    },
    {
      shop: [{ request: "B" }],
      staff: [{ request: "B" }],
      text: "담당자 변경이 끝나고 예약 등록이 이어집니다.",
    },
    { shop: [], staff: [], text: "두 요청 모두 저장됐습니다.", tone: "good" },
  ],
};

function Chips({ chips }: { chips: Chip[] }) {
  return chips.map(({ request, waiting = false }) => (
    <p
      key={`${request}${waiting}`}
      className={styles.chip}
      data-request={request}
      data-waiting={waiting}
    >
      {names[request]} {waiting ? "기다림" : "잠금"}
    </p>
  ));
}

export default function LockLab({ children }: { children?: React.ReactNode }) {
  const [mode, setMode] = useState<"before" | "after">("before");
  const [step, setStep] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const list = scenes[mode];
  const scene = list[step];
  const running = step >= 0 && step < list.length - 1;

  function play(next: number) {
    setStep(next);
    if (next < list.length - 1) {
      timer.current = setTimeout(() => play(next + 1), 1300);
    }
  }

  function choose(next: "before" | "after") {
    clearTimeout(timer.current);
    setMode(next);
    setStep(-1);
  }

  return (
    <div className={styles.lab}>
      <h3>두 요청이 동시에 오면 어떻게 될까요?</h3>
      <div className={styles.modes} role="group" aria-label="코드 상태">
        <button
          type="button"
          aria-pressed={mode === "before"}
          onClick={() => choose("before")}
        >
          고치기 전
        </button>
        <button
          type="button"
          aria-pressed={mode === "after"}
          onClick={() => choose("after")}
        >
          고친 뒤
        </button>
      </div>
      <div className={styles.rows}>
        <div>
          <h4>정비소 행</h4>
          <Chips chips={scene?.shop ?? []} />
        </div>
        <div>
          <h4>직원 행</h4>
          <Chips chips={scene?.staff ?? []} />
        </div>
      </div>
      <p className={styles.message} data-tone={scene?.tone} aria-live="polite">
        {scene?.text ?? intro[mode]}
      </p>
      <div className={styles.foot}>
        <button
          type="button"
          className={styles.run}
          disabled={running}
          onClick={() => play(0)}
        >
          동시에 보내기
        </button>
        {children}
      </div>
      <p className={styles.hint}>
        잠금 순서를 줄여 그린 그림입니다. 실제로는 같은 조건 240요청에서 500
        오류가 7건에서 0건이 됐습니다.
      </p>
    </div>
  );
}
