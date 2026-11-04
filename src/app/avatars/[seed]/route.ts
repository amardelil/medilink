import { createAvatar } from "@dicebear/core";
import { notionists } from "@dicebear/collection";

type RouteContext = { params: Promise<{ seed: string }> };
const SEED_PATTERN = /^[a-z0-9-]{1,80}$/;

export async function GET(_request: Request, { params }: RouteContext) {
  const { seed } = await params;
  if (!SEED_PATTERN.test(seed)) return new Response("Not found", { status: 404 });

  const svg = createAvatar(notionists, {
    seed,
    backgroundColor: ["ccfbf1", "e2e8f0", "f0fdfa"],
  }).toString();

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}