import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../store/slices/counterslice";

function Counter() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter);

  const incNum = () => {
    dispatch(increment());
  };

  const decNum = () => {
    dispatch(decrement());
  };

  return (
    <>
      <div>
        <h1>Increment/Decrement Counter</h1>
        <h4>using React and Redux</h4>
        <div>
          <button onClick={decNum}>-</button>
          <input type="text" value={count} />
          <button onClick={incNum}>+</button>
        </div>
      </div>
    </>
  );
}

export default Counter;
