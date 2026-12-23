/** PLACEHOLDER: text wordmark. Swap for the supplied logo file. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-block text-2xl font-extrabold leading-none tracking-[-0.06em] ${className}`}>
      Chop Runz
    </span>
  );
}
