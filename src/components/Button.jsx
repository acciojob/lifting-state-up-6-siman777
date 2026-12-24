import React from 'react'

const Button = (props) => {
  function handleClick() {
    const updatedToto = props.todo.map((ele) => {
      if (ele.id === props.config) {
        return { ...obj, completed: true }
      }
      return todo;
    }
    )

    SetTodo(updatedToto);
  }
  return (
    <div>
      <button onClick={handleClick}>complete</button>
    </div>
  )
}

export default Button
