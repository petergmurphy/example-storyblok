"use client";

import { storyblokInit, apiPlugin } from "@storyblok/react/rsc";
import Page from "./Page";
import Feature from "./Feature";
import Teaser from "./Teaser";
import Grid from "./Grid";

storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN,
  use: [apiPlugin],
  apiOptions: {
    region: "us", // Change to "eu" if your space is in EU
  },
  components: {
    page: Page,
    feature: Feature,
    teaser: Teaser,
    grid: Grid,
  },
});

export default function StoryblokProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
