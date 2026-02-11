import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { updateTodoSingle } from "../redux/todoThunk";

const UpdateTodo = () => {
  const { todoId } = useParams();
  const dispatch = useDispatch();
  const singleData = useSelector((state) => state.todo);
  console.log("update Single--->", singleData);

  const [updateTodo, setUpdateTodo] = useState({
    todoName: "",
    todoDescription: "",
    status: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setUpdateTodo((prev) => ({
      ...prev,
      [name]: type === "checked" ? checked : value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateTodoSingle({ todoId, todo: updateTodo }));
    setUpdateTodo({
      todoName: "",
      todoDescription: "",
      status: false,
    });
  };
  return (
    <div>
      <h3>UpdateTodo</h3>
      <div>
        <form onSubmit={handleSubmit}>
          <input
            name="todoName"
            id="todoName"
            placeholder="Todo"
            value={updateTodo.todoName}
            onChange={handleChange}
          />
          <br />
          <textarea
            name="todoDescription"
            id="todoDescription"
            cols="30"
            rows="10"
            placeholder="Description"
            value={updateTodo.todoDescription}
            onChange={handleChange}
          ></textarea>
          <br />
          <input
            type="checkbox"
            name="status"
            id="status"
            onChange={handleChange}
            value={updateTodo.status}
          />
          <br />
          <button type="submit">update</button>
        </form>
      </div>
    </div>
  );
};

export default UpdateTodo;
