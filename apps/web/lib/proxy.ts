import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:3000";

export async function proxyRequest(req: NextRequest, path: string) {
  const url = new URL(req.url);
  const backendUrl = new URL(path, BACKEND_URL);

  // Copy query parameters
  url.searchParams.forEach((value, key) => {
    backendUrl.searchParams.set(key, value);
  });

  // Prepare headers
  const headers: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    // Skip some headers that shouldn't be forwarded
    if (
      !["host", "connection", "accept-encoding"].includes(key.toLowerCase())
    ) {
      headers[key] = value;
    }
  });

  try {
    const response = await fetch(backendUrl.toString(), {
      method: req.method,
      headers,
      body:
        req.method !== "GET" && req.method !== "HEAD"
          ? await req.text()
          : undefined,
    });

    // Copy response headers
    const responseHeaders: Record<string, string> = {};
    response.headers.forEach((value, key) => {
      // Skip some headers that shouldn't be forwarded
      if (!["connection", "transfer-encoding"].includes(key.toLowerCase())) {
        responseHeaders[key] = value;
      }
    });

    const responseData = await response.text();

    return new NextResponse(responseData, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Proxy error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function authProxy(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader) {
    return null;
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return null;
  }
  try {
    const response = await fetch(`${BACKEND_URL}/user/verify`, {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      const data = await response.json();
      return data.userId;
    }
    return null;
  } catch (e) {
    console.log("Error verifying token: ", e);
    return null;
  }
}
