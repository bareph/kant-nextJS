"use client";

import { useState } from "react";

export default function LikeButton() {
  // 좋아요 상태
  const [likes, setLikes] = useState(0);

  // 클릭할 때마다 상태를 변경하고 화면을 갱신
  return <button onClick={() => setLikes(likes + 1)}>👍{likes}</button>;
}
