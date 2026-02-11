import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createTodo } from "../redux/todoThunk";

const CreateTodo = () => {
  const [formData, setFormData] = useState({
    todoName: "",
    todoDescription: "",
  });
  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      await dispatch(createTodo(formData));
      setFormData({
        todoName: "",
        todoDescription: "",
      });
    } catch (error) {
      console.log(error.message);
    }
  };
  const handleChange = (e) => {
    try {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    } catch (error) {
      console.log(error.message);
    }
  };
  return (
    <div>
      <h3>Create Todo</h3>
      <div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="todoName"
            id="todoName"
            placeholder="Todo"
            onChange={handleChange}
            value={formData.todoName}
          />
          <br />
          <textarea
            name="todoDescription"
            id="todoDescription"
            cols="30"
            rows="5"
            placeholder="Description"
            onChange={handleChange}
            value={formData.todoDescription}
          >
            {" "}
          </textarea>
          <br />
          <button type="submit"> create</button>
        </form>
      </div>
    </div>
  );
};

export default CreateTodo;
