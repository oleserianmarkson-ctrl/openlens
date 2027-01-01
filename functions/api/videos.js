// v8 mixed 70/30
export async function onRequestGet(context) {
  const key = context.env["`YOUTUBE_API_KEY`"];
  const q = new URL(context.request.url).searchParams.get("q") || "";
  const isCurated = !q || q === "disability accessibility real stories";

  const localQueries = [
    "Kenya disability success story",
    "Kenyan wheelchair inspirational story",
    "Africa disability emotional success story",
    "Kenya emotional life story overcoming"
  ];
  const globalQueries = [
    "emotional disability success story",
    "overcoming disability inspirational life story"
  ];

  async function search(query, max) {
    const url = "https://www.googleapis.com/youtube/v3/search?" + new URLSearchParams({
      part: "snippet", type: "video", q: query,
      maxResults: String(max), order: "relevance",
      regionCode: "KE", videoEmbeddable: "true",
      videoDefinition: "high", safeSearch: "moderate",
      relevanceLanguage: "en", key
    });
    const data = await (await fetch(url)).json();
    return data.items || [];
  }

  if (!isCurated) {
    return Response.json({ items: await search(q, 20) });
  }

  const [localLists, globalLists] = await Promise.all([
    Promise.all(localQueries.map(x => search(x, 8))),
    Promise.all(globalQueries.map(x => search(x, 8)))
  ]);

  function flatten(lists) {
    const out = [], seen = new Set();
    for (let i = 0; i < 8; i++) for (const list of lists) {
      const v = list[i];
      if (v && !seen.has(v.id.videoId)) { seen.add(v.id.videoId); out.push(v); }
    }
    return out;
  }

  const local = flatten(localLists);
  const global = flatten(globalLists);
  const items = [], seen = new Set();
  let li = 0, gi = 0;

  while (li < local.length || gi < global.length) {
    for (let k = 0; k < 2 && li < local.length; k++) {
      const v = local[li++];
      if (!seen.has(v.id.videoId)) { seen.add(v.id.videoId); items.push(v); }
    }
    if (gi < global.length) {
      const v = global[gi++];
      if (!seen.has(v.id.videoId)) { seen.add(v.id.videoId); items.push(v); }
    }
  }

  return Response.json({ items });
}
