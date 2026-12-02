import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const decodeEntities = (str) => {
  if (!str) return "";
  return str
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'");
};

const stripCdata = (str) => {
  if (!str) return "";
  return str.trim().replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/i, "$1").trim();
};

const FALLBACK_PINS = {
  devdossier: [
    {
      id: "fallback-1",
      title: "Minimalist Developer Desk Setup & Dual Monitor Workstation",
      description: "Clean minimalist developer workstation aesthetic with warm lighting and mechanical keyboard.",
      link: "https://www.pinterest.com/devdossier/",
      image: "",
      pubDate: "",
    },
    {
      id: "fallback-2",
      title: "Editorial SaaS UI/UX Layout & Typography System",
      description: "High-contrast serif headings paired with clean grid layouts for modern web apps.",
      link: "https://www.pinterest.com/devdossier/",
      image: "",
      pubDate: "",
    },
    {
      id: "fallback-3",
      title: "AI Workflow Automation & Agentic Dashboard Design",
      description: "Dark-mode SaaS interface concept for API pipelines and AI telemetry.",
      link: "https://www.pinterest.com/devdossier/",
      image: "",
      pubDate: "",
    },
    {
      id: "fallback-4",
      title: "Figma Component Design Tokens & Responsive Grid",
      description: "Scalable UI design system architecture for Next.js and Tailwind CSS.",
      link: "https://www.pinterest.com/devdossier/",
      image: "",
      pubDate: "",
    },
    {
      id: "fallback-5",
      title: "MacBook Pro Minimal Coding Workspace Setup",
      description: "Focused software engineering desk layout and productivity tools.",
      link: "https://www.pinterest.com/devdossier/",
      image: "",
      pubDate: "",
    },
    {
      id: "fallback-6",
      title: "Full-Stack Web Architecture & Modern Landing Page UI",
      description: "Conversion-focused landing page patterns with micro-interactions.",
      link: "https://www.pinterest.com/devdossier/",
      image: "",
      pubDate: "",
    },
  ],
};

function getFallbackResponse(handle) {
  const pins = FALLBACK_PINS[handle] || FALLBACK_PINS.devdossier;
  return NextResponse.json({
    title: `${handle.charAt(0).toUpperCase() + handle.slice(1)} on Pinterest`,
    description:
      "A curated collection of design ideas, UI patterns, typographic explorations, and creative references.",
    link: `https://www.pinterest.com/${handle}/`,
    pins,
    isFallback: true,
  });
}

export async function GET(request, { params }) {
  const { handle } = await params;

  if (!handle) {
    return NextResponse.json(
      { error: "Missing handle parameter" },
      { status: 400 },
    );
  }

  let accessToken = process.env.PINTEREST_ACCESS_TOKEN;
  if (handle === "devdossier") {
    accessToken = process.env.DEVDOSSIER_PINTEREST_SECRET_ID || accessToken;
  } else if (handle === "shalimarmehra") {
    accessToken = process.env.SHALIMARMEHRA_PINTEREST_SECRET_ID || accessToken;
  }

  if (accessToken) {
    try {
      const response = await fetch("https://api.pinterest.com/v5/pins", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      });

      if (!response.ok) {
        return await fetchFromRSS(handle);
      }

      const data = await response.json();

      if (!data.items || data.items.length === 0) {
        return await fetchFromRSS(handle);
      }

      const formattedPins = data.items.map((pin) => {
        const images = pin.media?.images || {};
        const imageUrl =
          images["600x"]?.url ||
          images["originals"]?.url ||
          images["400x300"]?.url ||
          images["150x150"]?.url ||
          "";

        return {
          id: pin.id,
          title: decodeEntities(
            pin.title || pin.description || "Pinterest Pin",
          ),
          description: decodeEntities(pin.description || ""),
          link: pin.link || `https://www.pinterest.com/pin/${pin.id}/`,
          image: imageUrl,
          pubDate: pin.created_at || "",
        };
      });

      return NextResponse.json({
        title: `${handle.charAt(0).toUpperCase() + handle.slice(1)} on Pinterest`,
        description: "Curated board fetched via Pinterest API",
        link: `https://www.pinterest.com/${handle}/`,
        pins: formattedPins,
        isFallback: false,
      });
    } catch (apiError) {
      console.error("Pinterest API exception, falling back to RSS:", apiError);
      return await fetchFromRSS(handle);
    }
  } else {
    return await fetchFromRSS(handle);
  }
}

async function fetchFromRSS(handle) {
  try {
    const response = await fetch(
      `https://www.pinterest.com/${handle}/feed.rss`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) {
      console.error(
        "Pinterest RSS error status:",
        response.status,
        response.statusText,
      );
      return getFallbackResponse(handle);
    }

    const xmlText = await response.text();

    const channelTitleMatch = xmlText.match(
      /<channel>[\s\S]*?<title>([\s\S]*?)<\/title>/,
    );
    const channelDescriptionMatch = xmlText.match(
      /<channel>[\s\S]*?<description>([\s\S]*?)<\/description>/,
    );
    const channelLinkMatch = xmlText.match(
      /<channel>[\s\S]*?<link>([\s\S]*?)<\/link>/,
    );

    const channelTitle = channelTitleMatch
      ? stripCdata(channelTitleMatch[1])
      : handle;
    const channelDescription = channelDescriptionMatch
      ? stripCdata(channelDescriptionMatch[1])
      : "";
    const channelLink = channelLinkMatch
      ? stripCdata(channelLinkMatch[1])
      : `https://www.pinterest.com/${handle}`;

    const formattedPins = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;

    while ((match = itemRegex.exec(xmlText)) !== null) {
      const itemContent = match[1];

      const titleMatch = itemContent.match(/<title>([\s\S]*?)<\/title>/);
      const linkMatch = itemContent.match(/<link>([\s\S]*?)<\/link>/);
      const descriptionMatch = itemContent.match(
        /<description>([\s\S]*?)<\/description>/,
      );
      const pubDateMatch = itemContent.match(/<pubDate>([\s\S]*?)<\/pubDate>/);

      const title = titleMatch ? stripCdata(titleMatch[1]) : "";
      const link = linkMatch ? stripCdata(linkMatch[1]) : "";
      const descriptionHtml = descriptionMatch
        ? stripCdata(descriptionMatch[1])
        : "";
      const pubDate = pubDateMatch ? stripCdata(pubDateMatch[1]) : "";

      const imgRegex = /src="([^"]+)"|src=&quot;([^&]+)&quot;/;
      const imgMatch = descriptionHtml.match(imgRegex);
      let imageUrl = "";
      if (imgMatch) {
        imageUrl = imgMatch[1] || imgMatch[2];
        imageUrl = imageUrl.replace("/236x/", "/originals/");
      }

      let cleanDescription = descriptionHtml
        .replace(/<[^>]+>/g, "")
        .replace(/&lt;[^&]+&gt;/g, "")
        .trim();

      if (!cleanDescription && title) {
        cleanDescription = title;
      }

      const pinIdMatch = link.match(/\/pin\/(\d+)/);
      const pinId = pinIdMatch
        ? pinIdMatch[1]
        : `pin-${formattedPins.length + 1}`;

      formattedPins.push({
        id: pinId,
        title: decodeEntities(title || cleanDescription || "Pinterest Pin"),
        description: decodeEntities(cleanDescription),
        link: link || `https://www.pinterest.com/${handle}/`,
        image: imageUrl,
        pubDate,
      });
    }

    if (formattedPins.length === 0) {
      return getFallbackResponse(handle);
    }

    return NextResponse.json({
      title: decodeEntities(channelTitle),
      description: decodeEntities(channelDescription),
      link: channelLink,
      pins: formattedPins,
      isFallback: false,
    });
  } catch (error) {
    console.error("Pinterest RSS parse error:", error);
    return getFallbackResponse(handle);
  }
}
