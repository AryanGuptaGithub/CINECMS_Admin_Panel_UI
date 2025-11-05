export default function EmptyState({ text, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-dashed border-white/15 bg-[#131b2c] p-8 text-center text-white/60 ${className}`}
    >
      {text}
    </div>
  );
}
