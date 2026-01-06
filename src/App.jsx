import React, {  useState } from 'react'
import GButton from './components/GButton';
import Cards from './components/Cards';
import TaskFields from './components/TaskFields';
import { TaskProvider, TaskContext } from './TaskContext';
import TodoList from './components/TodoList';

 
const App = () => {
  
  
  

  return (
    <>
    <TaskProvider>
      <h1 style={{ textAlign:"center", backgroundColor:"white", color:"" }}> مهامي</h1>
      <GButton/>
      
      <TodoList/>
      <TaskFields />
    </TaskProvider>
    </>
  )
}

export default App