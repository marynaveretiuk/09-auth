import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { api } from "../api";
import { isAxiosError } from "axios";

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();

  const page = request.nextUrl.searchParams.get("page") ?? "1";
  const perPage = request.nextUrl.searchParams.get("perPage") ?? "12";
  const search = request.nextUrl.searchParams.get("search");
  const tag = request.nextUrl.searchParams.get("tag");

  const params: Record<string, string> = {
    page,
    perPage,
  };

  if (search && search.trim()) {
    params.search = search.trim();
  }

  if (tag && tag.trim()) {
    params.tag = tag.trim();
  }

  try {
    const { data } = await api.get("/notes", {
      params,
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    if (isAxiosError(error)) {
      console.log("GET /api/notes error:", error.response?.data);

      return NextResponse.json(
        {
          message: error.response?.data?.message ?? "Failed to fetch notes",
        },
        { status: error.response?.status ?? 500 },
      );
    }

    console.log("GET /api/notes unknown error:", error);

    return NextResponse.json(
      { message: "Failed to fetch notes" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();

  try {
    const body = (await request.json()) as {
      title: string;
      content: string;
      tag: string;
    };

    const { data } = await api.post("/notes", body, {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    if (isAxiosError(error)) {
      console.log("POST /api/notes error:", error.response?.data);

      return NextResponse.json(
        {
          message: error.response?.data?.message ?? "Failed to create note",
        },
        { status: error.response?.status ?? 500 },
      );
    }

    console.log("POST /api/notes unknown error:", error);

    return NextResponse.json(
      { message: "Failed to create note" },
      { status: 500 },
    );
  }
}
