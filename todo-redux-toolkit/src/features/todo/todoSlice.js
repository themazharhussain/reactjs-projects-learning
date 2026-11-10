import { createSlice, nanoid } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todo",
  initialState: [],
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: (title) => ({
        payload: { id: nanoid(), title: title.trim(), isCompleted: false },
      }),
    },
    removeTodo: (state, action) => state.filter((todo) => todo.id !== action.payload),
    updateTodo: (state, action) => {
      const { id, title } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo && title.trim()) todo.title = title.trim();
    },
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.isCompleted = !todo.isCompleted;
    },
  },
});

export const { addTodo, removeTodo, updateTodo, toggleTodo } = todoSlice.actions;
export default todoSlice.reducer;
