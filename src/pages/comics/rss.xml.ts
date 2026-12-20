import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getImage } from "astro:assets";
import { comicDescription, comicHref, getComics } from "../../utils/comics";

const escapeAttr = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

export async function GET(context: APIContext) {
  const site = context.site!;
  const comics = (await getComics()).reverse();

  const items = await Promise.all(
    comics.map(async (comic) => {
      const img = await getImage({ src: comic.data.image, format: "png" });
      const imageUrl = new URL(img.src, site).href;
      const imageHtml = `<p><img src="${escapeAttr(imageUrl)}" alt="${escapeAttr(comic.data.alt)}" /></p>`;
      const notesHtml = comic.rendered?.html ?? "";

      return {
        title: comic.data.title,
        link: comicHref(comic),
        description: comicDescription(comic),
        content: `${imageHtml}${notesHtml}`,
        pubDate: comic.data.date,
      };
    }),
  );

  return rss({
    title: "Shoggoth Gallery",
    description:
      "Shoggoth images drawn by Tetraspace, with behind-the-scenes notes.",
    site,
    items,
    customData: "<language>en-gb</language>",
  });
}
