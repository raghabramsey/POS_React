import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { makeStyles } from "@material-ui/core/styles";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import Input from "@material-ui/core/Input";
import Paper from "@material-ui/core/Paper";
import IconButton from "@material-ui/core/IconButton";
// Icons
import EditIcon from "@material-ui/icons/EditOutlined";
import DoneIcon from "@material-ui/icons/DoneAllTwoTone";
import RevertIcon from "@material-ui/icons/NotInterestedOutlined";
import {
  loadAllCustomerCategory,
  loadDeleteCustomerCategory,
} from "../../redux/actions/customerCategory/customerCategoryAction";

const useStyles = makeStyles((theme) => ({
  root: {
    width: "100%",
    marginTop: theme.spacing(3),
    overflowX: "auto",
  },
  table: {
    minWidth: 650,
  },
  selectTableCell: {
    width: 60,
  },
  tableCell: {
    width: 130,
    height: 40,
  },
  input: {
    width: 130,
    height: 40,
  },
}));

const createData = (name, calories, fat, carbs, protein) => ({
  id: name.replace(" ", "_"),
  name,
  calories,
  fat,
  carbs,
  protein,
  isEditMode: false,
});

const CustomTableCell = ({ row, name, onChange }) => {
  const classes = useStyles();
  const { isEditMode } = row;
  return (
    <TableCell align="left" className={classes.tableCell}>
      {isEditMode ? (
        <Input
          value={row[name]}
          name={name}
          onChange={(e) => onChange(e, row)}
          className={classes.input}
        />
      ) : (
        row[name]
      )}
    </TableCell>
  );
};

const EditTable = () => {
  const [rows, setRows] = React.useState([
    createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
    createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
    createData("Eclair", 262, 16.0, 24, 6.0),
  ]);
  const [previous, setPrevious] = React.useState({});
  const classes = useStyles();

  const onChange = (e, row) => {
    if (!previous[row.CustomerCategoryId]) {
      setPrevious((state) => ({ ...state, [row.CustomerCategoryId]: row }));
    }
    const value = e.target.value;
    const name = e.target.name;
    console.log("row", row, name);
    const {  CustomerCategoryId } = row;
    const newRows = customer.map((row) =>
      row.CustomerCategoryId === CustomerCategoryId
        ? { ...row, [name]: value }
        : row
    );
    console.log('new row', newRows)
    setCustomer(newRows);
  };

  const onRevert = (id) => {
    const newRows = customer.map((row) => {
      if (row.CustomerCategoryId === id) {
        return previous[id] ? previous[id] : row;
      }
      return row;
    });
    setCustomer(newRows);
    setPrevious((state) => {
      delete state[id];
      return state;
    });
    onToggleEditMode(id);
  };

  const dispatch = useDispatch();
  const [customer, setCustomer] = useState([]);
  const { allCustomerCategory } = useSelector((state) => ({
    allCustomerCategory: state.allCustomerCategory,
  }));

  useEffect(() => {
    dispatch(loadAllCustomerCategory());
  }, []);

  useEffect(() => {
    if (allCustomerCategory && allCustomerCategory.length > 0) {
      const tempCust = allCustomerCategory.map((element) =>
        element ? { ...element, isEditMode: false } : element
      );
      setCustomer(tempCust);
    }
  }, [allCustomerCategory]);
  console.log("zzz", customer);
  const onToggleEditMode = async (id) => {
    setCustomer((state) => {
      return customer.map((row) => {
        if (row.CustomerCategoryId === id) {
          return { ...row, isEditMode: !row.isEditMode };
        }
        return row;
      });
    });
  };

  const deleteCustomerCategory = async (customerCategoryId) => {
    await dispatch(loadDeleteCustomerCategory(customerCategoryId));
  };

  return (
    <Paper className={classes.root}>
      <Table className={classes.table} aria-label="caption table">
        <caption>A barbone structure table example with a caption</caption>
        <TableHead>
          <TableRow>
            <TableCell align="left" />
            <TableCell align="left">Category Name</TableCell>
            <TableCell align="left">Discription</TableCell>
            <TableCell align="left">Discount Percentage</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {customer.map((row) => (
            <TableRow key={row.CustomerCategoryId}>
              <TableCell className={classes.selectTableCell}>
                {row.isEditMode ? (
                  <>
                    <IconButton
                      aria-label="done"
                      onClick={() => onToggleEditMode(row.CustomerCategoryId)}
                    >
                      <DoneIcon />
                    </IconButton>
                    <IconButton
                      aria-label="revert"
                      onClick={() => onRevert(row.CustomerCategoryId)}
                    >
                      <RevertIcon />
                    </IconButton>
                  </>
                ) : (
                  <IconButton
                    aria-label="delete"
                    onClick={() => onToggleEditMode(row.CustomerCategoryId)}
                  >
                    <EditIcon />
                  </IconButton>
                )}
              </TableCell>
              <CustomTableCell {...{ row, name: "CategoryName", onChange }} />
              <CustomTableCell {...{ row, name: "Description", onChange }} />
              <CustomTableCell
                {...{ row, name: "DiscountPercentage", onChange }}
              />
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
};
export default EditTable;
