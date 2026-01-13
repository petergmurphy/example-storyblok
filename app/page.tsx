import { getStoryblokApi } from "@/src/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";

export default async function Home() {
  const storyblokApi = getStoryblokApi();

  let story: any = null;
  let error: string | null = null;

  try {
    const { data } = await storyblokApi.get("cdn/stories/home", {
      version: "draft", // or "published" for production
    });
    story = data.story;
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to fetch story";
    console.error("Error fetching Storyblok story:", err);
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Unable to load content</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500">
            Make sure you have:
            <br />
            1. Set your NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN in .env.local
            <br />
            2. Created a story called &quot;home&quot; in your Storyblok space
          </p>
        </div>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>No story found</p>
      </div>
    );
  }

  return <StoryblokStory story={story} />;
}
