import { notFound } from "next/navigation";
import { fetchNoteById } from "@/lib/api/serverApi";
import NoteDetailsClient from "./NoteDetails.client";

interface NoteDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function NoteDetailsPage({
  params,
}: NoteDetailsPageProps) {
  const { id } = await params;

  try {
    const note = await fetchNoteById(id);
    return <NoteDetailsClient note={note} />;
  } catch {
    notFound();
  }
}
