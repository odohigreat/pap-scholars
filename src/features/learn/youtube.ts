export function youtubeId(source: string) {
  if (!URL.canParse(source)) return null;
  const url = new URL(source);
  if (!["https:", "http:"].includes(url.protocol)) return null;

  const host = url.hostname.replace(/^www\./, "");
  const [, route, video] = url.pathname.split("/");
  let id: string | null = null;
  if (host === "youtu.be") id = route;
  if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
    if (route === "watch") id = url.searchParams.get("v");
    if (["embed", "shorts", "live"].includes(route)) id = video;
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}
