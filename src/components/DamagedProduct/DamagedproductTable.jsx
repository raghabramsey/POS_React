


import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import {loadAllDamagedProductByPage} from "../../redux/actions/DamagedProduct/damagedProductAction"
import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import { lighten, makeStyles } from "@material-ui/core/styles";
import TablePaging from "../Home/TablePaging";
import PropTypes from "prop-types";
import DamagedProductRow from "./DamagedProductRow";
import TableSortLabel from "@material-ui/core/TableSortLabel";
var moment = require("moment");




const headCells = [
  {},
  {
    id: "productdetail",
    numeric: true,
    disablePadding: true,
    label: "Product Detail",
  },
  {
    id: "barcode",
    numeric: true,
    disablePadding: true,
    label: "Barcode",
  },
  { id: "damagedquantity", numeric: true, disablePadding: true, label: "DamagedQuantity" },
  { id: "returnedquantity", numeric: true, disablePadding: false, label: "ReturnedQuantity" },
  { id: "quantity", numeric: true, disablePadding: false, label: "Quantity" },


  
  
  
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


const DamagedProductTable = () => {

  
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
  

  const { allDamagedProduct } = useSelector((state) => ({
    allDamagedProduct: state.allDamagedProduct,
  }));






  const [damagedProduct, setDamagedProduct] = useState([])
  const [data, setData] = React.useState({page:0, pageSize:5, totalPage:10, search:'' });


  useEffect(() => {
    console.log("search", data.search);
    dispatch(loadAllDamagedProductByPage(data.page+1, data.search, data.order, data.orderBy));
  }, [data.page, data.search, data.order, data.orderBy]);

  useEffect(() => {
    dispatch(loadAllDamagedProductByPage(data.page+1, data.search));
  }, [data.page, data.search]);

  useEffect(() => {
    if (allDamagedProduct && allDamagedProduct.length > 0) {
      setDamagedProduct(allDamagedProduct);
      setData({...data, totalPage:allDamagedProduct[0].Total})
    }
  }, [allDamagedProduct]);


  const handleChangePage = (event, newPage) => {
    console.log('page new', newPage);
    setData({...data, page:newPage});
  };
  const handleRequestSort = (event, property) => {
    const isAsc = data.orderBy === property && data.order === "asc";

    setData({ ...data, order: isAsc ? "desc" : "asc", orderBy: property });
    console.log("propperty", data.order, data.orderBy);
  };
 
 

  return (
    <div>
        <Toolbar>
        <Typography variant="h6" id="tableTitle" component="div">
         Damaged Product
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
          onChange={(e) =>{
            const val= e.target.value;
            console.log("data",data)

            setData({...data, search:val});
          } }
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
            {damagedProduct.map((row) => (
              <DamagedProductRow key={row.StockId} DamagedProduct={row} />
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

export default DamagedProductTable;