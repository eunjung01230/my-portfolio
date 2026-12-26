import FoldItem from "@/components/FoldItem";
import SourceLinks from "@/components/SourceLinks";
import { aiPractice } from "@/data/evidence";
import styles from "./AiPractice.module.css";

/** 휴대폰에서는 첫 항목만 펼쳐 둔다. */
export default function AiPractice() {
  return (
    <section className="wrap section" id="ai">
      <h2 className="section-title">AI와 협업하는 방식</h2>
      <div className={styles.panel}>
        <p className={styles.lead}>
          구현과 검증에는 Claude Code를 함께 씁니다. 무엇을 맡길지 정하고, 결과를
          확인하고, 그 결과를 설명하고 책임지는 일은 제가 맡습니다.
        </p>
        <ul>
          {aiPractice.map((item, index) => (
            <FoldItem
              key={item.title}
              about={item.title}
              more="자세히"
              defaultOpen={index === 0}
            >
              <h3>{item.title}</h3>
              <p data-fold="">{item.text}</p>
              <div data-fold="">
                <SourceLinks source={item.source} about={item.title} />
              </div>
            </FoldItem>
          ))}
        </ul>
      </div>
    </section>
  );
}
