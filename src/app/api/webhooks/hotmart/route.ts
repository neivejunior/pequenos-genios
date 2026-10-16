import { handleHotmartWebhook } from "@/server/hotmart";

const MAX_BODY_BYTES = 64 * 1024;

export async function POST(request: Request) {
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return Response.json({ ok: false }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const result = await handleHotmartWebhook(request.headers.get("x-hotmart-hottok"), body);
  return Response.json({ ok: result.httpStatus === 200, outcome: result.outcome }, { status: result.httpStatus });
}
