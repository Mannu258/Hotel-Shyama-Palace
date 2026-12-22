// Marks a real photo of another hotel, so guests do not take it for our own room.
export default function RepresentativeBadge() {
  return (
    <span className="absolute bottom-0 left-0 px-3 py-1.5 text-xs rounded-tr-lg bg-[rgba(10,16,23,0.85)] text-[#f5ede0]">
      Representative photo
    </span>
  );
}
