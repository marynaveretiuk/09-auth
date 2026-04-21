import { cookies } from "next/headers";
import { AxiosResponse } from "axios";

import { api } from "./api";
import type { Note, NotesResponse, NoteTag } from "@/types/note";
import type { User } from "@/types/user";

interface SessionResponse {
  success: boolean;
}

interface FetchNotesParams {
  page?: number;
  search?: string;
  tag?: NoteTag | "All";
}

async function getCookieHeader(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore.toString();
}

export async function checkSessionServer(): Promise<
  AxiosResponse<SessionResponse>
> {
  const cookieHeader = await getCookieHeader();

  return api.get<SessionResponse>("/auth/session", {
    headers: {
      Cookie: cookieHeader,
    },
  });
}

export async function getMe(): Promise<User> {
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<User>("/users/me", {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}

export async function fetchNotes({
  page = 1,
  search = "",
  tag,
}: FetchNotesParams): Promise<NotesResponse> {
  const cookieHeader = await getCookieHeader();

  const params: Record<string, string | number> = {
    page,
    perPage: 12,
  };

  if (search.trim()) {
    params.search = search.trim();
  }

  if (tag && tag !== "All") {
    params.tag = tag;
  }

  const { data } = await api.get<NotesResponse>("/notes", {
    params,
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const cookieHeader = await getCookieHeader();

  const { data } = await api.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: cookieHeader,
    },
  });

  return data;
}
