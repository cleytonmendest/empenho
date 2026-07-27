/* The little "bricks" logo mark used in the header and footer. */
export default function BrandMark() {
  return (
    <span className="mark">
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <g fill="#fff">
          <rect x="2" y="3" width="11" height="6" rx="1.1" />
          <rect x="15" y="3" width="11" height="6" rx="1.1" />
          <rect x="2" y="11" width="6" height="6" rx="1.1" />
          <rect x="9.5" y="11" width="11" height="6" rx="1.1" />
          <rect x="22.5" y="11" width="3.5" height="6" rx="1.1" />
          <rect x="2" y="19" width="11" height="6" rx="1.1" />
          <rect x="15" y="19" width="11" height="6" rx="1.1" />
        </g>
      </svg>
    </span>
  );
}
