import { storyblokEditable, SbBlokData } from "@storyblok/react/rsc";

interface TeaserProps {
  blok: SbBlokData & {
    headline?: string;
    description?: string;
  };
}

export default function Teaser({ blok }: TeaserProps) {
  return (
    <div {...storyblokEditable(blok)} className="mb-6">
      <h3 className="text-xl font-semibold mb-2">{blok.headline}</h3>
      <p className="text-gray-600">{blok.description}</p>
    </div>
  );
}
