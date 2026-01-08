import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import {
  TableRow,
  TableCell,
  TableBody,
  Collapse,
  Box,
  Typography,
} from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";
import EditIcon from "@material-ui/icons/Edit";
import IconButton from "@material-ui/core/IconButton";
import KeyboardArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@material-ui/icons/KeyboardArrowUp";
var moment = require("moment");
const useRowStyles = makeStyles({
  root: {
    "& > *": {
      borderBottom: "unset",
    },
  },
});

const DamagedProductRow = ({ key, DamagedProduct }) => {
  const classes = useRowStyles();
  const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <TableRow className={classes.root} key={DamagedProduct.StockId}>
      <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        
        

        <TableCell align="right">{DamagedProduct.ProductDetail}</TableCell>
        <TableCell align="right">{DamagedProduct.Barcode}</TableCell>
        <TableCell align="right">{DamagedProduct.DamagedQUantity}</TableCell>
        <TableCell align="right">{DamagedProduct.ReturnQuantity?DamagedProduct.ReturnQuantity: 0 }</TableCell>
        <TableCell align="right">{DamagedProduct.Quantity}</TableCell>

      </TableRow>
      <TableRow>
      <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
        <Collapse in={open} timeout="auto" unmountOnExit>
          <Box margin={1}>
            <Typography variant="h6" gutterBottom component="div">
              Product Entry
            </Typography>
            <Table size="small" aria-label="purchases">
              <TableHead>
                <TableRow>
                  <TableCell>SupplierName</TableCell>
                  
                  <TableCell>Quantity</TableCell>
                  
                  <TableCell align="right">Time Left</TableCell>
               

                  <TableCell align="right">Paid Amount</TableCell>
                  <TableCell align="right">Due Amount</TableCell>
                  <TableCell align="right">Total Amount</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {DamagedProduct.ProductEntry &&
                  DamagedProduct.ProductEntry.length > 0 &&
                  DamagedProduct.ProductEntry.map((stockRow) => (
                    <TableRow key={stockRow.ProductEntryId}>
                      <TableCell component="th" scope="row">
                        {stockRow.companyname}
                      </TableCell>

                      
                      <TableCell>{stockRow.quantity}</TableCell>
                      
                     
                      <TableCell>{moment(stockRow.expiredate).from(stockRow.manufacturedate)}</TableCell>
                    
                      <TableCell align="right">
                        {stockRow.paidamount}
                      </TableCell>
                      <TableCell align="right">
                        {stockRow.dueamount}
                      </TableCell>
                      <TableCell align="right">
                        {stockRow.totalamount}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </Box>
        </Collapse>
      </TableCell>
    </TableRow>
    </React.Fragment>
      
    
  );
};
export default DamagedProductRow;
