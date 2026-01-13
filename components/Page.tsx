import { storyblokEditable, SbBlokData } from "@storyblok/react/rsc";
import { StoryblokComponent } from "@storyblok/react";

interface PageProps {
  blok: SbBlokData & {
    body?: SbBlokData[];
  };
}

export default function Page({ blok }: PageProps) {
  return (
    <main {...storyblokEditable(blok)} className="px-6 py-8">
      {blok.body?.map((nestedBlok: SbBlokData) => (
        <StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </main>
  );
}
