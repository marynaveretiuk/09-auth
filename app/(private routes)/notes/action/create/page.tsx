"use client";

import NoteForm from "@/components/NoteForm/NoteForm";

export default function CreateNotePage() {
  return (
    <main
      style={{
        maxWidth: "760px",
        margin: "0 auto",
        padding: "32px 24px",
      }}
    >
      <h1 style={{ marginTop: 0, marginBottom: "24px" }}>Create note</h1>
      <NoteForm />
    </main>
  );
}
