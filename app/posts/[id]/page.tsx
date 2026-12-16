// /posts/2 => prams id = 2
import DeletePostForm from "@/components/DeletePostForm";
import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id 값

  // 숫자가 아닌 id(예: /posts/abc)는 DB 조회 전에 404 처리
  if (!/^\d+$/.test(id)) notFound();

  const post = await getPost(Number(id));

  if (!post) notFound();
  // // 임의의 오류 값 발생 id를 500으로 넣음
  // if (id === "500") throw new Error("오류 테스트");

  // DB에서 세부 데이터 Fetch 로직 실행
  return (
    <div>
      <h1>게시글 번호: {post.id}</h1>
      <p>{post.title}</p>
      <p>{post.content}</p>
      <LikeButton />
      <p>
        <Link href={`/posts/${post.id}/edit`}>수정</Link>
      </p>
      {/* 삭제 컴포넌트 추가 */}
      <DeletePostForm id={post.id} />
    </div>
  );
}
