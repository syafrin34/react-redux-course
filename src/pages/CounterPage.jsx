import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const CounterPage = () => {
  const [countInput, setCountInput] = useState(0);
  const selector = useSelector((state) => state.counter);
  const dispatch = useDispatch();
  const increamentCounter = () => {
    dispatch({ type: "INCREAMENT_COUNT" });
  };
  const decreamentCounter = () => {
    dispatch({ type: "DECREAMENT_COUNT" });
  };

  const counterInput = () => {
    dispatch({
      type: "SET_COUNT",
      payload: {
        newCount: countInput,
      },
    });
  };
  return (
    <main className="min-h-[800vh] max-w-screen-md mx-auto px-4 mt-8 flex flex-col justify-center items-center gap-4">
      <p className="text-5xl font-bold">Count : {selector.count}</p>
      <div className="flex items-center gap-4">
        <Button onClick={decreamentCounter} size="icon">
          <Minus className="h-6 w-6" />
        </Button>
        <Button onClick={increamentCounter} size="icon">
          <Plus className="h-6 w-6" />
        </Button>
      </div>
      <div className="flex gap-2 mt-8">
        <Input type="number" onChange={(e) => setCountInput(e.target.value)} />
        <Button onClick={counterInput}>Submit</Button>
      </div>
    </main>
  );
};
export default CounterPage;
