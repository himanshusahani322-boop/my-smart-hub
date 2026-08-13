export const normalizeSocialPost = (post) => {
  const likedBy = Array.isArray(post?.likedBy) ? post.likedBy.filter(Boolean) : [];
  const normalizedLikes = likedBy.length > 0 ? likedBy.length : (typeof post?.likes === "number" ? post.likes : 0);

  return {
    ...post,
    id: post?.id ?? null,
    likes: normalizedLikes,
    likedBy,
    loves: typeof post?.loves === "number" ? post.loves : 0,
    shares: typeof post?.shares === "number" ? post.shares : 0,
    comments: Array.isArray(post?.comments) ? post.comments : [],
    bookmarked: Boolean(post?.bookmarked),
  };
};

export const mergePostsWithServerData = (localPosts, serverPosts) => {
  const serverMap = new Map(serverPosts.map((post) => [String(post.id), post]));
  const mergedPosts = localPosts.map((post) => {
    const serverPost = serverMap.get(String(post.id));
    if (!serverPost) return normalizeSocialPost(post);

    return normalizeSocialPost({
      ...post,
      ...serverPost,
      likes: typeof serverPost.likes === "number" ? serverPost.likes : (Array.isArray(serverPost.likedBy) ? serverPost.likedBy.length : 0),
      likedBy: Array.isArray(serverPost.likedBy) ? serverPost.likedBy : [],
      comments: Array.isArray(serverPost.comments) ? serverPost.comments : post.comments || [],
      shares: typeof serverPost.shares === "number" ? serverPost.shares : post.shares || 0,
      loves: typeof serverPost.loves === "number" ? serverPost.loves : post.loves || 0,
      bookmarked: Boolean(serverPost.bookmarked ?? post.bookmarked),
    });
  });

  serverPosts.forEach((post) => {
    const existingIndex = mergedPosts.findIndex((item) => String(item.id) === String(post.id));
    if (existingIndex === -1) {
      mergedPosts.push(normalizeSocialPost(post));
    }
  });

  return mergedPosts;
};
