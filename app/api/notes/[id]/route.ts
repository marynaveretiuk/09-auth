import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { api } from "../../api";
import { isAxiosError } from "axios";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const cookieStore = await cookies();
  const { id } = await context.params;

  try {
    const { data } = await api.get(`/notes/${id}`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        { message: error.response?.data?.message ?? "Failed to fetch note" },
        { status: error.response?.status ?? 500 },
      );
    }

    return NextResponse.json(
      { message: "Failed to fetch note" },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const cookieStore = await cookies();
  const { id } = await context.params;

  try {
    const { data } = await api.delete(`/notes/${id}`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        { message: error.response?.data?.message ?? "Failed to delete note" },
        { status: error.response?.status ?? 500 },
      );
    }

    return NextResponse.json(
      { message: "Failed to delete note" },
      { status: 500 },
    );
  }
}
export async function PATCH(request: NextRequest, context: RouteContext) {
  const cookieStore = await cookies();
  const { id } = await context.params;

  try {
    const body = (await request.json()) as {
      title: string;
      content: string;
      tag: string;
    };

    const { data } = await api.patch(`/notes/${id}`, body, {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    return NextResponse.json(data);
  } catch (error) {
    if (isAxiosError(error)) {
      return NextResponse.json(
        { message: error.response?.data?.message ?? "Failed to update note" },
        { status: error.response?.status ?? 500 },
      );
    }

    return NextResponse.json(
      { message: "Failed to update note" },
      { status: 500 },
    );
  }
}
