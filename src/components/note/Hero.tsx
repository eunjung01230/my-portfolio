"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Roles from "@/components/Roles";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { pdfFile } from "@/lib/pdf";
import { prefersReducedMotion } from "@/lib/motion";
import { keepTogether } from "@/lib/text";
import styles from "./Hero.module.css";

// 꼭짓점 수가 같아야 종이가 비행기 모양으로 이어서 접힌다.
const sheetShape =
  "polygon(0% 0%, 50% 0%, 100% 0%, 100% 50%, 100% 100%, 50% 100%, 0% 100%)";
const planeShape =
  "polygon(2% 40%, 40% 22%, 98% 3%, 86% 48%, 74% 96%, 47% 66%, 32% 60%)";

// 비행이나 상세 화면에서 돌아올 때는 등장 동작을 되풀이하지 않는다.
let visited = false;

export default function Hero() {
  const [returning] = useState(() => visited);
  useEffect(() => {
    visited = true;
  }, []);
  // 고른 뒤에 받기 시작하면 빈 종이가 펼쳐지므로, 첫 화면이 뜬 뒤 나머지를 미리 받는다.
  useEffect(() => {
    function preloadRest() {
      for (const { src } of projects.slice(1).flatMap((p) => p.screens)) {
        new window.Image().src = src.src;
      }
    }
    if (document.readyState === "complete") preloadRest();
    else addEventListener("load", preloadRest, { once: true });
    return () => removeEventListener("load", preloadRest);
  }, []);
  const [selected, setSelected] = useState(0);
  const [shown, setShown] = useState(0);
  const run = useRef(0);
  const papers = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLAnchorElement>(null);
  const plane = useRef<HTMLSpanElement>(null);

  /** 보던 종이는 비행기로 접혀 날아가고, 다음 종이가 노트에서 펼쳐진다. */
  async function open(index: number) {
    if (index === selected) return;
    const id = ++run.current;
    const page = sheet.current;
    const flyer = plane.current;
    const stage = papers.current;
    setSelected(index);
    if (!page || !flyer || !stage || prefersReducedMotion()) {
      setShown(index);
      return;
    }

    for (const element of [page, flyer]) {
      element.getAnimations().forEach((animation) => animation.cancel());
    }
    const fold = page.animate(
      [
        { clipPath: sheetShape, transform: "none" },
        { clipPath: planeShape, transform: "scale(.34, .29)", offset: 0.88 },
        { clipPath: planeShape, transform: "scale(.33, .28)" },
      ],
      { duration: 220, easing: "cubic-bezier(.45,0,.3,1)", fill: "forwards" },
    );
    try {
      await fold.finished;
    } catch {
      return; // 접는 중에 다른 프로젝트를 골랐다.
    }
    if (id !== run.current) return;
    flushSync(() => setShown(index));
    fold.cancel();

    const { width, height } = stage.getBoundingClientRect();
    const wide = innerWidth > 900;
    const from = wide
      ? `translate(${-width * 0.86}px, ${height * 0.52}px)`
      : `translate(0, ${height * 0.5}px)`;
    flyer.animate(
      [
        { opacity: 1, transform: "none" },
        {
          opacity: 1,
          transform: "translate(60px, -70px) rotate(-14deg) scale(.95)",
          offset: 0.35,
        },
        {
          opacity: 1,
          transform: `translate(${width * 0.42}px, ${-height * 0.62}px) rotate(-6deg) scale(.6)`,
          offset: 0.85,
        },
        {
          opacity: 0,
          transform: `translate(${width * 0.62}px, ${-height * 0.8}px) scale(.45)`,
        },
      ],
      { duration: 600, easing: "cubic-bezier(.4,0,.5,1)" },
    );
    page.animate(
      [
        { transform: `${from} rotate(-14deg) scale(.12)`, opacity: 0 },
        { opacity: 1, offset: 0.25 },
        { transform: "none", opacity: 1 },
      ],
      {
        duration: 360,
        easing: "cubic-bezier(.2,.75,.2,1)",
      },
    );
  }

  const project = projects[shown];
  const phone = project.screens[0].phone;

  return (
    <section
      className={`${styles.hero} ${returning ? "" : styles.entering}`}
      id="about"
    >
      <div className={styles.picture} aria-hidden="true" />
      <div className={`wrap ${styles.grid}`}>
        <div>
          <Roles />
          <h1>
            {profile.headline[0]}
            <br />
            {profile.headline[1]}
          </h1>
          <p className={styles.lead}>{keepTogether(profile.direction)}</p>
          <p className={styles.actions}>
            <a className="button" href="#results">
              무엇을 고쳤는지 보기
            </a>
            <Link className="text-link" href="/flight/">
              비행하며 둘러보기
            </Link>
            <a className="text-link" {...pdfFile()}>
              포트폴리오 PDF ↓
            </a>
          </p>
        </div>

        <div className={styles.stage}>
          <div className={styles.papers} ref={papers}>
            <a className={styles.sheet} ref={sheet} href={`#${project.slug}`}>
              <span className={styles.caption}>
                <strong>{project.name}</strong>
                <span>{project.label}</span>
                <em>자세히 ↓</em>
              </span>
              <span
                className={`${styles.view} ${phone ? styles.phones : ""}`}
                style={phone ? { background: project.tint } : undefined}
              >
                {(phone ? project.screens : project.screens.slice(0, 1)).map(
                  (screen) => (
                    <Image
                      key={screen.alt}
                      src={screen.src}
                      alt={screen.alt}
                      preload={shown === 0}
                    />
                  ),
                )}
              </span>
            </a>
            <span className={styles.plane} ref={plane} aria-hidden="true" />
          </div>
          <div
            className={styles.picker}
            role="group"
            aria-label="펼쳐 볼 프로젝트"
          >
            {projects.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={index === selected}
                onClick={() => open(index)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
