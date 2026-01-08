import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Toolbar from "@material-ui/core/Toolbar";
import { Table, TableHead } from "@material-ui/core";

const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>
);
var container = {
  display: "grid",
  "place-items": "center",
  
};
var child = {
  flex: 1,
};

const BasicCard = () => {return (
  <div>
      <Toolbar>
       
        
      
        <Box display='flex' flexGrow={1}>
            {/* whatever is on the left side */}
            <Typography variant="h6" id="tableTitle" component="div">
         User
        </Typography>
        </Box>
        
        
        
       
     
      </Toolbar>
      
      <Table size="small">
        
      <Card sx={{ minWidth: 150 }}>
      <CardContent>
        <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
          Word of the Day
        </Typography>
        <Typography variant="h5" component="div">
          be{bull}nev{bull}o{bull}lent
        </Typography>
        <Typography sx={{ mb: 1.5 }} color="text.secondary">
          adjective
        </Typography>
        <Typography variant="body2">
          well meaning and kindly.
          <br />
          {'"a benevolent smile"'}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  
        
      </Table>
</div>
    
  );


}
export default BasicCard;

