import { getPosts, getPodcasts } from "../src/content/loader.server";
import HomeClient from "./HomeClient";

export default function HomePage() {
  const posts = getPosts();
  const podcasts = getPodcasts();

  return <HomeClient posts={posts} podcasts={podcasts} />;
}
