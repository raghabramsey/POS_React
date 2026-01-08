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
import Box from '@material-ui/core/Box';
import Toolbar from "@material-ui/core/Toolbar";
import IconButton from "@material-ui/core/IconButton";
import {
  loadAllStock,
  loadStockByPage,
} from "../../redux/actions/stock/stockActions";
import { loadAllJournal , loadJournalByPage} from "../../redux/actions/journal/journalAction"; 
import { loadProductDetails } from "../../redux/actions/products/productActions";

import JournalRow from "./JournalRow"
import TablePaging from "../Home/TablePaging";
import { lighten, makeStyles } from "@material-ui/core/styles";
import PropTypes from "prop-types";
import TableSortLabel from "@material-ui/core/TableSortLabel";

const headCells = [
  {},
  {
    id: "journalname",
    numeric: true,
    disablePadding: false,
    label: "Journal Name",
  },
  {
    id: "username",
    numeric: true,
    disablePadding: false,
    label: "User Name",
  },
  {
    id: "productdetail",
    numeric: true,
    disablePadding: false,
    label: "Product Detail",
  },
  {
    id: "companyname",
    numeric: true,
    disablePadding: false,
    label: "Company Name",
  },
  


  { id: "amount", numeric: false, disablePadding: false, label: "Amount" },


 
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

const JournalTable = () => {
  const { allJournal } = useSelector((state) => ({
    allJournal: state.allJournal,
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
  const [journal, setJournal] = useState([]);
  const [data, setData] = useState({
    page: 0,
    pageSize: 5,
    totalPage: 10,
    search: "",
  });

  useEffect(() => {
    console.log("search", data.search);
    dispatch(loadJournalByPage(data.page+1, data.search, data.order, data.orderBy));
  }, [data.page, data.search, data.order, data.orderBy]);

  useEffect(() => {
    if (allJournal && allJournal.length > 0) {
      setJournal(allJournal);
      setData({ ...data, totalPage: allJournal[0].Total });
    }
  }, [allJournal]);



  const handleChangePage = (event, newPage) => {
    console.log("page new", newPage);
    setData({ ...data, page: newPage });
  };

  const handleRequestSort = (event, property) => {
    const isAsc = data.orderBy === property && data.order === "asc";

    setData({ ...data, order: isAsc ? "desc" : "asc", orderBy: property });
    console.log("propperty", data.order, data.orderBy);
  };

  return (
    <div>
      <Toolbar>
      <Box display='flex' flexGrow={1}>
      <Typography variant="h6" id="tableTitle" component="div">
         Journal
        </Typography>

        <Tooltip title="Filter list">
          <IconButton
            aria-label="filter list"
            onClick={() => {
              setJournal(allJournal);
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
        /> </Box>
        <div>

        <h2> TotalAmount:  {journal.length > 1 ? journal[0].Sum : 0}
        
     
        </h2>
        <h3>
        DueAmount:  {journal.length > 1 ? journal[0].DueAmount : 0}
        </h3>
        <h3>
        PaidAmount:  {journal.length > 1 ? journal[0].PaidAmount : 0}
        </h3>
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
            {journal.map((row) => (
              <JournalRow key={row.JournalId} journal={row} />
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
export default JournalTable;
