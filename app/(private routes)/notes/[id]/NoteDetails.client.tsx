"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { fetchNoteById } from "@/lib/api/clientApi";

interface NoteDetailsClientProps {
  id: string;
}

export default function NoteDetailsClient({ id }: NoteDetailsClientProps) {
  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  if (isLoading) {
    return (
      <main
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "32px 24px",
        }}
      >
        <p>Loading...</p>
      </main>
    );
  }

  if (isError || !note) {
    return (
      <main
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "32px 24px",
        }}
      >
        <p>Failed to load note.</p>
      </main>
    );
  }

  return (
    <main
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "32px 24px",
      }}
    >
      <div style={{ marginBottom: "20px" }}>
        <Link
          href="/notes"
          style={{
            textDecoration: "none",
            color: "#2563eb",
            fontWeight: 600,
          }}
        >
          ← Back to notes
        </Link>
      </div>

      <article
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: "16px",
          padding: "24px",
          background: "#fff",
        }}
      >
        <h1
          style={{
            marginTop: 0,
            marginBottom: "16px",
          }}
        >
          {note.title}
        </h1>

        <p
          style={{
            marginTop: 0,
            marginBottom: "16px",
            color: "#4b5563",
            lineHeight: 1.6,
          }}
        >
          {note.content}
        </p>

        <p
          style={{
            marginBottom: "12px",
            color: "#6b7280",
          }}
        >
          Tag: {note.tag}
        </p>
      </article>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "12px",
        }}
      >
        <Link
          href={`/notes/action/${note.id}`}
          style={{
            textDecoration: "none",
            padding: "10px 16px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            color: "#111827",
            fontWeight: 600,
          }}
        >
          Edit
        </Link>
      </div>
    </main>
  );
}
