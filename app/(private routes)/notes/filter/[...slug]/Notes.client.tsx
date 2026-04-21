"use client";

import BaseNotesClient from "../../Notes.client";
import type { NotesResponse } from "@/types/note";

interface NotesClientProps {
  initialData: NotesResponse;
  initialPage: number;
  initialSearch: string;
}

export default function NotesClient(props: NotesClientProps) {
  return <BaseNotesClient {...props} />;
}
