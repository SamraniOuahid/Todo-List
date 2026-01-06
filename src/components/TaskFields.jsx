import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useContext, useState } from 'react';
import { TaskContext } from '../TaskContext';

export default function TaskFields() {
  const [text, setText] = useState('');

  // CORRECTION ICI : On récupère directement la fonction depuis le contexte
  // Assurez-vous que dans TaskContext.jsx, elle s'appelle bien "addNewTask"
  const { addNewTask } = useContext(TaskContext);
  
  const handleSubmit = () => {
    if (text.trim() !== "") {
        addNewTask(text); // On utilise le nom exact importé
        setText(''); 
        
    }
  };

  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' }, margin: 5 }}
      onSubmit={e => e.preventDefault()}
      autoComplete="on"
    >
      <TextField 
        id="outlined-basic" 
        label="عنوان المهمة" 
        variant="outlined"
        sx={{ backgroundColor: "white" }}
        value={text}
        onChange={e => setText(e.target.value)}
      />
      
      <Button
        onClick={handleSubmit}
        variant="contained"
        sx={{ backgroundColor: "#1976d2", height: 55, marginLeft: 2 }}
      >
        إضافة
      </Button>
    </Box>
  );
}