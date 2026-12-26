import Dotted from "@/components/Dotted";
import { profile } from "@/data/profile";

/** 첫 화면의 직군: 주 직군을 크게, 함께 지원하는 직군을 그 아래 작게 */
export default function Roles() {
  return (
    <div className="roles">
      <p>
        <strong>{profile.role}(PE)</strong> {profile.name}
      </p>
      <p>
        <Dotted items={profile.otherRoles} />
      </p>
    </div>
  );
}
