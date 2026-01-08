import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { TableContainer, Table, TableHead } from "@material-ui/core";
import {
  TableRow,
  TableCell,
  TableBody,
  Collapse,
  Box,
  Typography,
} from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";
import EditIcon from "@material-ui/icons/Edit";
import IconButton from "@material-ui/core/IconButton";
import KeyboardArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@material-ui/icons/KeyboardArrowUp";
var moment = require("moment");
const useRowStyles = makeStyles({
  root: {
    "& > *": {
      borderBottom: "unset",
    },
  },
});

const JournalRow = ({ key,  journal, deleteStock }) => {
  const classes = useRowStyles();
  const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <TableRow className={classes.root} key={journal.JournalId}>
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
          {journal.UserName}
        </TableCell>

        <TableCell align="right">{journal.JournalName}</TableCell>
        <TableCell align="right">{journal.ProductDetail}</TableCell>

        <TableCell align="right">{journal.CompanyName}</TableCell>
        <TableCell align="right">{journal.Amount}</TableCell>

        <TableCell align="right">
          {" "}
          {journal.DateCreated
            ? moment(journal.DateCreated).format("Do MMM YYYY")
            : null}
        </TableCell>
        <TableCell align="right">
          {" "}
          {journal.DateModified
            ? moment(journal.DateModified).format("Do MMM YYYY")
            : null}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box margin={1}>
              <Typography variant="h6" gutterBottom component="div">
                Account
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell>Account Type</TableCell>
                    <TableCell>Debit</TableCell>
                    <TableCell>Credit</TableCell>
              
                  </TableRow>
                </TableHead>
                <TableBody>
                  {journal.Accounts &&
                    journal.Accounts.length > 0 &&
                    journal.Accounts.map((accountRow) => (
                      <TableRow key={accountRow.AccountId}>
                        <TableCell component="th" scope="row">
                          {accountRow.AccountType}
                        </TableCell>

                        <TableCell>{accountRow.Debit}</TableCell>
                        <TableCell>{accountRow.Credit}</TableCell>
                      
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
};
export default JournalRow;
