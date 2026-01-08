


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";




import {loadAllPurchaseReturnByPage} from "../../redux/actions/DamagedProduct/damagedProductAction"

import TextField from "@material-ui/core/TextField";

import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";

import TablePaging from "../Home/TablePaging";
var moment = require("moment");

const PurchaseReturn = () => {
  const dispatch = useDispatch();
  

  const { allPurchaseReturn } = useSelector((state) => ({
    allPurchaseReturn: state.allPurchaseReturn,
  }));

  useEffect(() => {
    dispatch(loadAllPurchaseReturnByPage());
  }, []);




  const [PurchaseReturn, setPurchaseReturn] = useState([])
  const [data, setData] = React.useState({page:0, pageSize:5, totalPage:10, search:'' });



  useEffect(() => {
    dispatch(loadAllPurchaseReturnByPage(data.page+1, data.search));
  }, [data.page, data.search]);

  useEffect(() => {
    if (allPurchaseReturn && allPurchaseReturn.length > 0) {
      setPurchaseReturn(allPurchaseReturn);
      setData({...data, totalPage:allPurchaseReturn[0].Total})
    }
  }, [allPurchaseReturn]);


  const handleChangePage = (event, newPage) => {
    console.log('page new', newPage);
    setData({...data, page:newPage});
  };
 


  return (
    <div>
        <Toolbar>
        <Typography variant="h6" id="tableTitle" component="div">
         Purchase Return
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
          <TableCell>ProductDetail</TableCell>            
            <TableCell>Barcode</TableCell>
            <TableCell>ReturnQuantity</TableCell>
            
            <TableCell>DateCreated</TableCell>
            <TableCell>DateModified</TableCell>
            
          </TableRow>
        </TableHead>
        <TableBody>
          {allPurchaseReturn.map((row) => (
            <TableRow key={row.PurchaseReturnId}>
            
             <TableCell>{row.ProductDetail}</TableCell>
              <TableCell>{row.Barcode}</TableCell>
              <TableCell>{row.ReturnQuantity}</TableCell>
              
              
              
              <TableCell align="left">
            {" "}
            {row.DateCreated
              ? moment(row.DateCreated).format("Do MMM YYYY")
              : null}
          </TableCell>
              
              
          <TableCell align="left">
            {" "}
            {row.DateModified
              ? moment(row.DateModified).format("Do MMM YYYY")
              : null}
          </TableCell>
             
            </TableRow>
          ))}
        </TableBody>
        <TablePaging page={data.page} pageSize={data.pageSize} pageChange={handleChangePage} totalItem={data.totalPage} />
      </Table>
    </div>
  );
};

export default PurchaseReturn;