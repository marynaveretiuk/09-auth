import { redirect } from "next/navigation";
import { fetchNoteById } from "@/lib/api/serverApi";
import NotePreviewClient from "./NotePreview.client";

interface NoteModalPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function NoteModalPage({ params }: NoteModalPageProps) {
  const { id } = await params;

  try {
    const note = await fetchNoteById(id);
    return <NotePreviewClient note={note} />;
  } catch {
    redirect("/notes");
  }
}
