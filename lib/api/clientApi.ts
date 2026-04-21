import { api } from "./api";
import type { Note, NotesResponse, NoteTag } from "@/types/note";
import type { User } from "@/types/user";

interface AuthCredentials {
  email: string;
  password: string;
}

interface SessionResponse {
  success: boolean;
}

interface FetchNotesParams {
  page?: number;
  search?: string;
  tag?: NoteTag | "All";
}

interface CreateNotePayload {
  title: string;
  content: string;
  tag: NoteTag;
}

interface UpdateUserPayload {
  username: string;
}

export async function register(credentials: AuthCredentials): Promise<User> {
  const { data } = await api.post<User>("/auth/register", credentials);
  return data;
}

export async function login(credentials: AuthCredentials): Promise<User> {
  const { data } = await api.post<User>("/auth/login", credentials);
  return data;
}

export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}

export async function checkSession(): Promise<boolean> {
  const { data } = await api.get<SessionResponse>("/auth/session");
  return data.success;
}

export async function getMe(): Promise<User> {
  const { data } = await api.get<User>("/users/me");
  return data;
}

export async function updateMe(payload: UpdateUserPayload): Promise<User> {
  const { data } = await api.patch<User>("/users/me", payload);
  return data;
}

export async function fetchNotes({
  page = 1,
  search = "",
  tag,
}: FetchNotesParams): Promise<NotesResponse> {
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

  const { data } = await api.get<NotesResponse>("/notes", { params });
  return data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
}

export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const { data } = await api.post<Note>("/notes", payload);
  return data;
}

export async function deleteNote(id: string): Promise<Note> {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
}
interface UpdateNotePayload {
  title: string;
  content: string;
  tag: NoteTag;
}

export async function updateNote(
  id: string,
  payload: UpdateNotePayload,
): Promise<Note> {
  const { data } = await api.patch<Note>(`/notes/${id}`, payload);
  return data;
}
