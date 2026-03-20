import { useStore } from "../../store/store";

const Hero = () => {
  const count = useStore((state) => state.count);
  const increment = useStore((state) => state.increment);
  const decrement = useStore((state) => state.decrement);
  const reset = useStore((state) => state.reset);

  const handleInc = () => {
    increment(1);
  };

  const handleDec = () => {
    decrement(1);
  };

  const handleReset = () => {
    reset();
  };

  return (
    <div>
      <div>Count: {count}</div>
      <div>
        <button onClick={handleInc}>+1</button>
        <button onClick={handleDec}>-1</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};

export default Hero;
