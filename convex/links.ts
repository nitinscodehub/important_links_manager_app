import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const list = query({
  args: {
    category: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    if (args.search) {
      return await ctx.db
        .query("links")
        .withSearchIndex("search_links", (q) =>
          q.search("title", args.search!).eq("userId", userId)
        )
        .collect();
    } else if (args.category) {
      return await ctx.db
        .query("links")
        .withIndex("by_user_and_category", (q) =>
          q.eq("userId", userId).eq("category", args.category)
        )
        .order("desc")
        .collect();
    } else {
      return await ctx.db
        .query("links")
        .withIndex("by_user", (q) => q.eq("userId", userId))
        .order("desc")
        .collect();
    }
  },
});

export const add = mutation({
  args: {
    title: v.string(),
    url: v.string(),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    // Ensure URL has protocol
    let url = args.url;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = "https://" + url;
    }

    return await ctx.db.insert("links", {
      userId,
      title: args.title,
      url,
      description: args.description,
      category: args.category,
      tags: args.tags,
      isBookmarked: false,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("links"),
    title: v.optional(v.string()),
    url: v.optional(v.string()),
    description: v.optional(v.string()),
    category: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    isBookmarked: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const link = await ctx.db.get(args.id);
    if (!link || link.userId !== userId) {
      throw new Error("Link not found or unauthorized");
    }

    const updates: any = {};
    if (args.title !== undefined) updates.title = args.title;
    if (args.url !== undefined) {
      let url = args.url;
      if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
      }
      updates.url = url;
    }
    if (args.description !== undefined) updates.description = args.description;
    if (args.category !== undefined) updates.category = args.category;
    if (args.tags !== undefined) updates.tags = args.tags;
    if (args.isBookmarked !== undefined) updates.isBookmarked = args.isBookmarked;

    await ctx.db.patch(args.id, updates);
  },
});

export const remove = mutation({
  args: {
    id: v.id("links"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const link = await ctx.db.get(args.id);
    if (!link || link.userId !== userId) {
      throw new Error("Link not found or unauthorized");
    }

    await ctx.db.delete(args.id);
  },
});

export const getCategories = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const links = await ctx.db
      .query("links")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const categories = new Set<string>();
    links.forEach((link) => {
      if (link.category) {
        categories.add(link.category);
      }
    });

    return Array.from(categories).sort();
  },
});
