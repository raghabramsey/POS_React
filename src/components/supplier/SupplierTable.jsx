


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";


import {
  loadAllSupllier,
  loadDeleteSupplier,
  loadSupplierByPage,
} from "../../redux/actions/suppliers/supplierAction";

import TextField from "@material-ui/core/TextField";

import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";

import TablePaging from "../Home/TablePaging";


const SupplierTable = () => {
  const dispatch = useDispatch();
  

  const { allSuppliers } = useSelector((state) => ({
    allSuppliers: state.allSuppliers,
  }));

  useEffect(() => {
    dispatch(loadAllSupllier());
  }, []);




  const [suppliers, setSuppliers] = useState([])
  const [data, setData] = React.useState({page:0, pageSize:5, totalPage:10, search:'' });



  useEffect(() => {
    dispatch(loadSupplierByPage(data.page+1, data.search));
  }, [data.page, data.search]);

  useEffect(() => {
    if (allSuppliers && allSuppliers.length > 0) {
      setSuppliers(allSuppliers);
      setData({...data, totalPage:allSuppliers[0].Total})
    }
  }, [allSuppliers]);


  const handleChangePage = (event, newPage) => {
    console.log('page new', newPage);
    setData({...data, page:newPage});
  };
 
 
  const deleteSupplier = async (supplierId) => {
    await dispatch(loadDeleteSupplier(supplierId));
    await dispatch(loadAllSupllier());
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
        
        <TableHead>
          <TableRow>
          <TableCell>Company Name</TableCell>
            <TableCell>First Name</TableCell>
            <TableCell>Last Name</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>VatNo</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Code</TableCell>
            <TableCell>Address</TableCell>
            <TableCell>City</TableCell>
            <TableCell>Country</TableCell>
            <TableCell>State</TableCell>
            <TableCell>Delete</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {allSuppliers.map((row) => (
            <TableRow key={row.SupplierId}>
             <TableCell>{row.CompanyName}</TableCell>
              <TableCell>{row.FirstName}</TableCell>
              <TableCell>{row.LastName}</TableCell>
              <TableCell>{row.Phone}</TableCell>
              <TableCell>{row.VatNo}</TableCell>
              <TableCell>{row.Email}</TableCell>
              <TableCell>{row.Code}</TableCell>
              <TableCell>{row.Address}</TableCell>
              <TableCell>{row.City}</TableCell>
              <TableCell>{row.Country}</TableCell>
              <TableCell>{row.State}</TableCell>
              <TableCell>
                <DeleteIcon
                  onClick={() => deleteSupplier(row.SupplierId)}
                ></DeleteIcon>
               </TableCell>
             
            </TableRow>
          ))}
        </TableBody>
        <TablePaging page={data.page} pageSize={data.pageSize} pageChange={handleChangePage} totalItem={data.totalPage} />
      </Table>
    </div>
  );
};

export default SupplierTable;