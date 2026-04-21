import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h2>Note not found</h2>

      <Link
        href="/notes"
        style={{
          marginTop: "16px",
          display: "inline-block",
          color: "#2563eb",
          fontWeight: 600,
        }}
      >
        Back to notes
      </Link>
    </div>
  );
}
