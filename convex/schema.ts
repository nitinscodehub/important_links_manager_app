import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  links: defineTable({
    userId: v.id("users"),
    title: v.string(),
    url: v.string(),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    isBookmarked: v.optional(v.boolean()),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_category", ["userId", "category"])
    .searchIndex("search_links", {
      searchField: "title",
      filterFields: ["userId", "category"],
    }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
