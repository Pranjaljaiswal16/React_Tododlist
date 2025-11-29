import { createContext, useState } from "react";

export const todoContext = createContext(null);

const Wrapper = (props) => {
  const [todos, settodos] = useState([
    {
      id: 1,
      title: "Kaam kr le Bhai",
      isCompleted: false,
    },
  ]);

  return (
    <div>
      <todoContext.Provider value={[todos, settodos]}>
        {props.children}
      </todoContext.Provider>
    </div>
  );
};

export default Wrapper;
