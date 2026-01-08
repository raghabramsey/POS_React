import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";

import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";

import {loadPostCustomerCategory,loadAllCustomerCategory} from "../../redux/actions/customerCategory/customerCategoryAction";

const PostCustomerCategory = () => {
    const dispatch = useDispatch();
    const [customerCategory, setCustomerCategory] = useState({
        CustomerCategoryId: "",
        CategoryName: "",
        Description: "",
        DiscountPercentage: "",
      });
      const postCustomerCategory = async (ev) => {
          await dispatch(loadPostCustomerCategory(customerCategory));
          await dispatch(loadAllCustomerCategory());
          
      }
      return (
        <div>
          <h1> Customer Category </h1>
          <form>
            <ListItemText primary="Category Name" />
            <TextField
              id="outlined-basic"
              variant="outlined"
              name="categoryName"
              onChange={(e) => {
                const val = e.target.value;
    
                setCustomerCategory((prevState) => {
                  return { ...prevState, CategoryName: val };
                });
              }}
            />
          </form>
          <form>
            <ListItemText primary="Description" />
            <TextField
              id="outlined-basic"
              variant="outlined"
              name="description"
              onChange={(e) => {
                const val = e.target.value;
    
                setCustomerCategory((prevState) => {
                  return { ...prevState, Description: val };
                });
              }}
            />
          </form>
          <form>
            <ListItemText primary="Discount Percentage" />
            <TextField
              id="outlined-basic"
              variant="outlined"
              name="DiscountPercentage"
              onChange={(e) => {
                const val = e.target.value;
    
                setCustomerCategory((prevState) => {
                  return { ...prevState, DiscountPercentage: val };
                });
              }}
            />
          </form>
          <form>
            <Button
              variant="contained"
              color="primary"
              component="span"
              onClick={postCustomerCategory}
            >
              {" "}
              Done{" "}
            </Button>
          </form>
        </div>
      );
}
export default PostCustomerCategory;