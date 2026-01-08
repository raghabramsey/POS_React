import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import { lighten, makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import PropTypes from "prop-types";
import TableSortLabel from "@material-ui/core/TableSortLabel";

import {
  loadAllDiscountCategory,
  loadSelectedDiscountCategory,
} from "../../redux/actions/discount/discountCategoryAction";
import {
  loadDiscountAnalysisByPage,
  loadPostDiscount,
  loadDiscountAnalysisCategoryByPage,
} from "../../redux/actions/discount/discountAction";
import { loadAllCategory } from "../../redux/actions/category/categoryActions";
import DiscountAnalysisCategoryRow from "./DiscountAnalysisCategoryRow";
import DiscountAnalysisRow from "./DiscountAnalysisRow";
import TablePaging from "../Home/TablePaging";
import DiscountProductTable from "../DiscountProductDetail/DiscountProductTable";
import DiscountProductDetailTable from "../DiscountProductDetail/DiscountProductDetailTable";
var moment = require("moment");

const headCells = [
  {},
  {
    id: "productname",
    numeric: false,
    disablePadding: false,
    label: "Product Name",
  },

  { id: "quantity", numeric: true, disablePadding: false, label: "Qty" },
 
  {
    id: "profitmargin",
    numeric: true,
    disablePadding: false,
    label: "Profit Margin",
  },
  {
    id: "soldquantity",
    numeric: true,
    disablePadding: false,
    label: "Sold Qty",
  },
  {
    id: "refundedquantity",
    numeric: true,
    disablePadding: false,
    label: "Refunded Qty",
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

const DiscountCategoryTable = () => {
  const { allDiscountAnalysis, allDiscountCategory, allCategory } = useSelector(
    (state) => ({
      allDiscountAnalysis: state.allDiscountAnalysis,
      allDiscountCategory: state.allDiscountCategory,

      allCategory: state.allCategory,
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

  const dispatch = useDispatch();
  const classes = useStyles();
  const [discountAnalysis, setDiscountAnalysis] = useState([]);
  const [discountAnalysisCategory, setDiscountAnalysisCategory] = useState([]);
  const [category, setCategory] = useState([]);
  const [done, setdone] = useState();
  console.log("alldiscount", discountAnalysis);
  const [discountItem, setDiscountItem] = useState({
    DiscountCategoryId: "",
    ProductId: "",
    CategoryId: "",
    ProductDetailId: "",
    ProductCategoryId: "",
    DiscountType: null,
    ProductDetailId: "",
    DiscountPercent: 0,
  });
  const [data, setData] = React.useState({
    page: 0,
    pageSize: 5,
    totalPage: 10,
    search: "",
    order: "desc",
    orderBy: "datecreated",
  });

  const [discountCategory, setDiscountCategory] = useState([]);
  useEffect(() => {
    dispatch(
      loadDiscountAnalysisByPage(
        data.page + 1,
        data.search,
        data.order,
        data.orderBy
      )
    );
  }, [data.page, data.search, data.order, data.orderBy]);

  useEffect(() => {
    if (allDiscountAnalysis && allDiscountAnalysis.length > 0) {
      setDiscountAnalysis(allDiscountAnalysis);
      setData({ ...data, totalPage: allDiscountAnalysis[0].Total });
    }
  }, [allDiscountAnalysis]);

  useEffect(async () => {
    if (allCategory && allCategory.length > 0) {
      await setCategory(allCategory);
    }
  }, [allCategory]);

  useEffect(() => {
    dispatch(loadAllDiscountCategory());
    dispatch(loadAllCategory());
  }, []);

  useEffect(() => {
    if (allDiscountCategory && allDiscountCategory.length > 0) {
      setDiscountCategory(allDiscountCategory);
    }
  }, [allDiscountCategory]);

  const handleRequestSort = (event, property) => {
    const isAsc = data.orderBy === property && data.order === "asc";

    setData({ ...data, order: isAsc ? "desc" : "asc", orderBy: property });
    console.log("propperty", data.order, data.orderBy);
  };

  const handleChangePage = (event, newPage) => {
    console.log("page new", newPage);
    setData({ ...data, page: newPage });
  };

  //   const discountProduct =  (productId, discountProductPercent, discountId) => {
  //    if(productId && discountProductPercent){
  //     let body ={
  //       CategoryId: discountItem.CategoryId,
  //       ProductId: productId,
  //       DiscountPercent: parseInt(discountProductPercent),
  //       DiscountCategoryId: discountItem.DiscountCategoryId
  //     }
  //     setdone(productId)

  //     console.log("delete",discountProductPercent);

  //      if(discountId){
  //       dispatch(loadPostDiscount(body, discountId));
  //      }
  //      else{
  //       dispatch(loadPostDiscount(body));
  //      }
  //     alert("posted the discount");
  //    }

  //     // dispatch( loadProductDetailsByPage(data.page+1, data.search, data.order, data.orderBy));
  //   };

  // const discountProductDetail = (productId, productDetailId, discountProductPercent, discountId) => {
  //   if(productId && discountProductPercent){
  //    let body ={
  //      CategoryId: discountItem.CategoryId,
  //      ProductId: productId,
  //      ProductDetailId : productDetailId,
  //      DiscountPercent: parseInt(discountProductPercent),
  //      DiscountCategoryId: discountItem.DiscountCategoryId
  //    }
  //    setdone(productId)

  //    console.log("delete",discountProductPercent);

  //     if(discountId){
  //      dispatch(loadPostDiscount(body, discountId));
  //     }
  //     else{
  //      dispatch(loadPostDiscount(body));
  //     }
  //    alert("posted the discount");
  //   }

  //    // dispatch( loadProductDetailsByPage(data.page+1, data.search, data.order, data.orderBy));
  //  };

  // const handleChangeRowsPerPage = (event) => {
  //   setPageSize(parseInt(event.target.value));
  //   setPage(0);
  // };
  var child = {
    padding: 25,
  };
  console.log("discount data", discountItem);
  return (
    <div>
      <div
        style={{ margin: "20px 10px", display: "flex", flexDirection: "row" }}
      >
        <form style={{ width: "45%", marginRight: "10px" }}>
          <DiscountProductTable></DiscountProductTable>
        </form>
        <div className="m-bill-list" style={{ width: "50%" }}>
          <div style={child}>
            <h3></h3>
          </div>
          <Toolbar>
            <Typography variant="h6" id="tableTitle" component="div">
              Discount Editable Analysis
            </Typography>

            <Tooltip title="Filter list">
              <IconButton
                aria-label="filter list"
                onClick={() => {
                  setDiscountAnalysis(allDiscountAnalysis);
                }}
              >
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

          <TableContainer component={Paper}>
            <Table aria-label="collapsible table">
              <EnhancedTableHead
                classes={classes}
                order={data.order}
                orderBy={data.orderBy}
                onRequestSort={handleRequestSort}
              />

              <TableBody>
                {discountAnalysis.map((row) => (
                  <DiscountAnalysisRow discount={row} />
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
        </div>
      </div>
      <div>
        <DiscountProductDetailTable></DiscountProductDetailTable>
      </div>
    </div>
  );
};
export default DiscountCategoryTable;
