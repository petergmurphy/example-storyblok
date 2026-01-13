import { storyblokEditable, SbBlokData } from "@storyblok/react/rsc";

interface FeatureProps {
  blok: SbBlokData & {
    name?: string;
    description?: string;
  };
}

export default function Feature({ blok }: FeatureProps) {
  return (
    <div {...storyblokEditable(blok)} className="mb-8">
      <h2 className="text-2xl font-bold mb-2">{blok.name}</h2>
      <p className="text-gray-600">{blok.description}</p>
    </div>
  );
}
