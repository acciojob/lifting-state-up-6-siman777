
import React, { useState } from "react";
import './../styles/App.css';
import Button from "./Button";

const App = () => {

  const [todo, SetTodo] = useState([{
    id: 0,
    completed: false
  },
  {
    id: 1,
    completed: false
  },
  {
    id: 2,
    completed: false
  }]);
  return (
    <div>
      <ul>
        <li>Learn react</li>
        {todo[0].completed === false && <Button config={0} todo={todo} SetTodo={SetTodo} />}
        <li>build react</li>
        {todo[1].completed === false && <Button config={1} todo={todo} SetTodo={SetTodo} />}
        <li>deploy react</li>
        {todo[2].completed === false && <Button config={2} todo={todo} SetTodo={SetTodo} />}
      </ul>
    </div>
  )
}

export default App
