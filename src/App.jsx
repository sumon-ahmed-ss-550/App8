import "./App.css";
import Posts from "../components/Posts";
import { Suspense } from "react";

const makeRequest = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/comments");
  return res.json();
};

function App() {
  const message = makeRequest();
  return (
    <>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Posts message={message}></Posts>
      </Suspense>
    </>
  );
}

export default App;
