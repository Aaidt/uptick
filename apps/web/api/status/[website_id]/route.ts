import { NextRequest } from "next/server";
import { proxyRequest } from "../../../lib/proxy";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ website_id: string }> },
) {
  const { website_id } = await params;
  return proxyRequest(req, `/status/${website_id}`);
}
