import { useAppDispatch, useAppSelector } from './hooks/reduxHooks';
import { decrement, increment, incrementByAmount } from './store/slices/counter/counterSlice';

function App() {
  const { count } = useAppSelector(state => state.counter);
  const dispatch = useAppDispatch();

  return (
    <>
      <h1>{count}</h1>
      <div className="card">
        <button onClick={() => dispatch(increment())}>
          Increment
        </button>

        <button onClick={() => dispatch(decrement())}>
          Decrement
        </button>

        <button onClick={() => dispatch(incrementByAmount(5))}>
          IncrementBy 5
        </button>
      </div>
    </>
  )
}

export default App
