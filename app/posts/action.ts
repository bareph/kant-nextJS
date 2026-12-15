"use server";

// useActionState에 연결하는 서버 전용 함수
// _prev : 반환된 데이터가 없음, 이전 결과 메세지, _를 붙인 이유는 데이터가 없음을 암시하는 관례 표기
// formData : 넘어온 폼 데이터

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 테스트용(db 생성시 지움)
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  // 클라이언트로부터 전송받은 데이터
  const title = String(formData.get("title")).trim();
  const content = String(formData.get("content") || "").trim();

  // 제목, 내용 확인
  if (!title || !content) {
    return "제목과 내용을 입력하세요";
  }
  console.log(title, content);
  return " DB 전송 완료";
}
