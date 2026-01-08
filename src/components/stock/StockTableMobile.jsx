import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import {
  loadAllStock,
  loadStockByPage,
} from "../../redux/actions/stock/stockActions";
import { loadProductDetails } from "../../redux/actions/products/productActions";
import StockRow from "./StockRow";
import TablePaging from "../Home/TablePaging";
import { lighten, makeStyles } from "@material-ui/core/styles";
import PropTypes from "prop-types";
import TableSortLabel from "@material-ui/core/TableSortLabel";

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';

const headCells = [
  {},
  {
    id: "productname",
    numeric: true,
    disablePadding: false,
    label: "Product Name",
  },
  {
    id: "productdetail",
    numeric: true,
    disablePadding: false,
    label: "Product Detail",
  },

  { id: "quantity", numeric: false, disablePadding: false, label: "Quantity" },


  
  
  {
    id: "marketprice",
    numeric: true,
    disablePadding: false,
    label: "Market Price",
  },
  {
    id: "landingprice",
    numeric: true,
    disablePadding: false,
    label: "Landing Price",
  },
  {
    id: "profitmargin",
    numeric: true,
    disablePadding: false,
    label: "Profit Margin",
  },
  {
    id: "returnedquantity",
    numeric: true,
    disablePadding: false,
    label: "Returned Quantity",
  },
  {
    id: "soldquantity",
    numeric: true,
    disablePadding: false,
    label: "Sold Quantity",
  },
  {
    id: "Damagedquantity",
    numeric: true,
    disablePadding: false,
    label: "Damaged Quantity",
  },
  {
    id: "dateCreated",
    numeric: true,
    disablePadding: false,
    label: "Date Created",
  },
  {
    id: "datemodified",
    numeric: false,
    disablePadding: false,
    label: "Date Modified",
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

const StockTableMobile = () => {
  const { allStocks } = useSelector((state) => ({
    allStocks: state.allStocks,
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



  const classes = useStyles();
  const dispatch = useDispatch();
  const [stock, setStock] = useState([]);
  const [data, setData] = useState({
    page: 0,
    pageSize: 5,
    totalPage: 10,
    search: "",
  });

  useEffect(() => {
    console.log("search", data.search);
    dispatch(loadStockByPage(data.page+1, data.search, data.order, data.orderBy));
  }, [data.page, data.search, data.order, data.orderBy]);

  useEffect(() => {
    if (allStocks && allStocks.length > 0) {
      setStock(allStocks);
      setData({ ...data, totalPage: allStocks[0].Total });
    }
  }, [allStocks]);

  useEffect(() => {
    dispatch(loadStockByPage(data.page + 1, data.search));
  }, [data.page, data.search]);

  const handleChangePage = (event, newPage, property) => {
    console.log("page new", newPage);
    // setData({ ...data, page: newPage });
    const isAsc = data.orderBy === property && data.order === "asc";

    setData({ ...data, order: isAsc ? "desc" : "asc", orderBy: property,page: newPage });
  };

  const handleRequestSort = (event, property) => {
    const isAsc = data.orderBy === property && data.order === "asc";

    setData({ ...data, order: isAsc ? "desc" : "asc", orderBy: property });
    console.log("propperty", data.order, data.orderBy);
  };

  var container = {
    display: "flec",
    "flex-wrap" : "wrap",
    "justify-content" : "center"
  };
  var child = {
    "flex": "1 0 150px",
    "Margin": "5px"
  };
  return (
    <div >
      <Toolbar>
        <Typography variant="h6" id="tableTitle" component="div">
          Stock Item
        </Typography>

        <Tooltip title="Filter list">
          <IconButton
            aria-label="filter list"
            onClick={() => {
              setStock(allStocks);
            }}
          >
            <FilterListIcon />
          </IconButton>
        </Tooltip>
        {/* <form>
          <Autocomplete
            id="combo-box-demo"
            name="productDetailId"
            options={allStocks}
            size="small"
            style={{ width: 120 }}
            onChange={(e, newValue) => {
              if (newValue) {
                const val = newValue.StockId;
                console.log("objectdf", val);
                let body = [newValue];
                setStock(body);
                console.log("temp", newValue);
              } else {
                setStock(allStocks);
              }
            }}
            getOptionLabel={(option) => option.ProductDetail}
            style={{ width: 300 }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Product Detail"
                variant="outlined"
              />
            )}
          />
        </form> */}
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
           
        <TableBody>
          {stock.map((row) => (


<Card sx={{ minWidth: 400 }}>
      <CardContent>
        <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
        Product Name : {row.ProductName}
        </Typography>
        <Typography variant="h5" component="div">
        Product Detail : {row.ProductDetail}
        </Typography>
        <Typography variant="h5" component="div">
        Quantity: {row.Quantity}
        
        </Typography>
        <Typography variant="h5" component="div">
        Refunded Quantity: {row.RefundedQuantity}
        </Typography>
        <Typography variant="h5" component="div">
        Sold Quantity: {row.SoldQuantity}
        </Typography>
        <Typography variant="h5" component="div">
        Damaged Quantity: {row.DamagedQuantity}
        </Typography>
        

        <Typography sx={{ mb: 1.5 }} color="text.secondary">
        Profit Margin: {row.ProfitMargin}
        </Typography>
        <Typography variant="body2">
        Selling Price: {row.SellingPrice}
          <br />
          Landing Price: {row.LandingPrice}
        </Typography>
      </CardContent>
      <CardActions>
        
      </CardActions>
    </Card>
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
  );
};
export default StockTableMobile;
