import { resume } from "@/content/resume";

export const dynamic = "force-static";

export function GET() {
  return Response.json(resume, { headers: { "Access-Control-Allow-Origin": "*" } });
}
