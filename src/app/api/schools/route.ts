import schools from "@/data/schools.json";

const list = schools as string[];

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
};

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

// Search MLH's verified schools list so the client never downloads all 19k names.
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim().toLowerCase() ?? "";
  if (q.length < 2) {
    return Response.json([], {
      headers: {
        "cache-control": "public, max-age=86400",
        ...corsHeaders,
      },
    });
  }

  const starts: string[] = [];
  const contains: string[] = [];
  for (const name of list) {
    const lower = name.toLowerCase();
    if (lower.startsWith(q)) starts.push(name);
    else if (lower.includes(q)) contains.push(name);
    if (starts.length >= 12) break;
  }
  return Response.json([...starts, ...contains].slice(0, 12), {
    headers: {
      "cache-control": "public, max-age=86400",
      ...corsHeaders,
    },
  });
}
