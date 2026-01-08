import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import { lighten, makeStyles } from '@material-ui/core/styles';
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Typography from "@material-ui/core/Typography";
import FilterListIcon from "@material-ui/icons/FilterList";
import Tooltip from "@material-ui/core/Tooltip";
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import PropTypes from 'prop-types';
import TableSortLabel from '@material-ui/core/TableSortLabel';

import Box from '@material-ui/core/Box';
import { loadAllBill, loadBillByPage, loadDeleteBillDetail } from "../../redux/actions/biil/billActions";
import { loadSalesByPage } from "../../redux/actions/Sales/SalesAction";
import {loadAllCustomer} from "../../redux/actions/customer/customerAction"

import SalesRow from "./SalesRow";
import TablePaging from "../Home/TablePaging";
var moment = require("moment");


const headCells = [
  {},
  { id: 'firstname', numeric: false, disablePadding: true, label: 'Customer Name' },

  { id: 'SubTotal', numeric: true, disablePadding: false, label: 'Sub Total' },
  { id: 'discountamount', numeric: true, disablePadding: false, label: 'Discounted Amount' },
  { id: 'totalamount', numeric: true, disablePadding: false, label: 'Total Amount' },
  { id: 'paymentmethod', numeric: true, disablePadding: false, label: 'Payment Method' },

  { id: 'dateCreated', numeric: true, disablePadding: false, label: 'Date Created' },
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


const SalesTable = () => {
  const { allSales, allCustomer } = useSelector((state) => ({
    allSales: state.allSales,
    allCustomer: state.allCustomer,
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

  const dispatch = useDispatch();
  const classes = useStyles();
  const [bill, setBill] = useState([]);
  const [customer, setCustomer] = useState([]);

  const [data, setData] = React.useState({page:0, pageSize:5, totalPage:10, search:'', order:'desc', orderBy:'datecreated' });

  useEffect(() => {
    
    dispatch(loadSalesByPage(data.page+1,data.search, data.order, data.orderBy));
    dispatch(loadAllCustomer());
  }, [data.page, data.search, data.order, data.orderBy]);

  useEffect(() => {
    if (allSales && allSales.length > 0) {
      setBill(allSales);
      console.log("bill", allSales, bill)
      setData({...data, totalPage:allSales[0].Total})
    }
  }, [allSales]);

  useEffect(() => {
    if (allCustomer && allCustomer.length > 0) {
      setCustomer(allCustomer);
      console.log("customer", allCustomer, customer)
    }
  }, [allCustomer]);



 
 
  const handleRequestSort = (event, property) => {
    const isAsc = data.orderBy === property && data.order === 'asc';
   
    setData({...data, order:isAsc ? 'desc' : 'asc' , orderBy: property})
    console.log("propperty",data.order,data.orderBy);
  };

  const handleChangePage = (event, newPage) => {
    console.log('page new', newPage);
    setData({...data, page:newPage});
  };

  const deleteBillDetail= async (billdetails, billId) => {
    console.log("billdetails",JSON.stringify(billdetails),billId);
    await dispatch(loadDeleteBillDetail(JSON.stringify(billdetails),billId));
    dispatch(loadBillByPage(data.page+1,data.search, data.order, data.orderBy));
  }

  // const handleChangeRowsPerPage = (event) => {
  //   setPageSize(parseInt(event.target.value));
  //   setPage(0);
  // };

  return (
    <div className='m-bill-list'>
      <Toolbar>
      <Box display='flex' flexGrow={1}> 
        <Typography variant="h6" id="tableTitle" component="div">
             {bill.length >= 1 ? bill[0].Username : 0} Sales
        </Typography>

        <Tooltip title="Filter list">
          <IconButton
            aria-label="filter list"
            onClick={() => {
              setBill(allSales);
            }}
          >
            <FilterListIcon />
          </IconButton>
        </Tooltip>
        <form>
          <Autocomplete
            id="combo-box-demo"
            name="productDetailId"
            options={customer}
            size="small"
            style={{ width: 120 }}
            onChange={(e, newValue) => {
              if (newValue) {

                const val = newValue.FirstName;
                setData({...data, search:val});
          
              } else {
                setCustomer(allCustomer);
                setData({...data, search:''});
              }
            }}
            getOptionLabel={(option) => `${option.FirstName} ${option.LastName}`}
            style={{ width: 200 }}
            renderInput={(params) => (
              <TextField {...params} label="Customer Name" variant="outlined" />
            )}
          />
        </form>
        {console.log('bill', bill)}
        
        </Box>
        <div>
          <div>
          <h2> SubTotal:  {bill.length >= 1 ? bill[0].TotalSale : 0}</h2>
          </div>
          <div>
          <h2> DiscountedAmount:  {bill.length >= 1 ? bill[0].DiscountedAmount : 0}</h2>
          </div>
          <div>
          <h2> Profit:  {bill.length >= 1 ? bill[0].Profit-bill[0].DiscountedAmount  : 0}</h2>
          </div>
          <div>
          <h2> Total:  {bill.length >= 1 ? bill[0].TotalSale-bill[0].DiscountedAmount  : 0}</h2>
          </div>
        </div>
        
        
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
            {bill.map((row) => (
              
              <SalesRow key={row.BillId} bill={row} deleteBillDetail={deleteBillDetail} />
            ))}
          </TableBody>
          <TablePaging page={data.page} pageSize={data.pageSize} pageChange={handleChangePage} totalItem={data.totalPage  } />
          {/* <TableFooter>
          <TableRow>
            <TablePagination
              count={48}
              labelRowsPerPage=''
              rowsPerPage={data.pageSize}
              page={data.page}
         
               onChangePage={handleChangePage}
            />
          </TableRow>
        </TableFooter> */}
        </Table>
      </TableContainer>
    </div>
  );
};
export default SalesTable;