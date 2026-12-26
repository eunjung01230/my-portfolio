import { profile } from "@/data/profile";

/** 머리말의 이름. 본명을 먼저, Aven 은 한 단계 가볍게 보여 준다. */
export default function SiteName() {
  return (
    <span className="site-name">
      {profile.name} <span>{profile.brand}</span>
    </span>
  );
}
