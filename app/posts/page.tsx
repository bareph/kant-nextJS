import { getPost, getPosts } from "@/lib/posts";
import Link from "next/link";

export default async function () {
  // await new Promise((resolve) => setTimeout(resolve, 500));

  // 데이터 조회
  const posts = await getPosts();

  return (
    <div>
      <h1>게시글 목록</h1>
      {posts.length === 0 && <p>게시글이 없습니다.</p>}
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Form 태그

{
  /* <form>
  <input name="userId" value="무명" />
  <button type="submit"></button>
</form>; */
}
