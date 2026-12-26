import { NextResponse } from "next/server";
import { runLiveSelfTests } from "@/lib/queries";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const result = await runLiveSelfTests(origin);
  return NextResponse.json(result);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = url.origin;
  const result = await runLiveSelfTests(origin);
  return NextResponse.json(result);
}
