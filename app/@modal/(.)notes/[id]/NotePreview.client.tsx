"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { fetchNoteById } from "@/lib/api/clientApi";
import Modal from "@/components/Modal/Modal";

interface NotePreviewClientProps {
  id: string;
}

export default function NotePreviewClient({ id }: NotePreviewClientProps) {
  const router = useRouter();

  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  const handleClose = () => {
    router.back();
  };

  if (isLoading) {
    return (
      <Modal onClose={handleClose}>
        <p>Loading...</p>
      </Modal>
    );
  }

  if (isError || !note) {
    return (
      <Modal onClose={handleClose}>
        <p>Failed to load note.</p>
      </Modal>
    );
  }

  return (
    <Modal onClose={handleClose}>
      <div
        style={{
          display: "grid",
          gap: "16px",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "28px",
            lineHeight: 1.2,
          }}
        >
          {note.title}
        </h2>

        <p
          style={{
            margin: 0,
            color: "#4b5563",
            lineHeight: 1.6,
            whiteSpace: "pre-wrap",
          }}
        >
          {note.content}
        </p>

        <p
          style={{
            margin: 0,
            color: "#6b7280",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Tag: {note.tag}
        </p>
      </div>
    </Modal>
  );
}
