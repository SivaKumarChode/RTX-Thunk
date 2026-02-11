import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import { getTodoById } from '../redux/todoThunk';
const UserDetails = () => {
    const {todoId}=useParams()
    const dispatch=useDispatch()
    const {singleData }= useSelector((state)=>state.todo)
    useEffect(()=>{
        dispatch(getTodoById(todoId))
    },[dispatch, todoId])


  return (
    <div>
        <h3>Todo Details...</h3>
            <ul>
                <li>{singleData?.todoName}</li>
                <li>{singleData?.todoDescription}</li>
                <li>{singleData?.status?"True":"False"}</li>
            </ul>
    </div>
  )
}

export default UserDetails