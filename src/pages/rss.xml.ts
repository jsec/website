import rss from "@astrojs/rss";
import { SITE } from "../consts";
import { getPosts } from "../lib/entries";

export async function GET() {
  const posts = await getPosts();

  return rss({
    title: `${SITE.title} — ${SITE.name}`,
    description: SITE.description,
    site: import.meta.env.SITE,
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: `/blog/${post.id}`,
    })),
    customData: "<language>en-us</language>",
    stylesheet: "/rss.xsl",
  });
}
