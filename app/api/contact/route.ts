import { handleBasvuru, methodNotAllowed } from "@/lib/basvuru-kaydet";

export const runtime = "edge";

export async function GET(): Promise<Response> {
  return methodNotAllowed();
}

export async function POST(request: Request): Promise<Response> {
  return handleBasvuru(request);
}
