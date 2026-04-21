import { fetchNotes } from "@/lib/api/serverApi";
import NotesClient from "../../Notes.client";
import type { NoteTag } from "@/types/note";

interface FilteredNotesPageProps {
  params: Promise<{
    slug?: string[];
  }>;
  searchParams?: Promise<{
    page?: string;
    search?: string;
  }>;
}

export default async function FilteredNotesPage({
  params,
  searchParams,
}: FilteredNotesPageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = (await searchParams) ?? {};

  const currentPage = Number(resolvedSearchParams.page) || 1;
  const search = resolvedSearchParams.search ?? "";

  const rawTag = resolvedParams.slug?.[0] ?? "All";

  const formattedTag =
    rawTag === "All"
      ? "All"
      : ((rawTag.charAt(0).toUpperCase() +
          rawTag.slice(1).toLowerCase()) as NoteTag);

  const initialData = await fetchNotes({
    page: currentPage,
    search,
    tag: formattedTag,
  });

  return (
    <NotesClient
      initialData={initialData}
      initialPage={currentPage}
      initialSearch={search}
    />
  );
}
