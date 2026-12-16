"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// useActionState에 연결하는 서버 전용 함수
// _prev : 반환된 데이터가 없음, 이전 결과 메세지, _를 붙인 이유는 데이터가 없음을 암시하는 관례 표기
// formData : 넘어온 폼 데이터

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 테스트용(db 생성시 지움)
  // await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  // 클라이언트로부터 전송받은 데이터
  const title = String(formData.get("title")).trim();
  const content = String(formData.get("content") || "").trim();

  // 제목, 내용 확인
  if (!title || !content) {
    return "제목과 내용을 입력하세요";
  }

  // DB 인서트 로직
  try {
    await pool.query(
      "INSERT INTO public.posts (title, content) VALUES ($1, $2)",
      [title, content],
    );
  } catch (error) {
    console.error("글 저장 실패", error);
    return "저장 실패";
  }

  // 화면 갱신
  revalidatePath("/posts");

  // 게시글 목록 페이지로 이동
  redirect("/posts");
}

export async function updatePost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title")).trim();
  const content = String(formData.get("content")).trim();

  try {
    const result = await pool.query(
      "UPDATE public.posts SET title = $1, content = $2 WHERE id = $3",
      [],
    );
    if (result.rowCount === 0) return "수정한 글이 없습니다.";
  } catch (error) {
    console.error(error);
    return "글 수정 실패";
  }

  revalidatePath("/posts");
  revalidatePath(`/posts/${id}`);
  redirect(`/posts/${id}`);
}
