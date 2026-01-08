import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";

import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";

import { loadPostProductDetail } from "../../redux/actions/products/productActions";
import { loadAllProduct, loadProductDetailsByPage } from "../../redux/actions/products/productActions";

const PostProductDetails = () => {
  const dispatch = useDispatch();

  const { allProducts } = useSelector((state) => ({
    allProducts: state.allProducts,
  }));
  const initalProductDiscount= {
    ProductId: "",
    ProductDetail: "",
    Barcode: "",
    BatchNumber: "",
    Color: "",
    Size: "",
    Unit: "",
    Quantity: "",
  }
  const [productDetails, setProductDetails] = useState(initalProductDiscount);

  const clearState = (ev) => {
    console.log("ragahargaef",initalProductDiscount)
    setProductDetails({...initalProductDiscount});
    
  };

  useEffect(() => {
    dispatch(loadAllProduct());
  }, []);

  const postProductDetail = async (ev) => {
    console.log("productdetail", productDetails);
    await dispatch(loadPostProductDetail(productDetails));
    dispatch(loadProductDetailsByPage());
    alert("post product detail");
    clearState();
    
  };
  return (
    <div>
      <h1>Product Discount</h1>
      <form>
        <ListItemText primary="Product Details" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="ProductDetail"
          onChange={(e) => {
            const val = e.target.value;

           setProductDetails({...productDetails, ProductDetail: val})
          }}
        />
      </form>
      <form>
        <ListItemText primary="Product" />
        <Autocomplete
          id="combo-box-demo"
          name="ProductId"
          options={allProducts}
          onChange={(e, newValue) => {
            const val = newValue.ProductId;
            setProductDetails((prevState) => {
              return { ...prevState, ProductId: val };
            });
          }}
          getOptionLabel={(option) => option.ProductName}
          style={{ width: 300 }}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
        />
      </form>
      <form>
        <ListItemText primary="Barcode" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Barcode"
          onChange={(e) => {
            const val = e.target.value;

            setProductDetails((prevState) => {
              return { ...prevState, Barcode: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="BatchNumber" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="BatchNumber"
          onChange={(e) => {
            const val = e.target.value;

            setProductDetails((prevState) => {
              return { ...prevState, BatchNumber: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="Color" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Color"
          onChange={(e) => {
            const val = e.target.value;

            setProductDetails((prevState) => {
              return { ...prevState, Color: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="Size" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Size"
          onChange={(e) => {
            const val = e.target.value;

            setProductDetails((prevState) => {
              return { ...prevState, Size: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="Unit" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Unit"
          onChange={(e) => {
            const val = e.target.value;

            setProductDetails((prevState) => {
              return { ...prevState, Unit: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="Quantity" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Quantity"
          onChange={(e) => {
            const val = e.target.value;

            setProductDetails((prevState) => {
              return { ...prevState, Quantity: val };
            });
          }}
        />
      </form>
      <form>
        <Button
          variant="contained"
          color="primary"
          component="span"
          onClick={postProductDetail}
        >
          {" "}
          Done{" "}
        </Button>
      </form>
    </div>
  );
};
export default PostProductDetails;
