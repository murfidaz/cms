import { pgTable, jsonb, varchar } from "drizzle-orm/pg-core";

export const pages = pgTable("pages", {
  slug: varchar("slug", { length: 100 }).primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  components: jsonb("components").notNull().$type<
    {
      type: string;
      props: Record<string, unknown>;
    }[]
  >(),
});
