import React, { useState } from "react";
import { useTodoContext } from "../contexts";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoTitle, setTodoTitle] = useState(todo.title);
  const { deleteTodo, toggleTodo, editTodo } = useTodoContext();

  const handleEditTodo = () => {
    const title = todoTitle.trim();
    if (!title) {
      setTodoTitle(todo.title);
    } else {
      editTodo(todo.id, { ...todo, title });
      setTodoTitle(title);
    }
    setIsTodoEditable(false);
  };
  const handleToggleTodoCompleted = () => {
    toggleTodo(todo.id);
  };
  
  return (
    <div
      className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
        todo.isCompleted ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
      }`}
    >
      <input
        type="checkbox"
        className="cursor-pointer"
        checked={!!todo.isCompleted}
        onChange={handleToggleTodoCompleted}
      />
      <input
        type="text"
        className={`border outline-none w-full bg-transparent rounded-lg ${
          isTodoEditable ? "border-black/10 px-2" : "border-transparent"
        } ${todo.isCompleted ? "line-through" : ""}`}
        value={todoTitle}
        onChange={(e) => setTodoTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && isTodoEditable && handleEditTodo()}
        readOnly={!isTodoEditable}
      />
      {/* Edit, Save Button */}
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        onClick={() => {
          if (todo.isCompleted) return;

          if (isTodoEditable) {
            handleEditTodo();
          } else setIsTodoEditable((prev) => !prev);
        }}
        disabled={todo.isCompleted}
        aria-label={isTodoEditable ? "Save todo" : "Edit todo"}
      >
        {isTodoEditable ? "📁" : "✏️"}
      </button>
      {/* Delete Todo Button */}
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        onClick={() => deleteTodo(todo.id)}
        aria-label="Delete todo"
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem;
