import type { Post } from "./demo-data";

declare global {
  // eslint-disable-next-line no-var
  var __postsStore: Post[] | undefined;
}

if (!global.__postsStore) {
  global.__postsStore = [];
}

export const postsStore = global.__postsStore;
