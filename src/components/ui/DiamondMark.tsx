export function DiamondMark({
  className = "",
  tone = "aether",
}: {
  className?: string;
  tone?: "aether" | "violet" | "chrome";
}) {
  const fill =
    tone === "violet"
      ? "linear-gradient(135deg, #efe8ff 0%, #7a6ab0 100%)"
      : tone === "chrome"
        ? "linear-gradient(135deg, #ffffff 0%, #d0d4de 100%)"
        : "linear-gradient(135deg, #d4f4fa 0%, #1eb6d4 55%, #7a6ab0 100%)";

  return (
    <span
      aria-hidden
      className={`inline-block h-1.5 w-1.5 rotate-45 ${className}`}
      style={{
        background: fill,
        boxShadow:
          tone === "violet"
            ? "0 0 8px rgba(122, 106, 176, 0.55)"
            : "0 0 8px rgba(30, 182, 212, 0.5)",
      }}
    />
  );
}
