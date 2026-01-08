import React, {useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";


import {
  loadSalesReport
  
} from "../../redux/actions/Sales/SalesAction";
import moment from "moment";
const SalesReportTable = () => {
  const dispatch = useDispatch();

  const {  allSalesReport } = useSelector((state) => ({
    allSalesReport: state.allSalesReport,
  }));

  useEffect(() => {
    dispatch(loadSalesReport());
  }, []);

  const [date, setDate] = useState({
    toDate: moment().format('MM-DD-YYYY'),
    fromDate: moment().format('MM-DD-YYYY')
  })
  console.log('date',date.toDate);
  
  const updateReport = async(ev) => {
    await dispatch(loadSalesReport(date));
    
  }
  var container = {
    display: "flex",
    "flex-wrap": "wrap",
    "justify-content": "center",
  };
  var child = {
    flex: "1 1 150px",
    flex: "0 1 150px",
    margin: "5px",
  };
  var center = {
    display: "grid",
    "place-items": "center",
  };
  return (
    <div>
      <div style={container}>
        <div style={child}>
        <ListItemText primary="From Date" />
            <TextField
              type="date"
              id="outlined-basic"
              variant="outlined"
              name="ExpireDate"
              placeholder="YYYY-MM-DD"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;

                setDate((prevState) => {
                  return { ...prevState, fromDate: val };
                });
              }}
            />
        </div>
        <div style={child}>
        <ListItemText primary="TO Date" />
            <TextField
              type="date"
              id="outlined-basic"
              variant="outlined"
              name="ExpireDate"
              placeholder="YYYY-MM-DD"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;

                setDate((prevState) => {
                  return { ...prevState, tomDate: val };
                });
              }}
            />
        </div>
        <div style={center}>
          <Button
            variant="contained"
            color="primary"
            component="span"
            onClick={updateReport}
          >
            {" "}
            search{" "}
          </Button>
        </div>
      </div>
 
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Product Detail</TableCell>
            <TableCell>quantity</TableCell>
            <TableCell>selling pricr</TableCell>
            <TableCell>landing price</TableCell>
            <TableCell>total price</TableCell>
            <TableCell>profit</TableCell>
            
          </TableRow>
        </TableHead>
        <TableBody>
          {allSalesReport.map((row) => (
            <TableRow>
              <TableCell>{row.productdetail}</TableCell>
              <TableCell>{row.qunatity}</TableCell>
              <TableCell>{row.sellingprice}</TableCell>
              <TableCell>{row.landingprice}</TableCell>
              <TableCell>{row.price}</TableCell>
              
              <TableCell>{row.profit}</TableCell>
              
             
            
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
export default SalesReportTable;
