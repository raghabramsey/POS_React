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

const ProductRow = ({ key, product, deleteProduct, deleteProductDetail }) => {
  const classes = useRowStyles();

  const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <TableRow className={classes.root} key={product.ProductId}>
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
          {product.ProductName}
        </TableCell>

        <TableCell align="right">{product.CategoryName}</TableCell>
        <TableCell align="right">{product.Description}</TableCell>
        <TableCell align="right">{product.Brand}</TableCell>

        <TableCell align="right">
          <TableCell align="right">
            {" "}
            {product.DateCreated
              ? moment(product.DateCreated).format("Do MMM YYYY")
              : null}
          </TableCell>
        </TableCell>
        <TableCell align="right">
          <DeleteIcon
            onClick={() => deleteProduct(product.ProductId)}
          ></DeleteIcon>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box margin={1}>
              <Typography variant="h6" gutterBottom component="div">
                Product Detail
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell>Product Detail</TableCell>
                    <TableCell>Barcode</TableCell>
                    <TableCell>Color</TableCell>
                    <TableCell align="right">Size</TableCell>
                    <TableCell align="right">Unit</TableCell>
                    <TableCell align="right">Quantity</TableCell>
                    <TableCell align="right">Batch Number</TableCell>
                    <TableCell align="right">Date Created</TableCell>
                    <TableCell align="right">Delete</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {product.ProductDetail &&
                    product.ProductDetail.length > 0 &&
                    product.ProductDetail.map((productDetail) => (
                      <TableRow key={productDetail.ProductDetailId}>
                        <TableCell component="th" scope="row">
                          {productDetail.ProductDetail}
                        </TableCell>

                        <TableCell>{productDetail.Barcode}</TableCell>
                        <TableCell>{productDetail.Color}</TableCell>
                        <TableCell align="right">{productDetail.Size}</TableCell>
                        <TableCell align="right">{productDetail.Unit}</TableCell>
                        <TableCell align="right">
                          {productDetail.Quantity}
                        </TableCell>
                        <TableCell align="right">
                          {productDetail.BatchNumber}
                        </TableCell>

                        <TableCell align="right">
                          {" "}
                          {product.DateCreated
                            ? moment(productDetail.DateCreated).format("Do MMM YYYY")
                            : null}
                        </TableCell>
                        <TableCell align="right">
                          <DeleteIcon
                           onClick={() => deleteProductDetail(productDetail.ProductDetailId)}
                           ></DeleteIcon>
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

export default ProductRow;
