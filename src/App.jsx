import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import UserDetails from './pages/UserDetails'
import CreateTodo from './pages/CreateTodo'
import UpdateTodo from './pages/UpdateTodo'

const App = () => {
  return (
    <>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/create' element={<CreateTodo/>}/>
          <Route path='/todo/:todoId' element={<UserDetails/>}/>
          <Route path='/todo/update/:todoId' element={<UpdateTodo/>}/>
        </Routes>
    </>
  )
}

export default App