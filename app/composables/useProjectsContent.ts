import type { Collections } from "@nuxt/content";
import type { AsyncData, NuxtError } from "nuxt/app";
import type { ProjectsCollectionItem } from "~/types/content";

/**
 * Fetch data from the Nuxt Content projects collection, according to locale.
 * When fetching all projects, they are sorted in three groups:
 *   1. Featured projects (isFeatured = true), in file order
 *   2. Non-featured without endYear (still active), in file order
 *   3. Non-featured with endYear (completed), sorted by endYear descending
 *
 * @param featuredOnly If true, only fetch featured projects
 * @returns AsyncData containing an array of ProjectsCollectionItem if success
 */
export function useProjectsContent(
  featuredOnly: boolean = false,
): AsyncData<ProjectsCollectionItem[] | undefined, NuxtError | undefined> {
  const { locale } = useI18n();

  const cacheKey = featuredOnly // different key to force re-fetching
    ? `featured-projects-${locale.value}`
    : `all-projects-${locale.value}`;

  return useAsyncData<ProjectsCollectionItem[]>(cacheKey, async () => {
    const collection = (`projects_${locale.value}`) as keyof Collections;
    const query = queryCollection(collection);

    if (featuredOnly) {
      query.where("isFeatured", "=", true);
    }

    const data = await query.all() as ProjectsCollectionItem[];

    if (featuredOnly)
      return data;

    /* Sort by featured, no endYear or endYear desc */
    return [...data].sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) {
        return Number(b.isFeatured) - Number(a.isFeatured);
      }

      if (a.isFeatured)
        return 0;
      if (!!a.endYear !== !!b.endYear)
        return a.endYear ? 1 : -1;
      if (!a.endYear)
        return 0;
      return Number(b.endYear) - Number(a.endYear);
    });
  }, {
    watch: [locale], // re-fetch when locale changes
  });
}
