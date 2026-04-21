"use client";

interface NotePreviewClientProps {
  note: {
    id: string;
    title: string;
    content: string;
    tag: string;
  };
}

export default function NotePreviewClient({ note }: NotePreviewClientProps) {
  const handleClose = () => {
    window.location.href = "/notes";
  };

  const handleEdit = () => {
    window.location.href = `/notes/action/${note.id}`;
  };

  return (
    <div
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
      }}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: "18px",
          padding: "24px",
          width: "100%",
          maxWidth: "640px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            gap: "16px",
            marginBottom: "16px",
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

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "24px",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        <p
          style={{
            marginTop: 0,
            marginBottom: "16px",
            color: "#4b5563",
            lineHeight: 1.6,
            whiteSpace: "pre-wrap",
          }}
        >
          {note.content}
        </p>

        <p
          style={{
            marginTop: 0,
            marginBottom: "24px",
            color: "#6b7280",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Tag: {note.tag}
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={handleClose}
            style={{
              padding: "10px 16px",
              borderRadius: "10px",
              border: "1px solid #d1d5db",
              background: "#fff",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleEdit}
            style={{
              padding: "10px 16px",
              borderRadius: "10px",
              border: "none",
              background: "#2563eb",
              color: "#fff",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
