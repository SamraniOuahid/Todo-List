import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import ButtonGroup from '@mui/material/ButtonGroup';

const buttons = [
  <Button key="one">الكل</Button>,
  <Button key="two">منجز</Button>,
  <Button key="three">غير منجز</Button>,
];

export default function GButton() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop:'30px',
        '& > *': {
          m: 1,
        },
      }}
    >
      
      <ButtonGroup color="secondary" aria-label="Medium-sized button group">
        {buttons}
      </ButtonGroup>
     
    </Box>
  );
}