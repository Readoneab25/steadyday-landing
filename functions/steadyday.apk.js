export async function onRequest() {
  const apkUrl = "https://github.com/Readoneab25/daily-life-app/releases/download/latest-apk/steadyday.apk";

  try {
    const upstream = await fetch(apkUrl, { redirect: "follow" });

    if (!upstream.ok || !upstream.body) {
      return new Response("The Steadyday APK is temporarily unavailable. Please try again later.", {
        status: upstream.status || 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    const headers = new Headers(upstream.headers);
    headers.set("Content-Type", "application/vnd.android.package-archive");
    headers.set("Content-Disposition", 'attachment; filename="Steadyday.apk"');
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Cache-Control", "public, max-age=600");

    return new Response(upstream.body, { status: 200, headers });
  } catch {
    return new Response("Could not retrieve the Steadyday APK. Please try again later.", {
      status: 502,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
}
