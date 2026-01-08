import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import { lighten, makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import ProductRow from "./ProductRow";
import PropTypes from "prop-types";
import TableSortLabel from "@material-ui/core/TableSortLabel";

import {
  loadProductDetails,
  loadDeleteProduct,
  loadAllProduct,
  loadProductDetailsByPage,
  loadDeleteProductDetail
} from "../../redux/actions/products/productActions";
import TablePaging from "../Home/TablePaging";

const headCells = [
  {},
  {
    id: "productname",
    numeric: false,
    disablePadding: true,
    label: "Product Name",
  },
  {
    id: "categoryname",
    numeric: true,
    disablePadding: false,
    label: "Category Category",
  },
  {
    id: "discription",
    numeric: true,
    disablePadding: false,
    label: "Description",
  },
  { id: "brand", numeric: true, disablePadding: false, label: "Brand" },
  {
    id: "datecreated",
    numeric: false,
    disablePadding: false,
    label: "Date Created",
  },
  {
    id: "delete",
    numeric: true,
    disablePadding: false,
    label: "Delete",
  },
];
function EnhancedTableHead(props) {
  const { classes, order, orderBy, onRequestSort } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };
  console.log("order", order, orderBy);

  return (
    <TableHead>
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? "right" : "left"}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : "asc"}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <span className={classes.visuallyHidden}>
                  {order === "desc" ? "sorted descending" : "sorted ascending"}
                </span>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  //   classes: PropTypes.object.isRequired,
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  //   onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(["asc", "desc"]).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};

const ProductTable = () => {
  const useStyles = makeStyles((theme) => ({
    root: {
      width: "100%",
    },
    paper: {
      width: "100%",
      marginBottom: theme.spacing(2),
    },
    table: {
      minWidth: 750,
    },
    visuallyHidden: {
      border: 0,
      clip: "rect(0 0 0 0)",
      height: 1,
      margin: -1,
      overflow: "hidden",
      padding: 0,
      position: "absolute",
      top: 20,
      width: 1,
    },
  }));

  const [productDetail, setproductDetail] = useState([]);
  const [data, setData] = React.useState({
    page: 0,
    pageSize: 5,
    totalPage: 10,
    search: "",
    order: "desc",
    orderBy: "datecreated",
  });

  const dispatch = useDispatch();
  const classes = useStyles();

  const { productDetails } = useSelector((state) => ({
    productDetails: state.productDetails,
  }));

  useEffect(() => {
    dispatch(
      loadProductDetailsByPage(data.page+1, data.search, data.order, data.orderBy)
    );
  }, [data.page, data.search, data.order, data.orderBy]);

  useEffect(() => {
    if (productDetails && productDetails.length > 0) {
      setproductDetail(productDetails);
      setData({ ...data, totalPage: productDetails[0].Total });
    }
  }, [productDetails]);

  const handleChangePage = (event, newPage) => {
    console.log("page new", newPage);
    setData({ ...data, page: newPage });
  };
  const handleRequestSort = (event, property) => {
    const isAsc = data.orderBy === property && data.order === "asc";

    setData({ ...data, order: isAsc ? "desc" : "asc", orderBy: property });
    console.log("propperty", data.order, data.orderBy);
  };

  const deleteProduct = async (productid) => {
    console.log("delete", productid);
    await dispatch(loadDeleteProduct(productid));
 
    dispatch( loadProductDetailsByPage(data.page+1, data.search, data.order, data.orderBy));
  };
  const deleteProductDetail = async (productDetailId) => {
    console.log("delete", productDetailId);
    await dispatch(loadDeleteProductDetail(productDetailId));
    
    dispatch( loadProductDetailsByPage(data.page+1, data.search, data.order, data.orderBy));
  };



  return (
    <TableContainer component={Paper}>
      <Toolbar>
        <Typography variant="h6" id="tableTitle" component="div">
          Product Detail Item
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
          onChange={(e) => {
            const val = e.target.value;
            console.log("data", data);

            setData({ ...data, search: val });
          }}
        />
      </Toolbar>
      <Table aria-label="collapsible table">
        <EnhancedTableHead
          classes={classes}
          order={data.order}
          orderBy={data.orderBy}
          onRequestSort={handleRequestSort}
        />
        <TableBody>
          {productDetail.map((row) => (
            <ProductRow
              key={row.name}
              product={row}
              deleteProduct={deleteProduct}
              deleteProductDetail= {deleteProductDetail}
            />
          ))}
        </TableBody>
        <TablePaging
          page={data.page}
          pageSize={data.pageSize}
          pageChange={handleChangePage}
          totalItem={data.totalPage}
        />
      </Table>
    </TableContainer>
  );
};

export default ProductTable;
