import { buildLlmsFullTxt } from "@/app/_lib/llms";

// Generated from data/servicesMaster.ts, data/areas.ts and config/site.ts at build time.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
