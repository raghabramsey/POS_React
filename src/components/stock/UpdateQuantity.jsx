import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import {loadUpdateQuantity, loadAllStock} from "../../redux/actions/stock/stockActions";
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


const UpdateQuantity = () => {
  const dispatch = useDispatch();
  const { allStocks } = useSelector((state) => ({
    allStocks: state.allStocks,
  }));
  const [qty, setQty] = useState({
   
    StockId: "",
    quantity: "",
    returnedquantity: "",
    soldquantity: "",
    damagedquantity: 0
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

  const updateqty = async(ev) => {
    await dispatch(loadUpdateQuantity(qty.StockId, qty));
    alert("update Price",qty.StockId, qty);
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
      <h1>Update Qty</h1>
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
            setQty((prevState) => {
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
          label="Quantity"
          variant="outlined"
          name="quantity"
          onChange={(e) => {
            const val = e.target.value;

            setQty((prevState) => {
              return { ...prevState, quantity: val };
            });
          }}
        />
       
        </div>
        <div style={child}>
        <TextField
          type="number"
          id="outlined-basic"
          variant="outlined"
          label="Returned qty"
          name="returnedquantity"
          onChange={(e) => {
            const val = e.target.value;

            setQty((prevState) => {
              return { ...prevState, returnedquantity: val };
            });
          }}
        />
        </div>
        <div style={child}>
        <TextField
          type="number"
          id="outlined-basic"
          variant="outlined"
          label="damaged qty"
          name="damagedquantity"
          onChange={(e) => {
            const val = e.target.value;

            setQty((prevState) => {
              return { ...prevState, damagedquantity: val };
            });
          }}
        />
        </div>
            <div style={center}>
          <Button
            variant="contained"
            color="primary"
            component="span"
            onClick={updateqty}
          >
            {" "}
            Update Qty{" "}
          </Button>
        </div>
      </div>
      
    </div>
  );
};
export default UpdateQuantity;
