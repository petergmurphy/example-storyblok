import { storyblokEditable, SbBlokData } from "@storyblok/react/rsc";
import { StoryblokComponent } from "@storyblok/react";

interface GridProps {
  blok: SbBlokData & {
    columns?: SbBlokData[];
  };
}

export default function Grid({ blok }: GridProps) {
  return (
    <div
      {...storyblokEditable(blok)}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
    >
      {blok.columns?.map((nestedBlok: SbBlokData) => (
        <StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </div>
  );
}
