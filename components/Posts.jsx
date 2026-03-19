import { use } from "react";
import Post from "./Post";

export default function Posts({ message }) {
  const data = use(message);
  return (
    <div>
      <h1>Posts : {data.length}</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px",
        }}
      >
        {data.map((item) => (
          <Post key={item.id} item={item}></Post>
        ))}
      </div>
    </div>
  );
}
