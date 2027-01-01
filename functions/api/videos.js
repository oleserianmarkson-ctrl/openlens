// v6
export async function onRequestGet(context) {
  const key = context.env["`YOUTUBE_API_KEY`"];
  const q = new URL(context.request.url).searchParams.get("q") || "";

  const curated = [
    "emotional disability success story Africa",
    "emotional disability success story",
    "inspirational life success story Kenya Africa",
    "overcoming disability inspirational life story",
    "emotional true life story motivation success"
  ];

  const queries = (!q || q === "disability accessibility real stories")
    ? curated
    : [q];

  const results = await Promise.all(queries.map(async query => {
    const url = "https://www.googleapis.com/youtube/v3/search?" + new URLSearchParams({
      part: "snippet",
      type: "video",
      q: query,
      maxResults: queries.length > 1 ? "8" : "20",
      order: "viewCount",
      videoEmbeddable: "true",
      videoDefinition: "high",
      safeSearch: "moderate",
      relevanceLanguage: "en",
      key
    });
    const data = await (await fetch(url)).json();
    return data.items || [];
  }));

  const seen = new Set();
  const items = [];

  for (let i = 0; i < 20; i++) {
    for (const list of results) {
      const v = list[i];
      if (!v || seen.has(v.id.videoId)) continue;
      seen.add(v.id.videoId);
      items.push(v);
    }
  }

  return Response.json({ items });
}
