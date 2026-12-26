export function GuardrailBanner({ track }: { track: "paid" | "free_bridge" }) {
  if (track !== "free_bridge") return null;

  return (
    <div role="note">
      Not a guaranteed seat — external bridge listing.
    </div>
  );
}
