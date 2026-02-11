import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, getTodo } from "../redux/todoThunk";
import { Link } from "react-router-dom";
import CreateTodo from "./CreateTodo";
const Home = () => {
  const dispatch = useDispatch();
  const reduxData = useSelector((state) => state.todo);
  console.log("data---->", reduxData.data);

  useEffect(() => {
    dispatch(getTodo());
  }, [dispatch]);

  const handleDelete = async (todo_id) => {
    await dispatch(deleteTodo(todo_id));
    await dispatch(getTodo());
  };
  const handleUpdate = () => {
     
  };
  return (
    <div>
        <CreateTodo/>
      {reduxData?.data?.map((t) => {
        return (
          <div key={t._id}>
            <Link to={`todo/${t._id}`}>
              <ul>
                <li>{t.todoName}</li>
                <li>{t.todoDescription}</li>
                <li>{t.status ? "True" : "False"}</li>
              </ul>
            </Link>
            <button><Link to={`/todo/update/${t._id}`}>edit</Link></button>
            <button onClick={() => handleDelete(t._id)}>delete</button>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
