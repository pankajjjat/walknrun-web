// Step 2 of the Decap CMS GitHub login: exchange the code for a token and
// hand it back to the CMS popup.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  if (!code) {
    return new Response("Missing GitHub authorisation code.", { status: 400 });
  }

  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: process.env.GITHUB_OAUTH_CLIENT_ID,
      client_secret: process.env.GITHUB_OAUTH_CLIENT_SECRET,
      code,
    }),
  });
  const data = (await response.json()) as {
    access_token?: string;
    error?: string;
    error_description?: string;
  };

  const message = data.access_token
    ? `authorization:github:success:${JSON.stringify({ token: data.access_token, provider: "github" })}`
    : `authorization:github:error:${JSON.stringify({
        message: data.error_description ?? data.error ?? "OAuth exchange failed",
      })}`;
  const literal = JSON.stringify(message).replace(/</g, "\\u003c");

  const html = `<!doctype html><html><body><script>
(function () {
  function receiveMessage(e) {
    window.opener.postMessage(${literal}, e.origin);
    window.removeEventListener("message", receiveMessage, false);
  }
  window.addEventListener("message", receiveMessage, false);
  window.opener.postMessage("authorizing:github", "*");
})();
</script></body></html>`;

  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
