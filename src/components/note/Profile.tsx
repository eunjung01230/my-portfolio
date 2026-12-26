import Dotted from "@/components/Dotted";
import { profile } from "@/data/profile";
import styles from "./Profile.module.css";

/** 첫 화면 아래의 기본 정보: 학력, 교육, 주력 기술, 관심 분야 */
export default function Profile() {
  return (
    <dl className={`wrap ${styles.profile}`}>
      {profile.facts.map(({ label, text, note }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <Dotted items={text.split(" · ")} /> {note && <small>{note}</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
