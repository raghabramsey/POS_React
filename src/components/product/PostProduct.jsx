import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import { loadAllCategory } from "../../redux/actions/category/categoryActions";
import {loadPostProduct,loadAllProduct,loadProductDetails} from "../../redux/actions/products/productActions";


const PostProduct = () => {
  const dispatch = useDispatch();
  const { allCategory } = useSelector((state) => ({
    allCategory: state.allCategory,
  }));
  let initialProduct= {
    ProductName: "",
    CategoryId: "",
    Brand: "",
  }
  const [product, setProduct] = useState(initialProduct);
  
  const postProduct = async(ev) => {
    await dispatch(loadPostProduct(product));
    await dispatch(loadAllProduct());
    await dispatch(loadProductDetails());
    alert("post Product Success")

  }

 

  useEffect(() => {
    dispatch(loadAllCategory());
  }, []);

  
  return (
    <div>
      <h1>Product </h1>
      <form>
        <ListItemText primary="Product Name" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="productName"
          onChange={(e) =>{
            const val= e.target.value;

            setProduct( prevState => {
              return {...prevState, ProductName: val}
            })
          } }
        />
      </form>

      <form>
        <ListItemText primary="Category" />
        <Autocomplete
          id="combo-box-demo"
          name="categoryId"
          options={allCategory}
          onChange={(e, newValue) =>
            {
              const val = newValue.CategoryId;
              setProduct( prevState => { 
                return { ...prevState, CategoryId: val}
                 })}
            
          }
          getOptionLabel={(option) => option.CategoryName}
          style={{ width: 300 }}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
        />
      </form>

      <form>
        <ListItemText primary="Brand" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="brand"
          onChange={(e) =>{
            const val= e.target.value;

            setProduct( prevState => {
              return {...prevState, Brand: val}
            })
          } }
        />
      </form>

      <form>
        <Button
          variant="contained"
          color="primary"
          component="span"
          onClick={postProduct}
        >
          {" "}
          Done{" "}
        </Button>
      </form>
    </div>
  );
};

export default PostProduct;
