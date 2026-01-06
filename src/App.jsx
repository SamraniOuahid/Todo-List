import React, {  useState } from 'react'
import GButton from './components/GButton';
import Cards from './components/Cards';
import TaskFields from './components/TaskFields';
import { TaskProvider, TaskContext } from './TaskContext';
import TodoList from './components/TodoList';
import { Container, Divider, Typography } from '@mui/material';
import "./App.css"

 
const App = () => {
  
  
  

  return (
    
    <Container style={{
      display: "flex",
      justifyContent: "center",
      alignItems:"center",
      flexDirection:"column",
      height:"100vh",

    }}>
      
      
      <TodoList/>
     
    </Container>
    
  )
}

export default App