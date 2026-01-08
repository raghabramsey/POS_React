import React, { useEffect, useState } from "react";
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
import TextField from "@material-ui/core/TextField";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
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

const DiscountAnalysisRow = ({ discount , discountProduct }) => {
  const classes = useRowStyles();
  const [productDiscount, setproductDiscount] = useState()
  const [productDetailDiscount, setproductDetailDiscount] = useState(0)

  const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <TableRow className={classes.root} key={discount.ProductId}>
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
          {discount.ProductName}
        </TableCell>

        <TableCell align="right">{discount.Quantity}</TableCell>
       
        <TableCell align="right">
          {discount.ProfitMargin ? discount.ProfitMargin.toFixed(2) : null}
        </TableCell>
        <TableCell align="right">
          {discount.SoldQuantity ? discount.SoldQuantity : 0}
        </TableCell>
        <TableCell align="right">{discount.RefundedQuantity}</TableCell>
        
     
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box margin={1}>
              <Typography variant="h6" gutterBottom component="div">
                Stock Detail
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableCell>Product Detail</TableCell>
                  <TableCell>Qty</TableCell>
                  <TableCell align="right">Landing Price</TableCell>
                  <TableCell align="right">Selling Price</TableCell>

                  <TableCell align="right">Profit Margin</TableCell>
                  <TableCell align="right">Sold Qty</TableCell>
                  <TableCell align="right">Refunded Qty</TableCell>
       
              
                </TableHead>
                <TableBody>
                  {discount.StockDetails &&
                    discount.StockDetails.length > 0 &&
                    discount.StockDetails.map((stockDetailRow) => (
                      <TableRow key={stockDetailRow.ProductDetailId}>
                        <TableCell>{stockDetailRow.ProductDetail}</TableCell>
                        <TableCell>{stockDetailRow.Quantity}</TableCell>
                        <TableCell align="right">
                          {stockDetailRow.LandingPrice}
                        </TableCell>
                        <TableCell align="right">
                          {stockDetailRow.SellingPrice}
                        </TableCell>
                        <TableCell align="right">
                          {stockDetailRow.ProfitMargin
                            ? stockDetailRow.ProfitMargin.toFixed(2)
                            : null}
                        </TableCell>
                        <TableCell align="right">
                          {stockDetailRow.SoldQuantity
                            ? stockDetailRow.SoldQuantity
                            : 0}
                        </TableCell>
                        <TableCell align="right">
                          {stockDetailRow.RefundedQuantity}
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

export default DiscountAnalysisRow;
