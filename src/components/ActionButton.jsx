import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import EditIcon from '@mui/icons-material/Edit';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CheckIcon from '@mui/icons-material/Check';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useContext, useState } from 'react';
import { TaskContext } from '../TaskContext';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentTex from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
export default function ActionButtons({id, title, description}) {
  const [open, setOpen] = useState(false);
  const [afficheAlertEdit, setAfficheAlertEdit] = useState(false);
  const [afficheAlertDelete, setAfficheAlertDelete] = useState(false);
  const [value, setValue] = useState({id, title, description});
  const { deleteTask } = useContext(TaskContext);
  const {editTask} = useContext(TaskContext);
  const handleDelete = (id) => {
    deleteTask(id);
    setAfficheAlertDelete(true);
  }
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClickAlertEdit = () => {
    setAfficheAlertEdit(true);
  }
  

  const handleClose = () => {
    setOpen(false);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newTitle = formData.get('title');
    const newDescription = formData.get('description');
    editTask(id, newTitle, newDescription);
    console.log("edited task title:", title);
    handleClose();
    
  }

 

  

  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <Fab color="primary" aria-label="check">
        < CheckIcon />
      </Fab>
      <Fab color="secondary" aria-label="edit"
        onClick = {handleClickOpen}
      >
        <EditIcon />
      </Fab>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>تعديل المهمة</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              onChange={(e) => setValue({...value, title: e.target.value})}
              autoFocus
              value={value.title}
              margin="dense"
              id="title"
              name="title"
              label="عنوان المهمة"
              type="text"
              fullWidth
              variant="standard"
            />
            <TextField
              onChange={(e) => setValue({...value, description: e.target.value})}
              lable = "الوصف"
              name="description"
              margin="dense"
              id="description"
              label="وصف المهمة"
              type="text"
              fullWidth
              variant="standard"
              value={value.description}
            />

          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>إلغاء</Button>
          <Button type="submit" form="subscription-form" onClick={handleClickAlertEdit}>
            حفظ
          </Button>
        </DialogActions>
      </Dialog>
       <Snackbar
        open={afficheAlertEdit}
        autoHideDuration={3000}
        onClose={() => setAfficheAlertEdit(false)}
      > 
       <Alert
    
    severity="success"
    variant="filled"
    sx={{ width: '100%' }}
  >
    تم تعديل المهمة بنجاح!
  </Alert>
      </Snackbar>
      {/* delete alert */}
       <Snackbar
        open={afficheAlertDelete}
        autoHideDuration={3000}
        onClose={() => setAfficheAlertDelete(false)}
      > 
       <Alert
    
    severity="success"
    variant="filled"
    sx={{ width: '100%' }}
  >
    تم حذف المهمة بنجاح!
  </Alert>
      </Snackbar>
    

      <Fab variant="extended" sx={{color:"#ff1744"}}
        onClick={() => handleDelete(id)}
      >
       <DeleteOutlineIcon/>
      </Fab>
      <Fab disabled aria-label="like">
        <FavoriteIcon />
      </Fab>
    </Box>
  );
}
