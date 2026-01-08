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

const StockRow = ({ key, stock, deleteStock }) => {
  const classes = useRowStyles();
  const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <TableRow className={classes.root} key={stock.StockId}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          {stock.ProductName}
        </TableCell>

        <TableCell align="right">{stock.ProductDetail}</TableCell>
        <TableCell align="right">{stock.Quantity}</TableCell>

        <TableCell align="right">{stock.SellingPrice}</TableCell>
        <TableCell align="right">{stock.LandingPrice}</TableCell>
       
        <TableCell align="right">{stock.ProfitMargin}</TableCell>
        <TableCell align="right">{stock.RefundedQuantity}</TableCell>
        <TableCell align="right">{stock.SoldQuantity}</TableCell>
        <TableCell align="right">{stock.DamagedQuantity}</TableCell>
        

        <TableCell align="right">
          {" "}
          {stock.DateCreated
            ? moment(stock.DateCreated).format("Do MMM YYYY")
            : null}
        </TableCell>
        <TableCell align="right">
          {" "}
          {stock.DateModified
            ? moment(stock.DateModified).format("Do MMM YYYY")
            : null}
        </TableCell>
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
                    <TableCell>Batch Number</TableCell>
                    <TableCell>Quantity</TableCell>
                    <TableCell>SoldQuantity</TableCell>
                    <TableCell align="right">Time Left</TableCell>
                 

                    <TableCell align="right">Paid Amount</TableCell>
                    <TableCell align="right">Due Amount</TableCell>
                    <TableCell align="right">Total Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {stock.ProductEntry &&
                    stock.ProductEntry.length > 0 &&
                    stock.ProductEntry.map((stockRow) => (
                      <TableRow key={stockRow.ProductEntryId}>
                        <TableCell component="th" scope="row">
                          {stockRow.SupplierName}
                        </TableCell>

                        <TableCell>{stockRow.BatchNumber}</TableCell>
                        <TableCell>{stockRow.Quantity}</TableCell>
                        <TableCell>{stockRow.SoldQuantity}</TableCell>
                       
                        <TableCell>{moment(stockRow.ExpireDate).from(stockRow.ManufactureDate)}</TableCell>
                      
                        <TableCell align="right">
                          {stockRow.PaidAmount}
                        </TableCell>
                        <TableCell align="right">
                          {stockRow.DueAmount}
                        </TableCell>
                        <TableCell align="right">
                          {stockRow.TotalAmount}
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
export default StockRow;
