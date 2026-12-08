export function BotanicalDivider({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  const stroke = dark ? "#d4b263" : "#a1792c";
  const line = dark ? "rgba(212, 178, 99, 0.28)" : "rgba(26, 71, 49, 0.16)";

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-14 sm:w-24" style={{ backgroundColor: line }} />
      <svg
        width="28"
        height="18"
        viewBox="0 0 28 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 2C11.8 6.4 11.8 11.6 14 16C16.2 11.6 16.2 6.4 14 2Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M12.5 11.5C8.5 11.2 4.8 9 2.5 5.8C6.4 5.5 9.8 7.5 12.5 11.5Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M15.5 11.5C19.5 11.2 23.2 9 25.5 5.8C21.6 5.5 18.2 7.5 15.5 11.5Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
      </svg>
      <span className="h-px w-14 sm:w-24" style={{ backgroundColor: line }} />
    </div>
  );
}
