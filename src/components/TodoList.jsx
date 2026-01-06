import React, { useContext, useState } from 'react'
import { TaskContext } from '../TaskContext'
import Stack from '@mui/material/Stack';
import Cards from './Cards';
import { colors, Container, Divider, Typography } from '@mui/material';
import GButton from './GButton';
import TaskFields from './TaskFields';
const TodoList = () => {
  const [verifed, setVerifed] = useState(false);
    const taskList = useContext(TaskContext).taskList;
  return (
    <Container maxWidth="md" style={{background:"white"}}>
      <Typography variant='h1' style={{textAlign:"center", color:"black"}}>
              مهامي
        </Typography >
        <Divider />
        <GButton/>
      <Stack  >
        {taskList.map((task)=>(
             <Cards key={task.id} task={task}/> 
          
        ))}
    </Stack>
    <TaskFields/>
    </Container>
  )
}

export default TodoList