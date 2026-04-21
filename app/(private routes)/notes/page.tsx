import { fetchNotes } from "@/lib/api/serverApi";
import NotesClient from "./Notes.client";

interface NotesPageProps {
  searchParams?: Promise<{
    page?: string;
    search?: string;
  }>;
}

export default async function NotesPage({ searchParams }: NotesPageProps) {
  const params = (await searchParams) ?? {};

  const currentPage = Number(params.page) || 1;
  const search = params.search ?? "";

  const initialData = await fetchNotes({
    page: currentPage,
    search,
  });

  return (
    <NotesClient
      initialData={initialData}
      initialPage={currentPage}
      initialSearch={search}
    />
  );
}
