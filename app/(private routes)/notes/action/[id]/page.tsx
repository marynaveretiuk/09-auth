"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter, useParams } from "next/navigation";
import { fetchNoteById, updateNote, deleteNote } from "@/lib/api/clientApi";
import type { NoteTag } from "@/types/note";

const noteTags: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];

export default function EditNotePage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const noteId = params.id;

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", noteId],
    queryFn: () => fetchNoteById(noteId),
    enabled: Boolean(noteId),
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState<NoteTag>("Todo");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setTag(note.tag);
    }
  }, [note]);

  const updateMutation = useMutation({
    mutationFn: (payload: { title: string; content: string; tag: NoteTag }) =>
      updateNote(noteId, payload),
    onSuccess: () => {
      router.push(`/notes/${noteId}`);
      router.refresh();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteNote(noteId),
    onSuccess: () => {
      router.push("/notes");
      router.refresh();
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    updateMutation.mutate({
      title,
      content,
      tag,
    });
  };

  if (isLoading) {
    return <p style={{ padding: "32px" }}>Loading...</p>;
  }

  if (isError || !note) {
    return <p style={{ padding: "32px" }}>Failed to load note.</p>;
  }

  return (
    <main
      style={{
        maxWidth: "760px",
        margin: "0 auto",
        padding: "32px 24px",
      }}
    >
      <h1 style={{ marginTop: 0, marginBottom: "24px" }}>Edit note</h1>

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

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button
            type="submit"
            disabled={updateMutation.isPending}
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
            onClick={() => router.push(`/notes/${noteId}`)}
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

          <button
            type="button"
            onClick={() => deleteMutation.mutate()}
            disabled={deleteMutation.isPending}
            style={{
              padding: "12px 16px",
              borderRadius: "10px",
              border: "none",
              background: "#dc2626",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>

        {updateMutation.isError && (
          <p style={{ color: "#dc2626", margin: 0 }}>Failed to update note.</p>
        )}

        {deleteMutation.isError && (
          <p style={{ color: "#dc2626", margin: 0 }}>Failed to delete note.</p>
        )}
      </form>
    </main>
  );
}
