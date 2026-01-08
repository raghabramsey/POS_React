import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, TableHead } from "@material-ui/core";
import { TableRow, TableCell, TableBody, Paper } from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";

import { loadAllCustomerCategory, loadDeleteCustomerCategory } from "../../redux/actions/customerCategory/customerCategoryAction";


const CustomerCategoryTable = () => {
  const dispatch = useDispatch();

  const { allCustomerCategory } = useSelector((state) => ({
    allCustomerCategory: state.allCustomerCategory,
  }));
  console.log("allCustomerCategory", allCustomerCategory);

  useEffect(() => {
    dispatch(loadAllCustomerCategory());
  }, []);
 
  const deleteCustomerCategory = async (customerCategoryId) => {
    await dispatch(loadDeleteCustomerCategory(customerCategoryId));
    
  };

  return (
    <div>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Category Name</TableCell>

            <TableCell>Discription</TableCell>
            <TableCell>Discount Percentage</TableCell>

            <TableCell>Delete</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {allCustomerCategory.map((row) => (
            <TableRow key={row.CustomerCategoryId}>
              <TableCell>{row.CategoryName}</TableCell>
              <TableCell>{row.Description}</TableCell>
              <TableCell>{row.DiscountPercentage}</TableCell>
              <TableCell>
                <DeleteIcon
                  onClick={() => deleteCustomerCategory(row.CustomerCategoryId)}
                ></DeleteIcon>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default CustomerCategoryTable;