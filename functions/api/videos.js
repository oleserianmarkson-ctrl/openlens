// v3 debug
export async function onRequestGet(context) {
  const key = context.env.YOUTUBE_API_KEY;
  const url = "https://www.googleapis.com/youtube/v3/search?" + new URLSearchParams({
    part: "snippet", type: "video",
    q: "emotional disability success story",
    maxResults: "3", key
  });
  const data = await (await fetch(url)).json();
  return Response.json({
    hasKey: !!key,
    keyLength: key ? key.length : 0,
    error: data.error || null,
    count: data.items ? data.items.length : 0
  });
}
