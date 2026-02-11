import { createSlice } from "@reduxjs/toolkit";
import {
  createTodo,
  getTodo,
  getTodoById,
  updateTodoSingle,
  deleteTodo,
} from "../todoThunk";

const todoReducer = createSlice({
  name: "todo",
  initialState: {
    data: [],
    singleData:null,
    isLoading: false,
    isError: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    // post
    (builder.addCase(createTodo.pending, (state, action) => {
      state.isLoading = true;
    }),
      builder.addCase(createTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data.push(action.payload);
      }),
      builder.addCase(createTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
      }));
    // get
    (builder.addCase(getTodo.pending, (state, action) => {
      state.isLoading = true;
    }),
      builder.addCase(getTodo.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      }),
      builder.addCase(getTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
      }));
    // get/ID
    (builder.addCase(getTodoById.pending, (state, action) => {
      state.isLoading = true;
    }),
      builder.addCase(getTodoById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.singleData = action.payload;
      }),
      builder.addCase(getTodoById.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
      }));
    // update
    (builder.addCase(updateTodoSingle.pending, (state, action) => {
      state.isLoading = true;
    }),
      builder.addCase(updateTodoSingle.fulfilled, (state, action) => {
        state.isLoading = false;
        state.singleData=action.payload
      }),
      builder.addCase(updateTodoSingle.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
      }));
    // delete
    (builder.addCase(deleteTodo.pending, (state, action) => {
      state.isLoading = true;
    }),
      builder.addCase(deleteTodo.fulfilled, (state, action) => {
        state.isLoading = false;
      }),
      builder.addCase(deleteTodo.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
      }));
  },
});

export default todoReducer.reducer;
