import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import { makeStyles } from '@material-ui/core/styles';
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';

import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';
import {postDiscountCategory} from "../../redux/actions/discount/discountCategoryAction";
import {
  loadPostProduct,
  loadAllProduct,
  loadProductDetails,
} from "../../redux/actions/products/productActions";

const useStyles = makeStyles(theme => ({
    formControl: {
      margin: theme.spacing(3),
    },
  }));
  
const PostDiscountCategory = () => {
    const classes = useStyles();
  const dispatch = useDispatch();
 
  const [discountCategory, setDiscountCategory] = useState({
   
    StockId: "",
    DiscountCategoryName: "",
    DiscountType: 0,
    DefaultDiscountPercentage: "",
  
  });

  

  

  const postDiscount = async(ev) => {
      console.log("discountCategory",discountCategory);
    await dispatch(postDiscountCategory(discountCategory));
    alert("posted Discount Category");
  }

  var container = {
    display: "flex",
    flexWrap: "wrap",
    padding: '0 10px',
    "justify-content": "center",
  };
  var child = {
    flex: "1 1 150px",
    flex: "0 1 150px",
    margin: "5px 10px 10px 10px",
  };
  var center = {
    display: "grid",
    "place-items": "center",
    paddingBottom:'20px'
  };
  
  return (
    <div style={{backgroundColor:'#dfdfdf'}}>
      <h1 style={{marginTop:0, paddingTop:'10px'}}>Discount Category</h1>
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
          label="Discount Category Name"
          variant="outlined"
          name="DiscountCategoryName"
          style={{ width: 300 }}
          onChange={(e) => {
            const val = e.target.value;

            setDiscountCategory((prevState) => {
              return { ...prevState, DiscountCategoryName: val };
            });
          }}
        />
        {discountCategory.DiscountType == 1 ?
        <TextField
          type="number"
          id="outlined-basic"
          style={{ width: 300, marginTop:'10px' }}
          variant="outlined"
          label="Default Discount Percentage"
          name="DefaultDiscountPercentage"
          onChange={(e) => {
            const val = e.target.value;

            setDiscountCategory((prevState) => {
              return { ...prevState, DefaultDiscountPercentage: val };
            });
          }}
        />
       
        : null}
        </div>
        <div style={{padding:"10px 20px"}} >
        {/* <FormControl component="fieldset" className={classes.formControl}> */}
        <FormLabel component="legend">Discount On</FormLabel>
        <RadioGroup 
        style={{flexDirection:'row'}}
        aria-label="DiscountType" 
        name="DiscountType" 
        value={discountCategory.DiscountType? discountCategory.DiscountType : 0} 
        onChange={(e) => {
          const val = e.target.value;
          console.log("discountable", e.target.value);
          setDiscountCategory((prevState) => {
            return {
              ...prevState,
              DiscountType: val
            };
          });
        }}
        
        >
          <FormControlLabel value="0" control={<Radio />} label="Selected Item" />
          <FormControlLabel value="1" control={<Radio />} label="Whole Item" />
         
        </RadioGroup>
      {/* </FormControl> */}
       
        </div>
       
      </div>
        <div style={center}>
          <Button
          style={{width:"70%"}}
            variant="contained"
            color="primary"
            component="span"
            onClick={postDiscount}
          >
            {" "}
            Done{" "}
          </Button>
        </div>
      
    </div>
  );
};
export default PostDiscountCategory;
