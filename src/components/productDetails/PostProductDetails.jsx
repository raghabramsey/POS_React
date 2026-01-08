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
  const initalProductDetail= {
    ProductId: "",
    ProductDetail: "",
    Barcode: "",
    BatchNumber: "",
    Color: "",
    Size: "",
    Unit: "",
    Quantity: "",
  }
  const [productDetails, setProductDetails] = useState(initalProductDetail);

  const clearState = (ev) => {
    console.log("ragahargaef",initalProductDetail)
    setProductDetails({...initalProductDetail});
    
  };

  useEffect(() => {
    dispatch(loadAllProduct());
  }, []);

  const postProductDetail = async (ev) => {
    console.log("productdetail", productDetails);
    
    
    try {
      await dispatch(loadPostProductDetail(productDetails));
      alert("post product detail");
      
    } catch (error) {

      console.log("error", typeof(error.response.status));
      if(error.response.status == 404){
        alert("Barcode already exist");
        
      }
      if(error.response.status ==400){
        alert("Bad Request");
      }
    }

    dispatch(loadProductDetailsByPage());
    
    
   
    
  };
  return (
    <div>
      <h1>Product Details</h1>
      <form>
        <ListItemText primary="Product Details" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="ProductDetail"
          onKeyPress={(e) => {if( e.key === 'Enter') {
            e.preventDefault(); 
         }}}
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
          onKeyPress={(e) => {if( e.key === 'Enter') {
            e.preventDefault(); 
            console.log('enter is pressed') }}}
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
          onKeyPress={(e) => {if( e.key === 'Enter') {
            e.preventDefault(); 
         }}}
          onChange={(e) => {
            const val = e.target.value;
         
            setProductDetails((prevState) => {
              return { ...prevState, Barcode: val };
            });
          }}
        />
      </form>
      {/* <form>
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
      </form> */}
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
