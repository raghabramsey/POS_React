import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";

import {
  loadAllCategory,
  loadPostCategory,
} from "../../redux/actions/category/categoryActions";

const PostCategory = () => {
  const dispatch = useDispatch();
  const [category, setCategory] = useState({
    CategoryName: "",
    Description: "",
  });
  const postCategory = async (ev) => {
    let body = [];
    body.push(category);
    await dispatch(loadPostCategory(body));
    await dispatch(loadAllCategory());
    setCategory({ CategoryName: "", Description: "" });
    alert("post Category");
    
  };

  return (
    <div>
      <h1>Category {category.CategoryName}</h1>
      <form>
        <ListItemText primary="Category Name" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="categoryName"
          onChange={(e) => {
            const val = e.target.value;

            setCategory((prevState) => {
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

            setCategory((prevState) => {
              return { ...prevState, Description: val };
            });
          }}
        />
      </form>
      <form>
        <Button
          variant="contained"
          color="primary"
          component="span"
          onClick={postCategory}
        >
          {" "}
          Done{" "}
        </Button>
      </form>
    </div>
  );
};

export default PostCategory;
