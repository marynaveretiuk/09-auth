import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "50vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
      }}
    >
      <h1>Page not found</h1>
      <Link href="/">Go home</Link>
    </div>
  );
}
