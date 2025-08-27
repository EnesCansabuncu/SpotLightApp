import { v } from "convex/values";
import { action, mutation, query } from "./_generated/server";

export const getFeedPosts = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    const me = identity
      ? await ctx.db
          .query("users")
          .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
          .first()
      : null;

    const posts = await ctx.db.query("posts").collect();
    const usersById = new Map((await ctx.db.query("users").collect()).map((u) => [u._id, u]));

    const likedPairs = me
      ? await ctx.db
          .query("likes")
          .withIndex("by_user_and_post", (q) => q.eq("userId", me._id))
          .collect()
      : [];
    const likedSet = new Set(likedPairs.map((l) => String(l.postId)));

    const bookmarkedPairs = me
      ? await ctx.db
          .query("bookmarks")
          .withIndex("by_user", (q) => q.eq("userId", me._id))
          .collect()
      : [];
    const bookmarkedSet = new Set(bookmarkedPairs.map((b) => String(b.postId)));

    return posts
      .sort((a, b) => (b._creationTime ?? 0) - (a._creationTime ?? 0))
      .map((p) => ({
        _id: p._id,
        imageUrl: p.imageUrl,
        caption: p.caption,
        likes: p.likes,
        comments: p.comments,
        _creationTime: p._creationTime,
        isLiked: likedSet.has(String(p._id)),
        isBookmarked: bookmarkedSet.has(String(p._id)),
        author: usersById.get(p.userId)
          ? {
              _id: String(p.userId),
              username: usersById.get(p.userId)!.username,
              image: usersById.get(p.userId)!.image,
            }
          : { _id: "", username: "", image: "" },
      }));
  },
});

export const generateUploadUrl = action({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

export const createPost = mutation({
  args: {
    storageId: v.id("_storage"),
    caption: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();
    if (!user) throw new Error("User not found");

    const imageUrl = await ctx.storage.getUrl(args.storageId);
    if (!imageUrl) throw new Error("Unable to get image URL");

    const postId = await ctx.db.insert("posts", {
      userId: user._id,
      imageUrl,
      storageId: args.storageId,
      caption: args.caption,
      likes: 0,
      comments: 0,
    });

    await ctx.db.patch(user._id, { posts: (user.posts ?? 0) + 1 });

    return postId;
  },
});

export const deletePost = mutation({
  args: { postId: v.id("posts") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");

    const post = await ctx.db.get(args.postId);
    if (!post) throw new Error("Post not found");

    const me = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .first();
    if (!me || String(post.userId) !== String(me._id)) {
      throw new Error("Forbidden");
    }

    await ctx.db.delete(args.postId);
    await ctx.storage.delete(post.storageId);
    await ctx.db.patch(me._id, { posts: (me.posts ?? 0) - 1 });
    return true;
  },
});


