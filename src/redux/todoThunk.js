import { createAsyncThunk } from "@reduxjs/toolkit";
import { todoInstance } from "../apis/todoInstance";

export const createTodo = createAsyncThunk("/create", async (todo) => {
    console.log("createTodo--->",todo);
    
  try {
    const response = await todoInstance.post("/todo", todo);    
    return response.data.todo
  } catch (error) {
    console.log(error.message);
  }
});

export const getTodo = createAsyncThunk("/get", async () => {
  try {
    const response = await todoInstance.get("/todo");
    return response.data.todos
  } catch (error) {
    console.log(error.message);
  }
});

export const getTodoById = createAsyncThunk("/get/id", async (todoId) => {
  try {
    const response = await todoInstance.get(`/todo/${todoId}`);
    return response.data.singleTodo
  } catch (error) {
    console.log(error.message);
  }
});

export const updateTodoSingle = createAsyncThunk("/update", async ({todoId, todo}) => {
  try {
    const response = await todoInstance.put(`/todo/${todoId}`, todo);
    console.log("api---->",response.data);
    
    return response.data
  } catch (error) {
    console.log(error.message);
  }
});

export const deleteTodo = createAsyncThunk("/delete", async (todoId) => {
    console.log("delete-Id--->",todoId);
    
  try {
    const response = await todoInstance.delete(`/todo/${todoId}`);
    return response.data
  } catch (error) {
    console.log(error.message);
  }
});
