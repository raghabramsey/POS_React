import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import { makeStyles } from '@material-ui/core/styles';
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormHelperText from '@material-ui/core/FormHelperText';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';
import { loadAllCategory } from "../../redux/actions/category/categoryActions";
import {
  loadAllProduct,
  loadProductDetails,
} from "../../redux/actions/products/productActions";
import { loadAllSupllier } from "../../redux/actions/suppliers/supplierAction";
import {
  loadProductEntryByPage,
  loadPostProductEntry,
} from "../../redux/actions/productentry/productEntryAction";
import { debounce } from '../helper';

const useStyles = makeStyles(theme => ({
  formControl: {
    margin: theme.spacing(3),
  },
}));


const PostProductEntry = () => {
  const dispatch = useDispatch();
  const classes = useStyles();
  const { allProducts, allSuppliers, productDetails } = useSelector(
    (state) => ({
      allProducts: state.allProducts,
      allSuppliers: state.allSuppliers,
      productDetails: state.productDetails,
    })
  );
  const [productEntry, setProductEntry] = useState({
    SupplierId: "",
    ProductId: "",
    ProductDetailId: "",
    BatchNumber: "",
    Quantity: 0,
    Unit: "",
    ManufactureDate: "",
    ExpireDate: "",
    CostAmount: 0,
    DiscountAmount: 0,
    TotalAmount: 0,
    PaidAmount: 0,
    DueAmount: 0,
    SellingPrice: 0,
    MarketPrice: 0,
    LandingPrice: 0,
    Discountable: "0",
    productDetailData: [],
  });
  console.log("productEntry", productEntry);
  const [productDetailData, setProductDetail] = useState([]);
  const [supplier, setSupplier] = useState([]);
  const [product, setProduct] = useState([]);
  

  useEffect(() => {
    dispatch(loadAllProduct());
    dispatch(loadAllSupllier());
    dispatch(loadProductDetails());
  }, []);

  useEffect(() => {
    if (allProducts && allProducts.length > 0) {
      setProduct(allProducts);
    }
  }, [allProducts]);

  useEffect(() => {
    if (allSuppliers && allSuppliers.length > 0) {
      setSupplier(allSuppliers);
    }
  }, [allSuppliers]);

  var container = {
    display: "flex",
  };
  var child = {
    flex: 1,
  };
  var center = {
    display: "grid",
    "place-items": "center",
  };

  const postProductEntry = async (ev) => {
    
    await postData(productEntry)
      dispatch(loadProductEntryByPage());
    alert("post product entry success");
  };
  const postData = useCallback(
		debounce((productEntry) => dispatch(loadPostProductEntry(productEntry)), 600),
		[]
	);

  return (
    <div>
      <div style={container}>
        <div style={child}>
          <form>
            <ListItemText primary="Supplier" />
            <Autocomplete
              id="combo-box-demo"
              name="SupplierId"
              options={supplier}
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e, newValue) => {
                if (newValue) {
                  const val = newValue.SupplierId;
                  setProductEntry((prevState) => {
                    return { ...prevState, SupplierId: val };
                  });
                } else {
                  setSupplier(allSuppliers);
                }
              }}
              getOptionLabel={(option) => option.CompanyName}
              style={{ width: 300 }}
              renderInput={(params) => (
                <TextField {...params} variant="outlined" />
              )}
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
             }}}
              onChange={async (e, newValue) => {
                if (newValue) {
                  const val = newValue.ProductId;
                  const filterProductDetail = productDetails.filter((json) => {
                    return json.ProductId == val;
                  });

                  setProductEntry((prevState) => {
                    return {
                      ...prevState,
                      ProductId: val,
                      productDetailData: filterProductDetail[0].ProductDetail,
                    };
                    
                  });
                  setProductDetail(filterProductDetail[0].ProductDetail)
                } else {
                  setProduct(allProducts);
                }
              }}
              getOptionLabel={(option) => option.ProductName}
              style={{ width: 300 }}
              renderInput={(params) => (
                <TextField {...params} variant="outlined" />
              )}
            />
          </form>
          <form>
            <ListItemText primary="Product Detail" />
            <Autocomplete
              id="combo-box-demo"
              name="productDetailId"
              options={productDetailData}
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e, newValue) => {
                if (newValue) {
                  const val = newValue.ProductDetailId;
                  setProductEntry((prevState) => {
                    return { ...prevState, ProductDetailId: val };
                  });
                }
                else{
                  setProductDetail(productEntry.productDetailData)
                }
              }}
              getOptionLabel={(option) => option.ProductDetail}
              style={{ width: 300 }}
              renderInput={(params) => (
                <TextField {...params} variant="outlined" />
              )}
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
                console.log(
                  "productDetailData",
                  productEntry.productDetailData
                );

                setProductEntry((prevState) => {
                  return { ...prevState, BatchNumber: val };
                });
              }}
            />
          </form> */}

         
          <form>
            <ListItemText primary="Unit" />
            <TextField
              id="outlined-basic"
              variant="outlined"
              name="Unit"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;

                setProductEntry((prevState) => {
                  return { ...prevState, Unit: val };
                });
              }}
            />
          </form>
          <form>
            <ListItemText primary="Manufacture Date" />
            <TextField
              type="date"
              id="outlined-basic"
              variant="outlined"
              placeholder="YYYY-MM-DD"
              name="ManufactureDate"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;

                setProductEntry((prevState) => {
                  return { ...prevState, ManufactureDate: val };
                });
              }}
            />
          </form>
          <form>
            <ListItemText primary="Expire Date" />
            <TextField
              type="date"
              id="outlined-basic"
              variant="outlined"
              name="ExpireDate"
              placeholder="YYYY-MM-DD"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;

                setProductEntry((prevState) => {
                  return { ...prevState, ExpireDate: val };
                });
              }}
            />
          </form>
        </div>
        <div style={child}>
        <form>
            <ListItemText primary="Quantity" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="Quantity"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;

                setProductEntry((prevState) => {
                  return { ...prevState, Quantity: parseInt(val) };
                });
              }}
            />
          </form>
          {/* <form>
            <ListItemText primary="Cost Amount" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="CostAmount"
              onChange={(e) => {
                const val = e.target.value;

                setProductEntry((prevState) => {
                  return { ...prevState, CostAmount: parseInt(val) };
                });
              }}
            />
          </form> */}

          <form>
            <ListItemText primary="Total Amount" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="TotalAmount"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;
                setProductEntry((prevState) => {
                  return { ...prevState, 
                    CostAmount: parseInt(val),
                    TotalAmount: parseInt(val) };
                });
              }}
            />
          </form>

          <form>
            <ListItemText primary="Selling Price" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="SellingPrice"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;
                setProductEntry((prevState) => {
                  return {
                    ...prevState,
                    SellingPrice: parseInt(val),
                    LandingPrice: parseInt(
                      productEntry.TotalAmount / productEntry.Quantity
                    ),
                  };
                });
              }}
            />
          </form>
          {/* <form>
            <ListItemText primary="Market Price" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="MarketPrice"
              onChange={(e) => {
                const val = e.target.value;
                setProductEntry((prevState) => {
                  return { ...prevState, MarketPrice: parseInt(val) };
                });
              }}
            />
          </form> */}

          <form>
            <ListItemText primary="Paid Amount" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="PaidAmount"
              onKeyPress={(e) => {if( e.key === 'Enter') {
                e.preventDefault(); 
             }}}
              onChange={(e) => {
                const val = e.target.value;

                setProductEntry((prevState) => {
                  return {
                    ...prevState,
                    PaidAmount: parseInt(val),
                    DueAmount: parseInt(
                      productEntry.TotalAmount - productEntry.PaidAmount
                    ),
                    DiscountAmount: parseInt(
                      productEntry.CostAmount - productEntry.TotalAmount
                    ),
                  };
                });
              }}
            />
          </form>

          <div>
      <FormControl component="fieldset" className={classes.formControl}>
        <FormLabel component="legend">Discountable</FormLabel>
        <RadioGroup 
        aria-label="gender" 
        name="gender1" 
        value={productEntry.Discountable? productEntry.Discountable : 0} 
        onChange={(e) => {
          const val = e.target.value;
          console.log("discountable", e.target.value);
          setProductEntry((prevState) => {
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


        </div>
        <div style={child}>
          <form>
            <ListItemText primary="Discount Amount" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="DiscountAmount"
              value={productEntry.CostAmount - productEntry.TotalAmount}
            />
          </form>
          <form>
            <ListItemText primary="Landing Price" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="LandingPrice"
              value={productEntry.TotalAmount / productEntry.Quantity}
            />
          </form>
          <form>
            <ListItemText primary="Profit Margin" />
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
              name="ProfitMargin"
              value={
                ((productEntry.SellingPrice - productEntry.LandingPrice) *
                  100) /
                productEntry.SellingPrice
              }
            />
          </form>
          <form>
            <ListItemText primary="Due Amount" />
            <TextField
              id="outlined-basic"
              variant="outlined"
              name="DueAmount"
              value={productEntry.TotalAmount - productEntry.PaidAmount}
            />
          </form>
        </div>
      </div>
      <div>
        <Button
          style={center}
          variant="contained"
          color="primary"
          component="span"
          onClick={postProductEntry}
        >
          {" "}
          Done{" "}
        </Button>
      </div>
    </div>
  );
};
export default PostProductEntry;
