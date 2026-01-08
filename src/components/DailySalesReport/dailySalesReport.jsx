import React, {useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";

import {
  loadDailySalesReport
  
} from "../../redux/actions/dailySalesReport/dailySalesReportAction";

const DailySalesReportTable = () => {
  const dispatch = useDispatch();

  const {   allDailySalesReport } = useSelector((state) => ({
    allDailySalesReport: state.allDailySalesReport,
  }));

  const [dailySalesReport, setdailySalesReport] = useState([])

  useEffect(() => {
    dispatch(loadDailySalesReport());
   
    console.log("first",allDailySalesReport)
    
  }, []);

  useEffect(() => {
    if (allDailySalesReport && allDailySalesReport.length > 0) {
      setdailySalesReport(allDailySalesReport)
     
    }
    console.log("first",allDailySalesReport)
  }, [allDailySalesReport]);


  
  
  
  return (
    <div>
      
 
      <Table size="small">
        <TableHead>
          <TableRow>
          <TableCell>Product Name</TableCell>
            <TableCell>Product Detail</TableCell>
            <TableCell>Soldquantity</TableCell>
            <TableCell>Stock quantity</TableCell>
            <TableCell>selling price</TableCell>
            
            
            
          </TableRow>
        </TableHead>
        <TableBody>
          {dailySalesReport.map((row) => (
            <TableRow>
              <TableCell>{row.productname}</TableCell>
              <TableCell>{row.productdetail}</TableCell>
              <TableCell>{row.soldquantity}</TableCell>
              <TableCell>{row.stockquantity}</TableCell>
              <TableCell>{row.sellingprice}</TableCell>
              
              
              
             
            
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
export default DailySalesReportTable;
