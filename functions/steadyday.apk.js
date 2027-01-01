async function getApkResponse() {
  const releaseApi = "https://api.github.com/repos/Readoneab25/daily-life-app/releases/tags/latest-apk";
  const headers = {
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "Steadyday-Landing-Download"
  };

  const releaseResponse = await fetch(releaseApi, {
    headers,
    redirect: "follow",
    cache: "no-store"
  });

  if (!releaseResponse.ok) {
    throw new Error("Could not read the latest Steadyday release.");
  }

  const release = await releaseResponse.json();
  const apk = Array.isArray(release.assets)
    ? release.assets.find(asset => asset.name === "steadyday.apk" && asset.state === "uploaded")
    : null;

  if (!apk || !apk.url) {
    throw new Error("The latest release does not contain steadyday.apk.");
  }

  const downloadResponse = await fetch(apk.url, {
    headers: {
      "Accept": "application/octet-stream",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "Steadyday-Landing-Download"
    },
    redirect: "follow",
    cache: "no-store"
  });

  if (!downloadResponse.ok || !downloadResponse.body) {
    throw new Error("GitHub did not return the APK file.");
  }

  return downloadResponse;
}

export async function onRequest() {
  try {
    const upstream = await getApkResponse();
    const responseHeaders = new Headers(upstream.headers);
    responseHeaders.set("Content-Type", "application/vnd.android.package-archive");
    responseHeaders.set("Content-Disposition", 'attachment; filename="Steadyday.apk"');
    responseHeaders.set("X-Content-Type-Options", "nosniff");
    responseHeaders.set("Cache-Control", "no-store");

    return new Response(upstream.body, {
      status: 200,
      headers: responseHeaders
    });
  } catch {
    return new Response("The Steadyday APK could not be retrieved right now. Please try again shortly.", {
      status: 502,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  }
}
