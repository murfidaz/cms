import { pages } from "@/features/page-builder/db/schema/pages";
import { eq } from "drizzle-orm";
import { PageData } from "../types";
import { db } from "@/lib/db";

export class PagesRepository {
  async getPageBySlug(slug: string): Promise<PageData | null> {
    const result = await db
      .select()
      .from(pages)
      .where(eq(pages.slug, slug))
      .limit(1);
    return result[0] ?? null;
  }

  async getAllSlugs(): Promise<string[]> {
    const result = await db.select({ slug: pages.slug }).from(pages);
    return result.map((r) => r.slug);
  }
}
