import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";


import {  loadAllCustomer, loadDeleteCustomer, loadCustomerByPage } from "../../redux/actions/customer/customerAction";

import TextField from "@material-ui/core/TextField";

import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";

import TablePaging from "../Home/TablePaging";

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';


const CustomerCategory = () => {
  const dispatch = useDispatch();
  
  const { allCustomer } = useSelector((state) => ({
    allCustomer: state.allCustomer,
  }));

  const [customer, setcustomer] = useState([])
  const [data, setData] = React.useState({page:0, pageSize:5, totalPage:10, search:'' });



  useEffect(() => {
    dispatch(loadCustomerByPage(data.page+1, data.search));
  }, [data.page, data.search]);

  useEffect(() => {
    if (allCustomer && allCustomer.length > 0) {
      setcustomer(allCustomer);
      setData({...data, totalPage:allCustomer[0].Total})
    }
  }, [allCustomer]);

  const bull = (
    <Box
      component="span"
      sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
    >
      •
    </Box>
  );
  const handleChangePage = (event, newPage) => {
    console.log('page new', newPage);
    setData({...data, page:newPage});
  };
 
  const deleteCustomer = async (customerId) => {
    await dispatch(loadDeleteCustomer(customerId));
    await dispatch(loadAllCustomer());
  };

  return (
    <div>
        <Toolbar>
        <Typography variant="h6" id="tableTitle" component="div">
         Customer
        </Typography>

        <Tooltip title="Filter list">
          <IconButton>
            <FilterListIcon />
          </IconButton>
        </Tooltip>
       
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="search"
          label="Search"
          size="small"
          onChange={(e) =>{
            const val= e.target.value;
            console.log("data",data)

            setData({...data, search:val});
          } }
        />
      </Toolbar>
      <Table size="small">
        <TableBody>
          {customer.map((row) => (

<Card sx={{ minWidth: 150 }}>
      <CardContent>
        <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
        {row.FirstName}
        </Typography>
        <Typography variant="h5" component="div">
        {row.LastName}
        </Typography>
        <Typography sx={{ mb: 1.5 }} color="text.secondary">
        {row.Address}
        </Typography>
        <Typography variant="body2">
        {row.Email}
          <br />
          {row.Phone}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => deleteCustomer(row.CustomerId)}>Delete
        </Button>
      </CardActions>
    </Card>
          ))}
        </TableBody>
        
        

        
        <TablePaging page={data.page} pageSize={data.pageSize} pageChange={handleChangePage} totalItem={data.totalPage} />
      </Table>
    </div>
  );
};

export default CustomerCategory;