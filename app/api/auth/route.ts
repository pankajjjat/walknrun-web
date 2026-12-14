import { NextResponse } from "next/server";

// Step 1 of the Decap CMS GitHub login: send the popup to GitHub.
export function GET(request: Request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return NextResponse.json(
      { error: "GITHUB_OAUTH_CLIENT_ID is not set. See the CMS section of the README." },
      { status: 500 },
    );
  }
  const origin = new URL(request.url).origin;
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("scope", "repo,user");
  url.searchParams.set("redirect_uri", `${origin}/api/callback`);
  return NextResponse.redirect(url);
}
