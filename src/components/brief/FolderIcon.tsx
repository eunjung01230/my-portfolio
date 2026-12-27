import type { FolderIconName } from "@/data/brief";

const icons: Record<FolderIconName, React.ReactNode> = {
  calendar: (
    <>
      <rect x="14" y="22" width="77" height="65" rx="11" fill="#648ef4" />
      <rect x="11" y="17" width="77" height="65" rx="11" fill="#fff" />
      <path d="M11 37V28Q11 17 22 17H77Q88 17 88 28V37Z" fill="#2d60f5" />
      <path d="M30 11V24M69 11V24" stroke="#122968" strokeWidth="7" strokeLinecap="round" />
      <path d="M26 51H28M42 51H44M58 51H60M26 66H28M42 66H44" stroke="#acc9ff" strokeWidth="7" strokeLinecap="round" />
      <circle cx="76" cy="73" r="21" fill="#214dce" />
      <path d="m66 73 7 7 13-15" fill="none" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  video: (
    <>
      <g transform="rotate(-19 52 52)">
        <rect x="8" y="21" width="80" height="62" rx="10" fill="#8650e5" />
        <rect x="14" y="26" width="68" height="50" rx="6" fill="#b895ff" />
      </g>
      <rect x="17" y="21" width="78" height="64" rx="11" fill="#6441b3" />
      <rect x="14" y="17" width="78" height="64" rx="11" fill="#fff" />
      <path d="M44 33Q44 29 48 31L68 43Q72 46 68 49L48 60Q44 62 44 58Z" fill="#7941ed" />
      <path d="M25 69H80" stroke="#dacaff" strokeWidth="4" strokeLinecap="round" />
      <path d="M25 69H43" stroke="#7941ed" strokeWidth="4" strokeLinecap="round" />
      <circle cx="44" cy="69" r="4.5" fill="#7941ed" />
    </>
  ),
  chat: (
    <>
      <g transform="rotate(-18 52 52)">
        <path d="M39 40H79Q95 40 95 56V69Q95 83 79 83H76L80 96 61 83H39Q24 83 24 68V55Q24 40 39 40Z" fill="#efad23" />
      </g>
      <path d="M26 15H68Q84 15 84 33V50Q84 69 68 69H42L21 84 24 68Q8 66 8 50V33Q8 15 26 15Z" fill="#fff" />
      <g fill="#47300a">
        <circle cx="29" cy="42" r="5" />
        <circle cx="46" cy="42" r="5" />
        <circle cx="63" cy="42" r="5" />
      </g>
    </>
  ),
  coffee: (
    <>
      <path d="M65 33H80Q98 33 88 52Q84 61 66 60" stroke="#138868" strokeWidth="9" fill="none" />
      <path d="M12 28H75V56Q75 79 43 79Q12 79 12 56Z" fill="#fff" />
      <ellipse cx="43.5" cy="28" rx="31.5" ry="10" fill="#fff" />
      <ellipse cx="43.5" cy="28" rx="26" ry="6" fill="#925834" />
      <path d="M12 84H77" stroke="#138868" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  timer: (
    <>
      <rect x="43" y="6" width="20" height="13" rx="4" fill="#a33c2b" />
      <circle cx="53" cy="54" r="39" fill="#ea5f42" />
      <circle cx="53" cy="54" r="31" fill="white" />
      <path d="M53 31V54L73 64" stroke="#a33c2b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
};

/** 프로젝트를 나타내는 폴더 앞면 그림 */
export default function FolderIcon({
  name,
  className,
}: {
  name: FolderIconName;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 105 105" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
