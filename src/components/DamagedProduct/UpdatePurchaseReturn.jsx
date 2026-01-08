import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import {loadUpdatePrice, loadAllStock} from "../../redux/actions/stock/stockActions";

import { makeStyles } from '@material-ui/core/styles';
import {loadAllDamagedProductByPage, loadUpdatePurchaseReturn} from "../../redux/actions/DamagedProduct/damagedProductAction"


const useStyles = makeStyles(theme => ({
  formControl: {
    margin: theme.spacing(3),
  },
}));


const UpdatePurchaseReturn = () => {
  const dispatch = useDispatch();
  const { allStocks } = useSelector((state) => ({
    allStocks: state.allStocks,
  }));
  const [purchaseReturn, setPurchaseReturn] = useState({
   
    Barcode: "",
    ReturnQuantity: "",
    
  });
  const classes = useStyles();
  
  const [stock, setStock] = useState([]);

  const [data, setData] = React.useState({page:0, pageSize:5, totalPage:10, search:'' });

  const [damagedProduct, setDamagedProduct] = useState([])
  

  const { allDamagedProduct } = useSelector((state) => ({
    allDamagedProduct: state.allDamagedProduct,
  }));

  useEffect(() => {
    dispatch(loadAllDamagedProductByPage(data.page+1, data.search));
  }, [data.page, data.search]);

  useEffect(() => {
    if (allDamagedProduct && allDamagedProduct.length > 0) {
      setDamagedProduct(allDamagedProduct);
      setData({...data, totalPage:allDamagedProduct[0].Total})
    }
  }, [allDamagedProduct]);

  

  const updatePurchaseReturn = async(ev) => {
    await dispatch(loadUpdatePurchaseReturn( purchaseReturn));
    alert("updated purchase return", purchaseReturn);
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
      <h1>Update Purchase Return</h1>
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
        <TextField
          
          id="outlined-basic"
          variant="outlined"
          label="Barcode"
          name="Barcode"
          onChange={(e) => {
            const val = e.target.value;

            setPurchaseReturn((prevState) => {
              return { ...prevState, Barcode: val };
            });
          }}
        />
        </div>
        <div style={child}>
        <TextField
          type="number"
          id="outlined-basic"
          label="purchase Return"
          variant="outlined"
          name="ReturnQty"
          onChange={(e) => {
            const val = e.target.value;

            setPurchaseReturn((prevState) => {
              return { ...prevState, ReturnQuantity: val };
            });
          }}
        />
       
        </div>
       
        <div style={center}>
          <Button
            variant="contained"
            color="primary"
            component="span"
            onClick={updatePurchaseReturn}
          >
            {" "}
            Update{" "}
          </Button>
        </div>
      </div>
      
    </div>
  );
};
export default UpdatePurchaseReturn;
