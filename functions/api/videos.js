// v5 full
export async function onRequestGet(context) {
  const key = context.env["`YOUTUBE_API_KEY`"];
  const queries = [
    "emotional disability success story Africa",
    "emotional disability success story",
    "inspirational life success story Kenya Africa",
    "overcoming disability inspirational life story",
    "emotional true life story motivation success"
  ];

  const results = await Promise.all(queries.map(async q => {
    const url = "https://www.googleapis.com/youtube/v3/search?" + new URLSearchParams({
      part: "snippet",
      type: "video",
      q,
      maxResults: "8",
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
  const videos = [];

  for (let i = 0; i < 8; i++) {
    for (const list of results) {
      const v = list[i];
      if (!v || seen.has(v.id.videoId)) continue;
      seen.add(v.id.videoId);
      videos.push({
        id: v.id.videoId,
        title: v.snippet.title,
        channel: v.snippet.channelTitle,
        thumbnail: v.snippet.thumbnails.high?.url || v.snippet.thumbnails.medium.url
      });
    }
  }

  return Response.json({ videos });
}
