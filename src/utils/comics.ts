import { getCollection, type CollectionEntry } from "astro:content";
import { stripMarkdown } from "./excerpt";

export type Comic = CollectionEntry<"comics">;

export const comicHref = (comic: Comic) => `/comics/${comic.data.slug}/`;

/** Plain-text notes, for the page's meta description and the RSS summary. */
export const comicDescription = (comic: Comic) =>
  stripMarkdown(comic.body ?? "") ||
  "A comic from the Shoggoth With Smiley Face series.";

/** All comics, in reading order. */
export async function getComics(): Promise<Comic[]> {
  return (await getCollection("comics")).sort(
    (a, b) => a.data.number - b.data.number,
  );
}
