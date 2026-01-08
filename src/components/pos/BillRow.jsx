import React from "react";
import PropTypes from "prop-types";
import clsx from "clsx";
import { useDispatch, useSelector } from "react-redux";
import { makeStyles, lighten } from "@material-ui/core/styles";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import { RePrintBill } from "../../redux/actions/biil/billActions";
import {
  TableRow,
  TableCell,
  TableBody,
  Collapse,
  Box,
  Typography,
  TablePagination,
  TableSortLabel,
  Toolbar,
  Checkbox,
  Paper,
  Tooltip,
  FormControlLabel,
  Switch,
} from "@material-ui/core";
import PrintIcon from '@mui/icons-material/Print';

import FilterListIcon from "@material-ui/icons/FilterList";
import DeleteIcon from "@material-ui/icons/Delete";

import EditIcon from "@material-ui/icons/Edit";
import IconButton from "@material-ui/core/IconButton";
import KeyboardArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@material-ui/icons/KeyboardArrowUp";
var events = require('events');
var moment = require("moment");

var eventEmitter = new events.EventEmitter();
const useRowStyles = makeStyles({
  root: {
    "& > *": {
      borderBottom: "unset",
    },
  },
});

const headCells = [
  {
    id: "categoryname",
    numeric: false,
    disablePadding: true,
    label: "Category Name",
  },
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
  { id: "quantity", numeric: true, disablePadding: false, label: "Quantity" },
  {
    id: "sellingprice",
    numeric: true,
    disablePadding: false,
    label: "Selling Price",
  },
  { id: "price", numeric: true, disablePadding: false, label: "Price" },
  { id: "total", numeric: true, disablePadding: false, label: "Total" },
];

function EnhancedTableHead(props) {
  const { onSelectAllClick, numSelected, rowCount } = props;

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            inputProps={{ "aria-label": "select all desserts" }}
          />
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? "right" : "left"}
          >
            {headCell.label}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,

  onSelectAllClick: PropTypes.func.isRequired,
  rowCount: PropTypes.number.isRequired,
};

const useToolbarStyles = makeStyles((theme) => ({
  root: {
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(1),
  },
  highlight:
    theme.palette.type === "light"
      ? {
          color: theme.palette.secondary.main,
          backgroundColor: lighten(theme.palette.secondary.light, 0.85),
        }
      : {
          color: theme.palette.text.primary,
          backgroundColor: theme.palette.secondary.dark,
        },
  title: {
    flex: "1 1 100%",
  },
}));

const EnhancedTableToolbar = (props) => {
  const classes = useToolbarStyles();
  const { numSelected, selected, deleteBillDetail, billId } = props;

  return (
    <Toolbar
      className={clsx(classes.root, {
        [classes.highlight]: numSelected > 0,
      })}
    >
      {numSelected > 0 ? (
        <Typography
          className={classes.title}
          color="inherit"
          variant="subtitle1"
          component="div"
        >
          {numSelected} selected
        </Typography>
      ) : (
        <Typography
          className={classes.title}
          variant="h6"
          id="tableTitle"
          component="div"
        >
          Bill Details
        </Typography>
      )}

      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton aria-label="delete">
            <DeleteIcon 
            onClick={async () => {
             await  deleteBillDetail(selected,billId);
             eventEmitter.emit('scream');
            }}
            />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Filter list">
          <IconButton aria-label="filter list">
            <FilterListIcon />
          </IconButton>
        </Tooltip>
      )}
    </Toolbar>
  );
};

EnhancedTableToolbar.propTypes = {
  numSelected: PropTypes.number.isRequired,
};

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

const BillRow = ({ bill, deleteBillDetail, rePrintBill }) => {
  const dispatch = useDispatch();
  
  const classes = useRowStyles();
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState([]);

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = bill.billdetails.map((n) => n.BillDetailId);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, name) => {
    const selectedIndex = selected.indexOf(name);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, name);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }

    setSelected(newSelected);
  };

  var myEventHandler = function () {
    console.log('I hear a scream!');
    setSelected([]);
  }

  const print = async (body) => {
    console.log('mg', body)
    await dispatch(RePrintBill(body));
    // dispatch(loadAllProductEntries());
  };
  
  eventEmitter.on('scream', myEventHandler);

 
  const isSelected = (name) => selected.indexOf(name) !== -1;

  return (
    <React.Fragment>
      <TableRow className={classes.root} key={bill.BillId}>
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
          {bill.CustomerName}
        </TableCell>

  
        <TableCell align="right">{bill.SubTotal}</TableCell>
        <TableCell align="right">{bill.DiscountedAmount? bill.DiscountedAmount.toFixed(2): 0}</TableCell>
        <TableCell align="right">{bill.TotalAmount? bill.TotalAmount.toFixed(0): 0}</TableCell>
        <TableCell align="right">{bill.PaymentMethod}</TableCell>
      

        <TableCell>
          {bill.DateCreated
            ? moment(bill.DateCreated).format("Do MMM YYYY hh mm ss")
            : null}
        </TableCell>
        <TableCell>
          <PrintIcon
          onClick={() => print(bill)}
          >


          </PrintIcon>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box margin={1}>
             
              <Table size="small" aria-label="purchases">
                <div className={classes.root}>
                  <Paper className={classes.paper}>
                    <EnhancedTableToolbar 
                    deleteBillDetail= {deleteBillDetail}
                    billId ={bill.BillId}
                    selected= {selected}
                    numSelected={selected.length} />
                    <TableContainer>
                      <Table
                        className={classes.table}
                        aria-labelledby="tableTitle"
                      
                        aria-label="enhanced table"
                      >
                        <EnhancedTableHead
                          numSelected={selected.length}
                          onSelectAllClick={handleSelectAllClick}
                          rowCount={bill.billdetails? bill.billdetails.length: null}
                        />
                        <TableBody>
                          {bill.billdetails &&
                            bill.billdetails.length > 0 &&
                            bill.billdetails.map((billDetailRow, index) => {
                              const isItemSelected = isSelected(
                                billDetailRow.BillDetailId
                              );
                              const labelId = `enhanced-table-checkbox-${index}`;

                              return (
                                <TableRow
                                  hover
                                  onClick={(event) =>
                                    handleClick(
                                      event,
                                      billDetailRow.BillDetailId
                                    )
                                  }
                                  role="checkbox"
                                  aria-checked={isItemSelected}
                                  tabIndex={-1}
                                  selected={isItemSelected}
                                  key={billDetailRow.BillDetailId}
                                >
                                  <TableCell padding="checkbox">
                                    <Checkbox
                                      checked={isItemSelected}
                                      inputProps={{
                                        "aria-labelledby": labelId,
                                      }}
                                    />
                                  </TableCell>
                                  {/* <TableCell
                            component="th"
                            id={labelId}
                            scope="row"
                            padding="none"
                          >
                            {billDetailRow.BillDetailId}
                          </TableCell> */}
                                  <TableCell component="th" scope="row">
                                    {billDetailRow.CategoryName}
                                  </TableCell>

                                  <TableCell>
                                    {billDetailRow.ProductName}
                                  </TableCell>

                                  <TableCell align="right">
                                    {billDetailRow.ProductDetail}
                                  </TableCell>
                                  <TableCell>
                                    {billDetailRow.Quantity}
                                  </TableCell>
                                  <TableCell align="right">
                                    {billDetailRow.SellingPrice}
                                  </TableCell>
                                  <TableCell align="right">
                                    {billDetailRow.SellingPrice *
                                      billDetailRow.Quantity}
                                  </TableCell>
                                  <TableCell align="right">
                                    {billDetailRow.Total}
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Paper>
                </div>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
};
export default BillRow;
