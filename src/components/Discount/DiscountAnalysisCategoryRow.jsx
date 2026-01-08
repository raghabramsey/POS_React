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

const DiscountAnalysisCategoryRow = ({ discount , discountProduct, discountProductDetail }) => {
  const classes = useRowStyles();
  const [discountProductPercent, setdiscountProductPercent] = useState(discount.DiscountPercentage )
  const [productDetailDiscountPercent, setproductDetailDiscountPercent] = useState(discount.StockDetails.DiscountPercentage)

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
        <TableCell align="right">{discount.AvgSp}</TableCell>
        <TableCell align="right">
          {discount.ProfitMargin ? discount.ProfitMargin.toFixed(2) : null}
        </TableCell>
        <TableCell align="right">
          {discount.SoldQuantity ? discount.SoldQuantity : 0}
        </TableCell>
        <TableCell align="right">{discount.RefundedQuantity}</TableCell>
        <TableCell align="right">
          <form>
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="DiscountPercentage"
              size="small"
              value={discount? discountProductPercent ? discountProductPercent:  discount.DiscountPercentage : 0}

              onChange={async(e) => {
                const val = e.target.value;

               await setdiscountProductPercent(parseInt(val));
              }}
            />
          </form>
        </TableCell>
        <TableCell>
          <CheckCircleIcon
           onClick={() => discountProduct(discount.ProductId, discountProductPercent, discount.DiscountId)}
          ></CheckCircleIcon>
        </TableCell>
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
                  <TableCell align="right">Edit Discount %</TableCell>
                  <TableCell align="right">Done</TableCell>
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
                        <TableCell align="right">
                          <form>
                            <TextField
                              type="number"
                              id="outlined-basic"
                              variant="outlined"
                              name="Quantity"
                              size="small"
                              value={stockDetailRow.DiscountPercentage}
                              value={stockDetailRow?  productDetailDiscountPercent ? productDetailDiscountPercent:  stockDetailRow.DiscountPercentage : 0}
                              onChange={async(e) => {
                                const val = e.target.value;
                
                               await setproductDetailDiscountPercent(parseInt(val));
                              }}
                            />
                          </form>
                        </TableCell>

                        <TableCell>
          <CheckCircleIcon
           onClick={() => discountProductDetail(discount.ProductId, stockDetailRow.ProductDetailId, productDetailDiscountPercent, stockDetailRow.DiscountId)}
          ></CheckCircleIcon>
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

export default DiscountAnalysisCategoryRow;
