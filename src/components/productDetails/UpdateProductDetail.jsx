import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import {loadUpdatePrice, loadAllStock} from "../../redux/actions/stock/stockActions";
import {
  loadPostProduct,
  loadAllProduct,
  loadProductDetails,
} from "../../redux/actions/products/productActions";

const UpdateProductDetail = () => {
  const dispatch = useDispatch();
  const { allProducts } = useSelector((state) => ({
    allProducts: state.allProducts,
  }));
  const [producDetail, setProductDetail] = useState({
   
    ProductDetailId: "",
    ProductDetail: "",
    Barcode: "",
    productDetailData: [],
  });

  const [product, setProduct] = useState([]);

  useEffect(() => {
     dispatch(loadAllProduct());
   
  }, []);

  useEffect(() => {
    if (allProducts && allProducts.length > 0) {
      setProduct(allProducts);
    }
  }, [allProducts]);



  const updateProductDettail = async(ev) => {
    await dispatch(loadUpdatePrice(producDetail.ProductDetailId, producDetail));
    alert("update Product Detail",producDetail.ProductDetailId, producDetail);
  }

  var container = {
    display: "flex",
    "flex-wrap": "wrap",
    "justify-content": "center",
  };
  var child = {
    flex: "1 1 150px",
    flex: "0 1 150px",
    margin: "5px",
  };
  var center = {
    display: "grid",
    "place-items": "center",
  };
  
  return (
    <div>
      <h1>Update ProductDetail</h1>
      {/* <form>
        <ListItemText primary="Product" />
        <Autocomplete
          id="combo-box-demo"
          name="ProductId"
          options={allStocks}
          onChange={(e, newValue) => {
           console.log("newValue",newValue.ProductDetail)
          }}
          getOptionLabel={(option) => option.ProductName}
          style={{ width: 300 }}
          renderInput={(params) => <TextField {...params} label= "Product" variant="outlined" />}
        />
      </form> */}
      <div style={container}>
        <div style={child}>
        <Autocomplete
          id="combo-box-demo"
          name="productDetailId"
          options={product}
          onChange={(e, newValue) => {
           if(newValue){
            const val = newValue.ProductDetailId;
            setProductDetail((prevState) => {
              return { ...prevState, ProductDetailId: val };
            });
           }
           else{
             setProduct(allProducts);
           }
          }}
          getOptionLabel={(option) => option.ProductDetail}
          style={{ width: 300 }}
          renderInput={(params) => <TextField {...params} label="ProductDetail" variant="outlined" />}
        />
        </div>
        <div style={child}>
        <TextField
          type="number"
          id="outlined-basic"
          label="Product Detail"
          variant="outlined"
          name="ProductDetail"
          onChange={(e) => {
            const val = e.target.value;

            setProductDetail((prevState) => {
              return { ...prevState, ProductDetail: val };
            });
          }}
        />
       
        </div>
        <div style={child}>
        <TextField
          type="number"
          id="outlined-basic"
          variant="outlined"
          label="Barcode"
          name="Barcode"
          onChange={(e) => {
            const val = e.target.value;

            setProductDetail((prevState) => {
              return { ...prevState, Barcode: val };
            });
          }}
        />
        </div>
        <div style={center}>
          <Button
            variant="contained"
            color="primary"
            component="span"
            onClick={updateProductDettail}
          >
            {" "}
            Update{" "}
          </Button>
        </div>
      </div>
      
    </div>
  );
};
export default UpdateProductDetail;
