import React, { useState, useEffect, useRef  } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";

import { loadAllCustomerCategory } from "../../redux/actions/customerCategory/customerCategoryAction";
import {
  loadPostCustomer,
  loadAllCustomer,
} from "../../redux/actions/customer/customerAction";

const PostCustomer = () => {
  const dispatch = useDispatch();
  const inputRef = useRef(null);
  const { allCustomerCategory } = useSelector((state) => ({
    allCustomerCategory: state.allCustomerCategory,
  }));

  const [customer, setCustomer] = useState({
    CustomerCategoryId: "",
    FirstName: "",
    LastName: "",
    Address: "",
    Phone: "",
    Email: "",
  });

  const [customerCategory, setCustomerCategory] = useState([]);

  const postCustomer = async (ev) => {
    await dispatch(loadPostCustomer(customer));
    await dispatch(loadAllCustomer());
  };

  useEffect(() => {
    dispatch(loadAllCustomerCategory());
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (allCustomerCategory && allCustomerCategory.length > 0) {
      setCustomerCategory(allCustomerCategory);
    }
  }, [allCustomerCategory]);

  return (
    <div>
      <h1> Customer </h1>
      {/* <input ref={counterEl} type="text" /> */}
      <form>
        <ListItemText primary="First Name" />
        <TextField
          inputRef={inputRef}
          id="outlined-basic"
          variant="outlined"
          name="FirstName"
          onChange={(e) => {
            const val = e.target.value;

            setCustomer((prevState) => {
              return { ...prevState, FirstName: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="Last Name" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="LastName"
          onChange={(e) => {
            const val = e.target.value;

            setCustomer((prevState) => {
              return { ...prevState, LastName: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="Customer Category" />
        <Autocomplete
          id="combo-box-demo"
          name="CustomerCategoryId"
          options={customerCategory}
          onChange={(e, newValue) => {
            if (newValue) {
              const val = newValue.CustomerCategoryId;
              setCustomer((prevState) => {
                return { ...prevState, CustomerCategoryId: val };
              });
            } else {
              setCustomerCategory(allCustomerCategory);
            }
          }}
          getOptionLabel={(option) => option.CategoryName}
          style={{ width: 300 }}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
        />
      </form>
      <form>
        <ListItemText primary="Address" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Address"
          onChange={(e) => {
            const val = e.target.value;

            setCustomer((prevState) => {
              return { ...prevState, Address: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="Phone" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Phone"
          onChange={(e) => {
            const val = e.target.value;

            setCustomer((prevState) => {
              return { ...prevState, Phone: val };
            });
          }}
        />
      </form>
      <form>
        <ListItemText primary="Email" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Email"
          onChange={(e) => {
            const val = e.target.value;

            setCustomer((prevState) => {
              return { ...prevState, Email: val };
            });
          }}
        />
      </form>
      <form>
        <Button
          variant="contained"
          color="primary"
          component="span"
          onClick={postCustomer}
        >
          {" "}
          Done{" "}
        </Button>
      </form>
    </div>
  );
};
export default PostCustomer;
