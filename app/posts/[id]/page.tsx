// /posts/2 => prams id = 2
import LikeButton from "@/components/LikeButton";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id 값

  // // 임의의 오류 값 발생 id를 500으로 넣음
  // if (id === "500") throw new Error("오류 테스트");

  // DB에서 세부 데이터 Fetch 로직 실행
  return (
    <div>
      <h1>게시글 번호: {id}</h1>
      <LikeButton />
    </div>
  );
}
