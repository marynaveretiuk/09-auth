"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/clientApi";
import type { NotesResponse } from "@/types/note";

interface NotesClientProps {
  initialData: NotesResponse;
  initialPage: number;
  initialSearch: string;
}

export default function NotesClient({
  initialData,
  initialPage,
  initialSearch,
}: NotesClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [inputValue, setInputValue] = useState(initialSearch);

  const currentPage = Number(searchParams.get("page")) || initialPage || 1;
  const currentSearch = searchParams.get("search") ?? initialSearch ?? "";

  const { data, isLoading, isError } = useQuery({
    queryKey: ["notes", currentPage, currentSearch],
    queryFn: () =>
      fetchNotes({
        page: currentPage,
        search: currentSearch,
      }),
    initialData,
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams();
    params.set("page", "1");

    if (inputValue.trim()) {
      params.set("search", inputValue.trim());
    }

    router.push(`/notes?${params.toString()}`);
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams();
    params.set("page", String(page));

    if (currentSearch.trim()) {
      params.set("search", currentSearch.trim());
    }

    router.push(`/notes?${params.toString()}`);
  };

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "32px 24px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <h1 style={{ margin: 0 }}>Notes</h1>

        <Link
          href="/notes/action/create"
          style={{
            textDecoration: "none",
            padding: "10px 16px",
            borderRadius: "10px",
            background: "#2563eb",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          Create note
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "24px",
        }}
      >
        <input
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Search notes"
          style={{
            flex: 1,
            padding: "12px 14px",
            border: "1px solid #d1d5db",
            borderRadius: "10px",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            background: "#fff",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Search
        </button>
      </form>

      {isLoading && <p>Loading...</p>}
      {isError && <p>Failed to load notes.</p>}
      {!isLoading && !isError && data.notes.length === 0 && (
        <p>No notes found.</p>
      )}

      {!isLoading && !isError && data.notes.length > 0 && (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "grid",
            gap: "16px",
          }}
        >
          {data.notes.map((note) => (
            <li
              key={note.id}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "14px",
                padding: "18px",
                background: "#fff",
              }}
            >
              <Link
                href={`/notes/${note.id}`}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "block",
                }}
              >
                <h2
                  style={{
                    marginTop: 0,
                    marginBottom: "10px",
                    fontSize: "20px",
                  }}
                >
                  {note.title}
                </h2>

                <p
                  style={{
                    marginTop: 0,
                    marginBottom: "12px",
                    color: "#4b5563",
                  }}
                >
                  {note.content}
                </p>

                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    color: "#6b7280",
                  }}
                >
                  Tag: {note.tag}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {!isLoading && !isError && data.totalPages > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginTop: "24px",
          }}
        >
          <button
            type="button"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage <= 1}
          >
            Prev
          </button>

          <span>
            {currentPage} / {data.totalPages}
          </span>

          <button
            type="button"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= data.totalPages}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}
