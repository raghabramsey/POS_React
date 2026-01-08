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
import Button from "@material-ui/core/Button";
import IconButton from "@material-ui/core/IconButton";
import { lighten, makeStyles } from "@material-ui/core/styles";
import PropTypes from "prop-types";
import TableSortLabel from "@material-ui/core/TableSortLabel";
import {
  loadDiscountProductDetailByPage,
  loadPostProductDetailDiscount, loadDeleteDiscount
} from "../../redux/actions/discount/discountAction";
import { loadAllDiscountCategory } from "../../redux/actions/discount/discountCategoryAction";
import {
  loadAllProduct,
  loadProductDetails,
} from "../../redux/actions/products/productActions";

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
    id: "productdetail",
    numeric: false,
    disablePadding: false,
    label: "Product Detail",
  },

  { id: "quantity", numeric: false, disablePadding: false, label: "Quantity" },
  { id: "unit", numeric: false, disablePadding: false, label: "Unit" },

  {
    id: "soldquantity",
    numeric: false,
    disablePadding: false,
    label: "Sold Quantity",
  },
  {
    id: "refundedquantity",
    numeric: false,
    disablePadding: false,
    label: "Refunded Quantity",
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

const DiscountProductDetail = () => {
  const dispatch = useDispatch();

  const {
    allDiscountCategory,
    allDiscountProductDetail,
    allProducts,
    productDetails,
  } = useSelector((state) => ({
    allDiscountCategory: state.allDiscountCategory,
    allDiscountProductDetail: state.allDiscountProductDetail,
    allProducts: state.allProducts,
    productDetails: state.productDetails,
  }));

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

  const [discountProductDetail, setdiscountProductDetail] = useState([]);
  const [discountCategoryId, setdiscountCategoryId] = useState();
  const [product, setproduct] = useState([]);
  const [productDetail, setproductDetail] = useState([]);
  const [data, setData] = useState({ page: 0, pageSize: 5, totalPage: 10 });
  const [done, setdone] = useState(0)
  const initalProductDetailDiscount = {
    ProductId: "",
    ProductDetailId: "",
    DiscountCategoryId: "",
    DiscountPercent: 0,
    DiscountCategoryName: "",
  };
  const [productDetailDiscount, setproductDetailDiscount] = useState(
    initalProductDetailDiscount
  );

  useEffect(() => {
    dispatch(loadAllDiscountCategory());
    dispatch(loadAllProduct());
    dispatch(loadProductDetails());
  }, []);
  useEffect(() => {
    dispatch(
      loadDiscountProductDetailByPage(
        discountCategoryId,
        data.page + 1,
        data.search,
        data.order,
        data.orderBy
      )
    );
  }, [discountCategoryId, data.page, data.search, data.order, data.orderBy,done]);

  console.log("allDiscountCategory", allDiscountCategory);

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
    if (productDetails && productDetails.length > 0) {
      setproductDetail(productDetails);
    }
  }, [productDetails]);

  useEffect(() => {
    if (allDiscountProductDetail && allDiscountProductDetail.length > 0) {
      console.log("allDiscountProductDetail", allDiscountProductDetail)
      setdiscountProductDetail(allDiscountProductDetail);
      setData({ ...data, totalPage: allDiscountProductDetail[0].Total });
    }
    else{
      setproductDetailDiscount({...productDetailDiscount, DiscountCategoryName: null})
    }
  }, [allDiscountProductDetail]);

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
      ProductId: productDetailDiscount.ProductId,
      ProductDetailId: productDetailDiscount.ProductDetailId,
      DiscountPercent: parseInt(productDetailDiscount.DiscountProductPercent),
      DiscountCategoryId: productDetailDiscount.DiscountCategoryId,
      
    };
    console.log("body", body);
    await dispatch(loadPostProductDetailDiscount(productDetailDiscount));
    setdiscountCategoryId("val");
    alert("Discount Product Posted");
  };

  var container = {
    display: "flex",
    padding: 10,
  };
  var child = {
    flex: 1,
  };

    const deleteDiscount = async (discountId) => {
      console.log("discountId",discountId)
      await dispatch(loadDeleteDiscount(discountId));
      setdone(1)
      // dispatch(loadAllProductEntries());
    };
  return (
    <div>
      <div style={container}>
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
            setproductDetailDiscount({
              ...productDetailDiscount,
              DiscountCategoryId: val, DiscountCategoryName: name
            });
          } else {
            setdiscountCategory(allDiscountCategory);
          }
        }}
        getOptionLabel={(option) => `${option.DiscountCategoryName}`}
        renderInput={(params) => (
          <TextField {...params} label="Discount Category" variant="outlined" />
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
                const filterProductDetail = productDetails.filter((json) => {
                  return json.ProductId == val;
                });

                setproductDetailDiscount((prevState) => {
                  return { ...prevState, ProductId: val };
                });
                setproductDetail(filterProductDetail[0].ProductDetail);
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
          <Autocomplete
            id="combo-box-demo"
            name="productDetailId"
            options={productDetail}
            size="small"
           
            onChange={(e, newValue) => {
              if (newValue) {
                const val = newValue.ProductDetailId;
                setproductDetailDiscount((prevState) => {
                  return { ...prevState, ProductDetailId: val };
                });
              } else {
               
                setproductDetail(productDetails[0].ProductDetail);
              }
            }}
            getOptionLabel={(option) => option.ProductDetail}
            style={{ width: 300 }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="product detail"
                variant="outlined"
              />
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

              setproductDetailDiscount((prevState) => {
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

      
   {productDetailDiscount.DiscountCategoryName ? <div>
    <Toolbar>
        <Typography variant="h6" id="tableTitle" component="div">
          Product Detail Discount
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
          {discountProductDetail.map((row) => (
            <TableRow key={row.StockId}>
              <TableCell>{row.ProductName}</TableCell>
              <TableCell>{row.ProductDetail}</TableCell>

              <TableCell>{row.Quantity}</TableCell>
              <TableCell>{row.Unit}</TableCell>

              <TableCell>{row.SoldQuantity}</TableCell>
              <TableCell>{row.RefundedQuantity}</TableCell>
              <TableCell>{row.ProfitMargin.toFixed(2)}</TableCell>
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
   </div>: <div> <h2>No data to display</h2> </div>}
    </div>
  );
};
export default DiscountProductDetail;
