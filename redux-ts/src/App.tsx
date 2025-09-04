import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementBy, reset } from "./actions/counterActions";
import type { RootState } from './store/types/types';

function App() {
  const count = useSelector((state: RootState) => state.counter.count);
  const dispatch = useDispatch();


  const handleIncrement = () => {
    dispatch(increment());
  }
  const handleIncrementBY = (num: number) => {
    dispatch(incrementBy(num));
  }
  const handleDecrement = () => {
    dispatch(decrement());
  }
  const handleReset = () => {
    dispatch(reset());
  }

  return (
    <>
      <h1>Counter: {count}</h1>
      <button
        onClick={handleIncrement}
      >+ 1</button>
      <button
        onClick={handleDecrement}
      >- 1</button>
      <button
        onClick={handleReset}
      >Reset</button>
      <button
        onClick={() => handleIncrementBY(5)}
      >+ 5</button>
    </>
  )
}

export default App
