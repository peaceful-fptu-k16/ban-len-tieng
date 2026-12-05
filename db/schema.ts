import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const reviews = sqliteTable("reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  authorName: text("author_name").notNull(),
  authorRole: text("author_role").notNull().default("student"),
  rating: integer("rating").notNull(),
  tags: text("tags").notNull().default("[]"),
  content: text("content").notNull(),
  status: text("status").notNull().default("pending"),
  isPinned: integer("is_pinned").notNull().default(0),
  adminReply: text("admin_reply").notNull().default(""),
  repliedAt: text("replied_at"),
  flagged: integer("flagged").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const siteSettings = sqliteTable("site_settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
