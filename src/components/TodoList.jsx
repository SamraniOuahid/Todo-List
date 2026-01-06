import React, { useContext, useState } from 'react'
import { TaskContext } from '../TaskContext'
import Stack from '@mui/material/Stack';
import Cards from './Cards';
const TodoList = () => {
  const [verifed, setVerifed] = useState(false);
    const taskList = useContext(TaskContext).taskList;
  return (
    <Stack spacing={2} sx={{margin:5}} verifed={verifed}>
        {taskList.map((task)=>(
             <Cards key={task.id} task={task}/> 
          
        ))}
    </Stack>
  )
}

export default TodoList