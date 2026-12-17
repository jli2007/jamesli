import type { Metadata } from "next";
import Home, { Pin } from "./home";
import { Track } from "./types/types";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

async function getAccessToken(): Promise<string | undefined> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) {
    console.error("spotify env vars missing");
    return undefined;
  }

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " + Buffer.from(`${clientId}:${clientSecret}`).toString("base64"),
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) {
    console.error("spotify token request failed:", res.status, await res.text());
    return undefined;
  }
  const data = await res.json();
  return data.access_token;
}

async function getRecentlyPlayed(): Promise<Track | undefined> {
  try {
    const access_token = await getAccessToken();
    if (!access_token) return undefined;

    const res = await fetch(
      "https://api.spotify.com/v1/me/player/recently-played?limit=1",
      {
        headers: { Authorization: `Bearer ${access_token}` },
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) {
      console.error("spotify recently-played failed:", res.status, await res.text());
      return undefined;
    }
    const data = await res.json();
    return data.items?.[0]?.track;
  } catch (err) {
    console.error("getRecentlyPlayed threw:", err);
    return undefined;
  }
}

async function getPlaceOfTheDay(): Promise<Pin | undefined> {
  try {
    const res = await fetch("https://places.jame.li/api/pins/today?image=1", {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      console.error("place of the day failed:", res.status);
      return undefined;
    }
    const pin: Pin = await res.json();
    // image host must match remotePatterns in next.config.ts
    const ok =
      Number.isFinite(pin.lat) &&
      Number.isFinite(pin.lng) &&
      typeof pin.url === "string" &&
      pin.url.startsWith("https://") &&
      typeof pin.image === "string" &&
      pin.image.startsWith(
        "https://pub-d4bc71d574564e3ab183dcd4c7c087fd.r2.dev/",
      );
    return ok ? pin : undefined;
  } catch (err) {
    console.error("getPlaceOfTheDay threw:", err);
    return undefined;
  }
}

export default async function Page() {
  const [recent, place] = await Promise.all([
    getRecentlyPlayed(),
    getPlaceOfTheDay(),
  ]);

  return (
    <>
      <Home recent={recent} place={place} />
    </>
  );
}
