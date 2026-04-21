"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { fetchNotes } from "@/lib/api/clientApi";
import type { NoteTag, NotesResponse } from "@/types/note";

import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import NoteList from "@/components/NoteList/NoteList";

interface NotesClientProps {
  initialData: NotesResponse;
  initialPage: number;
  initialSearch: string;
}

function normalizeTag(rawTag: string): NoteTag | "All" {
  if (rawTag.toLowerCase() === "all") {
    return "All";
  }

  return (rawTag.charAt(0).toUpperCase() +
    rawTag.slice(1).toLowerCase()) as NoteTag;
}

export default function NotesClient({
  initialData,
  initialPage,
  initialSearch,
}: NotesClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams<{ slug: string[] }>();

  const rawTag = params.slug?.[0] ?? "all";
  const currentTag = normalizeTag(rawTag);

  const [page, setPage] = useState(initialPage);
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  useEffect(() => {
    const currentPage = Number(searchParams.get("page")) || 1;
    const currentSearch = searchParams.get("search") ?? "";

    setPage(currentPage);
    setSearchQuery(currentSearch);
  }, [searchParams]);

  const debouncedSearch = useDebouncedCallback((value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value.trim()) {
      params.set("search", value.trim());
    } else {
      params.delete("search");
    }

    params.set("page", "1");

    router.push(`/notes/filter/${rawTag}?${params.toString()}`);
  }, 500);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["notes", currentTag, page, searchQuery],
    queryFn: () =>
      fetchNotes({
        page,
        search: searchQuery,
        tag: currentTag,
      }),
    placeholderData: keepPreviousData,
    initialData,
  });

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    debouncedSearch(value);
  };

  const handlePageChange = (selectedPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(selectedPage));

    router.push(`/notes/filter/${rawTag}?${params.toString()}`);
  };

  return (
    <main style={{ padding: "24px" }}>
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
        <SearchBox value={searchQuery} onChange={handleSearchChange} />

        <Link
          href="/notes/action/create"
          style={{
            textDecoration: "none",
            padding: "10px 16px",
            borderRadius: "10px",
            backgroundColor: "#2563eb",
            color: "#fff",
            fontWeight: 600,
          }}
        >
          Create note +
        </Link>
      </div>

      {isLoading && <p>Loading...</p>}
      {isError && <p>Failed to load notes.</p>}

      {data && data.notes.length > 0 && <NoteList notes={data.notes} />}

      {data && data.notes.length === 0 && !isLoading && <p>No notes found.</p>}

      {data && data.totalPages > 1 && (
        <Pagination
          pageCount={data.totalPages}
          currentPage={page}
          onPageChange={handlePageChange}
        />
      )}
    </main>
  );
}
