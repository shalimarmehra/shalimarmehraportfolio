import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const FALLBACK_CHANNELS = {
  devdossier: {
    id: "devdossier",
    title: "Dev Dossier",
    description:
      "High-fidelity engineering tutorials on React, Next.js, Node.js, and scalable web architectures — built for working developers.",
    customUrl: "@devdossier",
    publishedAt: "2023-01-01T00:00:00Z",
    thumbnailUrl: "",
    subscriberCount: "15400",
    viewCount: "120000",
    videoCount: "40",
    isFallback: true,
  },
  shalimarmehra: {
    id: "shalimarmehra",
    title: "Shalimar Mehra",
    description:
      "Starting from scratch — travel reels, visual stories, and behind-the-lens edits uploading soon.",
    customUrl: "@shalimarmehra",
    publishedAt: "2025-01-01T00:00:00Z",
    thumbnailUrl: "",
    subscriberCount: "0",
    viewCount: "0",
    videoCount: "0",
    isFallback: true,
  },
};

export async function GET(request, { params }) {
  const { handle } = await params;
  const forceRefresh =
    request?.nextUrl?.searchParams?.get("refresh") === "1";

  let apiKey, channelId;

  if (handle === "devdossier") {
    apiKey =
      process.env.DEVDOSSIER_YOUTUBE_API_KEY || process.env.YOUTUBE_API_KEY;
    channelId = process.env.DEVDOSSIER_CHANNEL_ID;
  } else if (handle === "shalimarmehra") {
    apiKey =
      process.env.SHALIMARMEHRA_YOUTUBE_API_KEY || process.env.YOUTUBE_API_KEY;
    channelId = process.env.SHALIMARMEHRA_CHANNEL_ID;
  } else {
    return NextResponse.json({ error: "Channel not found" }, { status: 404 });
  }

  const fallback = FALLBACK_CHANNELS[handle];

  if (!apiKey) {
    return NextResponse.json(fallback, { status: 200 });
  }

  try {
    const queryParam = channelId
      ? `id=${encodeURIComponent(channelId)}`
      : `forHandle=${encodeURIComponent(handle)}`;
    const fetchOptions = forceRefresh
      ? { cache: "no-store", signal: AbortSignal.timeout(5000) }
      : { next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) };

    const response = await fetch(
      `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,statistics&${queryParam}&key=${apiKey}`,
      fetchOptions,
    );

    if (!response.ok) {
      console.error("Failed to fetch YouTube stats:", response.statusText);
      return NextResponse.json(fallback, { status: 200 });
    }

    const data = await response.json();

    if (data.items && data.items.length > 0) {
      const channel = data.items[0];
      const thumbnails = channel.snippet?.thumbnails || {};
      return NextResponse.json({
        id: channel.id,
        title: channel.snippet?.title || fallback.title,
        description: channel.snippet?.description || fallback.description,
        customUrl: channel.snippet?.customUrl || fallback.customUrl,
        publishedAt: channel.snippet?.publishedAt || fallback.publishedAt,
        thumbnailUrl:
          thumbnails.high?.url ||
          thumbnails.medium?.url ||
          thumbnails.default?.url ||
          "",
        subscriberCount:
          channel.statistics?.subscriberCount || fallback.subscriberCount,
        viewCount: channel.statistics?.viewCount || fallback.viewCount,
        videoCount: channel.statistics?.videoCount || fallback.videoCount,
        isFallback: false,
      });
    }

    return NextResponse.json(fallback, { status: 200 });
  } catch (error) {
    console.error("Error fetching YouTube stats:", error);
    return NextResponse.json(fallback, { status: 200 });
  }
}
