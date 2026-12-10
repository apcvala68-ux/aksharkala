export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <div
        className="w-8 h-8 border-2 rounded-full animate-spin"
        style={{ borderColor: "#E4D3BA", borderTopColor: "#B8862B" }}
      />
      <p
        className="text-[13px] tracking-[0.1em]"
        style={{ fontFamily: "var(--font-inter)", color: "#5A464B" }}
      >
        Loading…
      </p>
    </div>
  );
}
