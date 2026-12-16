import { connection } from "next/server";
import { pool } from "@/lib/db";
import { Post } from "@/lib/types";
// 게시글 형태로 객체 타입 선언

export async function getPosts(): Promise<Post[]> {
  await connection();
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts ORDER BY id",
  );

  return result.rows;
}

export async function getPost(id: number): Promise<Post> {
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts WHERE id = $1",
    [id],
  );
  return result.rows[0];
}
