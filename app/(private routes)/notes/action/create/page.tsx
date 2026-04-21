"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { createNote } from "@/lib/api/clientApi";
import type { NoteTag } from "@/types/note";

const noteTags: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];

export default function CreateNotePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState<NoteTag>("Todo");

  const mutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      router.push("/notes");
      router.refresh();
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    mutation.mutate({
      title,
      content,
      tag,
    });
  };

  return (
    <main
      style={{
        maxWidth: "760px",
        margin: "0 auto",
        padding: "32px 24px",
      }}
    >
      <h1 style={{ marginTop: 0, marginBottom: "24px" }}>Create note</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "16px",
        }}
      >
        <div style={{ display: "grid", gap: "8px" }}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            style={{
              padding: "12px 14px",
              border: "1px solid #d1d5db",
              borderRadius: "10px",
            }}
          />
        </div>

        <div style={{ display: "grid", gap: "8px" }}>
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            required
            rows={6}
            style={{
              padding: "12px 14px",
              border: "1px solid #d1d5db",
              borderRadius: "10px",
              resize: "vertical",
            }}
          />
        </div>

        <div style={{ display: "grid", gap: "8px" }}>
          <label htmlFor="tag">Tag</label>
          <select
            id="tag"
            value={tag}
            onChange={(event) => setTag(event.target.value as NoteTag)}
            style={{
              padding: "12px 14px",
              border: "1px solid #d1d5db",
              borderRadius: "10px",
            }}
          >
            {noteTags.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            type="submit"
            disabled={mutation.isPending}
            style={{
              padding: "12px 16px",
              borderRadius: "10px",
              border: "none",
              background: "#2563eb",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Save
          </button>

          <button
            type="button"
            onClick={() => router.push("/notes")}
            style={{
              padding: "12px 16px",
              borderRadius: "10px",
              border: "1px solid #d1d5db",
              background: "#fff",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Cancel
          </button>
        </div>

        {mutation.isError && (
          <p style={{ color: "#dc2626", margin: 0 }}>Failed to create note.</p>
        )}
      </form>
    </main>
  );
}
