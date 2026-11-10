import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeTodo, toggleTodo, updateTodo } from "../features/todo/todoSlice";

function TodoRow({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const save = () => {
    if (title.trim()) dispatch(updateTodo({ id: todo.id, title }));
    else setTitle(todo.title);
    setIsEditing(false);
  };

  return (
    <div className="w-full flex items-center justify-between gap-3 bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center gap-4 min-w-0 flex-1">
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={() => dispatch(toggleTodo(todo.id))}
          className="w-5 h-5 accent-blue-500 shrink-0"
          aria-label="Mark as done"
        />
        {isEditing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && save()}
            className="flex-1 min-w-0 border border-gray-300 rounded px-2 py-1 text-lg"
          />
        ) : (
          <p
            className={`text-gray-700 text-lg font-medium break-words min-w-0 ${
              todo.isCompleted ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.title}
          </p>
        )}
      </div>
      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => (isEditing ? save() : setIsEditing(true))}
          disabled={todo.isCompleted}
          className="px-3 py-1 text-sm text-white bg-blue-500 rounded-lg hover:bg-blue-600 disabled:opacity-40"
        >
          {isEditing ? "Save" : "Edit"}
        </button>
        <button
          onClick={() => dispatch(removeTodo(todo.id))}
          className="px-3 py-1 text-sm text-white bg-red-500 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400"
          aria-label="Delete"
        >
          &#128465;
        </button>
      </div>
    </div>
  );
}

function Todos() {
  const todos = useSelector((state) => state);

  return (
    <div className="max-w-lg mx-auto mt-6 w-full px-4 pb-10">
      {todos.length > 0 ? (
        <div className="space-y-4">
          {todos.map((todo) => (
            <TodoRow key={todo.id} todo={todo} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center mt-4">No todos yet. Add one above.</p>
      )}
    </div>
  );
}

export default Todos;
