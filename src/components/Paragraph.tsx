import { useCounter } from "./Counter";

let reRenderCount = 0;

const Paragraph = () => {
  const message = useCounter((state) => state.message);

  reRenderCount++;

  return (
    <div style={{ fontSize: 18 }}>
      <div style={{ marginBottom: 10 }}>Message: {message}</div>
      <div>Re-Render Count: {reRenderCount}</div>
    </div>
  );
};

export default Paragraph;
