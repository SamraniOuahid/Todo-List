import ActionButton from "./ActionButton";

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import { Container } from "@mui/material";




export default function Cards({task}) {
  return (
    
   
    <Card className="todo" sx={{ minWidth: 275, margin: 4 }} dir="rtl" isDone={false} minWidt="275" >
      <CardContent>
        <Stack direction="row"
         justifyContent="space-between"
         alignItems="flex-start"
         > 
         <Box>
        
        <Typography variant="h5" component="div">
          {task.title}
        </Typography>
       
        <Typography variant="body2">
         {task.description}
        </Typography>
       
        </Box>

        <Stack direction="row" spacing={1}> 
        
        <ActionButton id={task.id} title={task.title} description={task.description} />
        </Stack>
        </Stack>
      </CardContent>
      
    </Card>
     
   

  );
}
