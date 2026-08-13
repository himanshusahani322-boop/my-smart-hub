import { mergePostsWithServerData, normalizeSocialPost } from "./socialLikeUtils";

describe("social like state helpers", () => {
  it("normalizes likes from a likedBy array and preserves existing counts", () => {
    const post = normalizeSocialPost({ id: "p1", likes: 3, likedBy: ["u1", "u2"], comments: [], bookmarked: true });

    expect(post.likes).toBe(2);
    expect(post.likedBy).toEqual(["u1", "u2"]);
    expect(post.bookmarked).toBe(true);
  });

  it("merges server like state into local posts without duplicating entries", () => {
    const localPosts = [
      normalizeSocialPost({ id: "p1", likes: 1, likedBy: ["u1"], comments: [], bookmarked: false }),
    ];
    const serverPosts = [
      { id: "p1", likes: 2, likedBy: ["u1", "u2"], comments: [{ author: "A", text: "Nice" }], bookmarked: true },
      { id: "p2", likes: 1, likedBy: ["u3"], comments: [], bookmarked: false },
    ];

    const merged = mergePostsWithServerData(localPosts, serverPosts);

    expect(merged).toHaveLength(2);
    expect(merged.find((post) => post.id === "p1").likedBy).toEqual(["u1", "u2"]);
    expect(merged.find((post) => post.id === "p1").likes).toBe(2);
    expect(merged.find((post) => post.id === "p2").likedBy).toEqual(["u3"]);
  });
});
