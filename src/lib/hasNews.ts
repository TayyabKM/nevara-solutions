/** True when at least one news post is published. The News menu link depends on it. */
export async function hasNews(): Promise<boolean> {
  try {
    // Loaded here because the CMS client stops the page when its settings are missing
    const { getNews } = await import("./cms");
    const posts = await getNews();
    return posts.length > 0;
  } catch (error) {
    console.warn("Could not check for news posts, so the News link is hidden:", (error as Error).message);
    return false;
  }
}
