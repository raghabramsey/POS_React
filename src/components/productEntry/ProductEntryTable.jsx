import React, { useState,useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";
import TextField from "@material-ui/core/TextField";

import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import { lighten, makeStyles } from '@material-ui/core/styles';
import PropTypes from 'prop-types';
import TableSortLabel from '@material-ui/core/TableSortLabel';
import {
  
  loadDeleteProductEntry,
  loadProductEntryByPage
} from "../../redux/actions/productentry/productEntryAction";
import TablePaging from "../Home/TablePaging";
import '../css/table.css'
var moment = require("moment");


const headCells = [
 
  { id: 'suppliername', numeric: false, disablePadding: true, label: 'Supplier Name' },
  { id: 'productname', numeric: true, disablePadding: false, label: 'Product Name' },
  { id: 'productdetail', numeric: true, disablePadding: false, label: 'Product Detail' },
  { id: 'batchnumber', numeric: true, disablePadding: false, label: 'Batch Number' },
  { id: 'quantity', numeric: false, disablePadding: false, label: 'Quantity' },
  { id: 'unit', numeric: true, disablePadding: false, label: 'Unit' },
  { id: 'manufacturingdate', numeric: false, disablePadding: false, label: 'Time Left' },
  { id: 'costamount', numeric: true, disablePadding: false, label: 'Cost Amount' },
  { id: 'totalamount', numeric: true, disablePadding: false, label: 'Total Amount' },
  { id: 'paidamount', numeric: true, disablePadding: false, label: 'Paid Amount' },
  { id: 'dateCreated', numeric: true, disablePadding: false, label: 'Date Created' },
  { id: 'delete', numeric: false, disablePadding: false, label: 'Delete' },
];
function EnhancedTableHead(props) {
  const { classes,  order, orderBy,  onRequestSort } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };
  console.log("order",order, orderBy);

  return (
    <TableHead>
      <TableRow>
       
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? 'right' : 'left'}
           
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <span className={classes.visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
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
  order: PropTypes.oneOf(['asc', 'desc']).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};

const ProductEntryTable = () => {
  const dispatch = useDispatch();

  const { allProductEntry } = useSelector((state) => ({
    allProductEntry: state.allProductEntry,
  }));


  const useStyles = makeStyles((theme) => ({
    root: {
      width: '100%',
    },
    paper: {
      width: '100%',
      marginBottom: theme.spacing(2),
    },
    table: {
      minWidth: 750,
    },
    visuallyHidden: {
      border: 0,
      clip: 'rect(0 0 0 0)',
      height: 1,
      margin: -1,
      overflow: 'hidden',
      padding: 0,
      position: 'absolute',
      top: 20,
      width: 1,
    },
  }));

  console.log("allProductEntry", allProductEntry);

  const classes = useStyles();
  const [productEntry, setproductEntry] = useState([])
  const [data, setData] = useState({page:0, pageSize:5, totalPage:10});


  useEffect(() => {
    dispatch(loadProductEntryByPage(data.page+1, data.search, data.order, data.orderBy));
  }, [data.page, data.search, data.order, data.orderBy]);

  useEffect(() => {
    if (allProductEntry && allProductEntry.length > 0) {
      setproductEntry(allProductEntry);
      setData({...data, totalPage:allProductEntry[0].Total})
    }
  }, [allProductEntry]);

  const handleChangePage = (event, newPage) => {
    console.log('page new', newPage);
    setData({...data, page:newPage});
  };

 const handleRequestSort = (event, property) => {
    const isAsc = data.orderBy === property && data.order === 'asc';
   
    setData({...data, order:isAsc ? 'desc' : 'asc' , orderBy: property})
    console.log("propperty",data.order,data.orderBy);
  };

  const deleteProductEntry = async (productDetailId) => {
    await dispatch(loadDeleteProductEntry(productDetailId));
    // dispatch(loadAllProductEntries());
  };
  return (
    <div>
       <Toolbar>
        <Typography variant="h6" id="tableTitle" component="div">
          Product Entry Item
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
      <Table size="small">
      <EnhancedTableHead
              classes={classes}
             
              order={data.order}
              orderBy={data.orderBy}
           
              onRequestSort={handleRequestSort}
   
            />
        <TableBody>
          {productEntry.map((row) => (
            <TableRow key={row.ProductEntryId}>
              <TableCell>{row.SupplierName}</TableCell>
              <TableCell>{row.ProductName}</TableCell>
              <TableCell>{row.ProductDetail}</TableCell>
              <TableCell>{row.BatchNumber}</TableCell>
              <TableCell>{row.Quantity}</TableCell>
              <TableCell>{row.Unit}</TableCell>
              <TableCell>{moment(row.ExpireDate).from(row.ManufactureDate)}</TableCell>
              
              <TableCell>{row.CostAmount}</TableCell>
              <TableCell>{row.TotalAmount}</TableCell>
              <TableCell>{row.PaidAmount}</TableCell>
              <TableCell align="right">
            {" "}
            {row.DateCreated
              ? moment(row.DateCreated).format("Do MMM YYYY")
              : null}
          </TableCell>
              <TableCell>
                <DeleteIcon
                  onClick={() => deleteProductEntry(row.ProductEntryId)}
                ></DeleteIcon>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TablePaging className="no-paging" page={data.page} pageSize={data.pageSize} pageChange={handleChangePage} totalItem={data.totalPage} />
      </Table>
    </div>
  );
};
export default ProductEntryTable;
