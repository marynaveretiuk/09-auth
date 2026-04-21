import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1>NoteHub</h1>
      <Link href="/notes">Go to notes</Link>
      <Link href="/sign-in">Sign in</Link>
    </main>
  );
}
