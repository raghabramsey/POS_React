import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import Button from "@material-ui/core/Button";

import { lighten, makeStyles } from "@material-ui/core/styles";
import PropTypes from "prop-types";
import TableSortLabel from "@material-ui/core/TableSortLabel";
import { loadDiscountProductByPage, loadDeleteDiscount } from "../../redux/actions/discount/discountAction";
import { loadAllProduct } from "../../redux/actions/products/productActions";
import { loadAllDiscountCategory } from "../../redux/actions/discount/discountCategoryAction";
import { loadPostProductDiscount } from "../../redux/actions/discount/discountAction";
import TablePaging from "../Home/TablePaging";
import "../css/table.css";
var moment = require("moment");

const headCells = [
  {
    id: "productname",
    numeric: false,
    disablePadding: false,
    label: "Product Name",
  },


  {
    id: "profitmargin",
    numeric: false,
    disablePadding: false,
    label: "Profit Margin",
  },
  {
    id: "discountpercentage",
    numeric: false,
    disablePadding: false,
    label: "Discount Percentage",
  },
  { id: "delete", numeric: false, disablePadding: false, label: "Delete" },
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

const DiscountProduct = () => {
  const dispatch = useDispatch();

  const { allDiscountCategory, allDiscountProduct, allProducts } = useSelector(
    (state) => ({
      allDiscountCategory: state.allDiscountCategory,
      allDiscountProduct: state.allDiscountProduct,
      allProducts: state.allProducts,
    })
  );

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

  console.log("allProductEntry", allDiscountCategory);

  const classes = useStyles();
  const [discountCategory, setdiscountCategory] = useState([]);
  const [done, setdone] = useState(0)
  const [discountProduct, setdiscountProduct] = useState([]);
  const [product, setproduct] = useState([]);
  const [discountCategoryId, setdiscountCategoryId] = useState();
  const [data, setData] = useState({ page: 0, pageSize: 5, totalPage: 10 });
  const initalProductDiscount = {
    ProductId: "",
    DiscountCategoryId: "",
    DiscountCategoryName: "",
    DiscountPercent: 0,
  };
  const [productDiscount, setproductDiscount] = useState(initalProductDiscount);

  useEffect(() => {
    dispatch(loadAllDiscountCategory());
    dispatch(loadAllProduct());
  }, []);
  useEffect(() => {
    dispatch(
      loadDiscountProductByPage(
        discountCategoryId,
        data.page + 1,
        data.search,
        data.order,
        data.orderBy
      )
    );
  }, [discountCategoryId, data.page, data.search, data.order, data.orderBy, done]);

  useEffect(() => {
    if (allDiscountCategory && allDiscountCategory.length > 0) {
      setdiscountCategory(allDiscountCategory);
    }
  }, [allDiscountCategory]);
  useEffect(() => {
    if (allProducts && allProducts.length > 0) {
      setproduct(allProducts);
    }
  }, [allProducts]);

  useEffect(() => {
    if (allDiscountProduct && allDiscountProduct.length > 0) {
      setdiscountProduct(allDiscountProduct);
      setData({ ...data, totalPage: allDiscountProduct[0].Total });
    } else {
      setproductDiscount({ ...productDiscount, DiscountCategoryName: null });
    }
  }, [allDiscountProduct]);

  const handleChangePage = (event, newPage) => {
    console.log("page new", newPage);
    setData({ ...data, page: newPage });
  };

  const handleRequestSort = (event, property) => {
    const isAsc = data.orderBy === property && data.order === "asc";

    setData({ ...data, order: isAsc ? "desc" : "asc", orderBy: property });
    console.log("propperty", data.order, data.orderBy);
  };

  const postProductDiscount = async (ev) => {
    let body = {
      ProductId: productDiscount.ProductId,
      DiscountPercent: parseInt(productDiscount.DiscountProductPercent),
      DiscountCategoryId: productDiscount.DiscountCategoryId,
    };
    console.log("body", body);
   await  dispatch(loadPostProductDiscount(productDiscount));
   setdone(1)
    alert("Discount Product Posted");
  };

  const deleteDiscount = async (discountId) => {
    console.log("discountId",discountId)
    await dispatch(loadDeleteDiscount(discountId));
    setdone(1)
    // dispatch(loadAllProductEntries());
  };

  var container = {
    display: "flex",
    padding: 10,
  };
  var child = {
    padding: 3,
  };
  //   const deleteProductEntry = async (productDetailId) => {
  //     await dispatch(loadDeleteProductEntry(productDetailId));
  //     // dispatch(loadAllProductEntries());
  //   };
  return (
    <div>
      <div>
        <div style={child}>
          <Autocomplete
            id="combo-box-demo"
            name="DiscountCategoryId"
            options={discountCategory}
            size="small"
            onChange={(e, newValue) => {
              if (newValue) {
                const val = newValue.DiscountCategoryId;
                const name= newValue.DiscountCategoryName;

                setdiscountCategoryId(val);
                setproductDiscount((prevState) => {
                  return { ...prevState, DiscountCategoryId: val, DiscountCategoryName: name };
                });
              } else {
                setdiscountCategory(allDiscountCategory);
              }
            }}
            getOptionLabel={(option) => `${option.DiscountCategoryName}`}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Discount Category"
                variant="outlined"
              />
            )}
          />
        </div>
        <div style={child}>
          <Autocomplete
            id="combo-box-demo"
            name="ProductId"
            options={product}
            size="small"
            onChange={(e, newValue) => {
              if (newValue) {
                const val = newValue.ProductId;

                setproductDiscount((prevState) => {
                  return { ...prevState, ProductId: val };
                });
              } else {
                setproduct(product);
              }
            }}
            getOptionLabel={(option) => option.ProductName}
            style={{ width: 300 }}
            renderInput={(params) => (
              <TextField {...params} label="Product" variant="outlined" />
            )}
          />
        </div>
        <div style={child}>
          <TextField
            type="number"
            id="outlined-basic"
            variant="outlined"
            label="Discount Percent"
            size="small"
            name="DiscountPercent"
            onChange={(e) => {
              const val = e.target.value;

              setproductDiscount((prevState) => {
                return { ...prevState, DiscountPercent: val };
              });
            }}
          />
        </div>
        <div style={child}>
          <Button
            variant="contained"
            color="primary"
            component="span"
            onClick={postProductDiscount}
          >
            {" "}
            Done{" "}
          </Button>
        </div>
      </div>

      {productDiscount.DiscountCategoryName ? (
        <div>
          <Toolbar>
            <Typography variant="h6" id="tableTitle" component="div">
              Product Discount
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
          <Table size="small">
            <EnhancedTableHead
              classes={classes}
              order={data.order}
              orderBy={data.orderBy}
              onRequestSort={handleRequestSort}
            />
            <TableBody>
              {discountProduct.map((row) => (
                <TableRow key={row.ProductId}>
                  <TableCell component="th" scope="row">
                    {row.ProductName}
                  </TableCell>

                  <TableCell align="right">
                    {row.ProfitMargin ? row.ProfitMargin.toFixed(2) : null}
                  </TableCell>
                  
                  <TableCell align="center">{row.DiscountPercentage}</TableCell>
                  <TableCell>
                    <DeleteIcon
                      onClick={() => deleteDiscount(row.DiscountId)}
                    ></DeleteIcon>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TablePaging
              className="no-paging"
              page={data.page}
              pageSize={data.pageSize}
              pageChange={handleChangePage}
              totalItem={data.totalPage}
            />
          </Table>
        </div>
      ) : (
        <div>
          {" "}
          <h2>No data to display</h2>{" "}
        </div>
      )}
    </div>
  );
};
export default DiscountProduct;
