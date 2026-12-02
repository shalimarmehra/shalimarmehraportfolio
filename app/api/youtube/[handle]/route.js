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
      "Vlogs, life stories, workspace tours, and personal perspectives. A genuine look at the person behind the code.",
    customUrl: "@shalimarmehra",
    publishedAt: "2021-01-01T00:00:00Z",
    thumbnailUrl: "",
    subscriberCount: "3200",
    viewCount: "25000",
    videoCount: "15",
    isFallback: true,
  },
};

export async function GET(request, { params }) {
  const { handle } = await params;

  let apiKey, channelId;

  if (handle === "devdossier") {
    apiKey = process.env.DEVDOSSIER_YOUTUBE_API_KEY;
    channelId = process.env.DEVDOSSIER_CHANNEL_ID;
  } else if (handle === "shalimarmehra") {
    apiKey = process.env.SHALIMARMEHRA_YOUTUBE_API_KEY;
    channelId = process.env.SHALIMARMEHRA_CHANNEL_ID;
  } else {
    return NextResponse.json({ error: "Channel not found" }, { status: 404 });
  }

  const fallback = FALLBACK_CHANNELS[handle];

  if (!apiKey || !channelId) {
    return NextResponse.json(fallback, { status: 200 });
  }

  try {
    const response = await fetch(
      `https://youtube.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelId}&key=${apiKey}`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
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
