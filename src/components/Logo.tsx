type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: number;
};

export function Logo({ className, showWordmark = true, size = 18 }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <Mark size={size} />
      {showWordmark && (
        <span className="text-[14px] font-medium tracking-[0.02em] text-white lowercase">
          snzwlabs
        </span>
      )}
    </div>
  );
}

function Mark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M17 7.5 C 17 5.5 15 4.5 12.5 4.5 C 9.8 4.5 8 5.7 8 7.8 C 8 9.6 9.5 10.6 12 11 C 14.5 11.4 16 12.5 16 14.5 C 16 16.6 14 18 11.5 18 C 9 18 7 17 7 14.8"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
