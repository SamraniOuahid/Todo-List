import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
export default function AlertAction({message, severity}) {
  return (
   <Snackbar open={true} autoHideDuration={6000}>
      <Alert severity={severity} sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  );
}