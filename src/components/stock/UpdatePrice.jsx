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
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import { makeStyles } from '@material-ui/core/styles';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';

const useStyles = makeStyles(theme => ({
  formControl: {
    margin: theme.spacing(3),
  },
}));


const UpdatePrice = () => {
  const dispatch = useDispatch();
  const { allStocks } = useSelector((state) => ({
    allStocks: state.allStocks,
  }));
  const [price, setPrice] = useState({
   
    StockId: "",
    SellingPrice: "",
    LandingPrice: "",
    productDetailData: [],
    Discountable: 0
  });
  const classes = useStyles();
  const [stock, setStock] = useState([]);

  useEffect(() => {
     dispatch(loadAllStock());
   
  }, []);

  useEffect(() => {
    if (allStocks && allStocks.length > 0) {
      setStock(allStocks);
    }
  }, [allStocks]);

  const updatePrice = async(ev) => {
    await dispatch(loadUpdatePrice(price.StockId, price));
    alert("update Price",price.StockId, price);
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
      <h1>Update Price</h1>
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
          options={stock}
          onChange={(e, newValue) => {
           if(newValue){
            const val = newValue.StockId;
            setPrice((prevState) => {
              return { ...prevState, StockId: val };
            });
           }
           else{
             setStock(allStocks);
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
          label="Selling Price"
          variant="outlined"
          name="SellingPrice"
          onChange={(e) => {
            const val = e.target.value;

            setPrice((prevState) => {
              return { ...prevState, SellingPrice: val };
            });
          }}
        />
       
        </div>
        <div style={child}>
        <TextField
          type="number"
          id="outlined-basic"
          variant="outlined"
          label="Landing Price"
          name="LandingPrice"
          onChange={(e) => {
            const val = e.target.value;

            setPrice((prevState) => {
              return { ...prevState, LandingPrice: val };
            });
          }}
        />
        </div>
        <div style={child}>
      <FormControl component="fieldset" className={classes.formControl}>
        <FormLabel component="legend">Discountable</FormLabel>
        <RadioGroup 
        aria-label="gender" 
        name="gender1" 
        value={price.Discountable? price.Discountable : 0} 
        onChange={(e) => {
          const val = e.target.value;
          console.log("discountable", e.target.value);
          setPrice((prevState) => {
            return {
              ...prevState,
              Discountable: val
            };
          });
        }}
        
        >
          <FormControlLabel value="0" control={<Radio />} label=" No" />
          <FormControlLabel value="1" control={<Radio />} label="Yes" />
         
        </RadioGroup>
      </FormControl>
      
    </div>
        <div style={center}>
          <Button
            variant="contained"
            color="primary"
            component="span"
            onClick={updatePrice}
          >
            {" "}
            Update{" "}
          </Button>
        </div>
      </div>
      
    </div>
  );
};
export default UpdatePrice;
