import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";

import {
  loadPostUser,
  loadAllUserRoles,
} from "../../redux/actions/user/userAction";
import {
  loadPostCustomer,
  loadAllCustomer,
} from "../../redux/actions/customer/customerAction";

const PostCustomer = () => {
  const dispatch = useDispatch();
  const inputRef = useRef(null);

  const { allUserRoles } = useSelector((state) => ({
    allUserRoles: state.allUserRoles,
  }));

  const [user, setUser] = useState({
    UserRoleId: "",
    UserName:"",
    FirstName: "",
    MiddleName: "",
    LastName: "",
    HomeAddress: "",
    PhoneNumber: "",
    MobileNumber: "",
    EmailAddress: "",
    Password: "",
  });

  const [userRole, setUserRole] = useState([]);

  const postUser = async (ev) => {
    await dispatch(loadPostUser(user));
    await dispatch(loadAllCustomer());
  };

  useEffect(() => {
    dispatch(loadAllUserRoles());
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (allUserRoles && allUserRoles.length > 0) {
      setUserRole(allUserRoles);
    }
  }, [allUserRoles]);

  var container = {
    display: "flex",
    padding: 10,
  };
  var child = {
    flex: 1,
  };

  return (
    <div>
      <div style={container}>
        <div style={child}>
          <TextField
            inputRef={inputRef}
            id="outlined-basic"
            label="User Name"
            variant="outlined"
            name="UserName"
            onChange={(e) => {
              const val = e.target.value;

              setUser((prevState) => {
                return { ...prevState, UserName: val };
              });
            }}
          />
        </div>
        <div style={child}>
        <TextField
       
            id="outlined-basic"
            label="First Name"
            variant="outlined"
            name="FirstName"
            onChange={(e) => {
              const val = e.target.value;

              setUser((prevState) => {
                return { ...prevState, FirstName: val };
              });
            }}
          />
        </div>
        <div style={child}>
          <TextField
            id="outlined-basic"
            variant="outlined"
            label="LastName"
            name="LastName"
            onChange={(e) => {
              const val = e.target.value;

              setUser((prevState) => {
                return { ...prevState, LastName: val };
              });
            }}
          />
        </div>
      </div>

      <div style={container}>
          <div style={child}>
          <TextField
          id="outlined-basic"
          variant="outlined"
          label="Address"
          name="Address"
          onChange={(e) => {
            const val = e.target.value;

            setUser((prevState) => {
              return { ...prevState, HomeAddress: val };
            });
          }}
        />
          </div>
          
          <div style={child}>
          <TextField
          id="outlined-basic"
          variant="outlined"
          label="PhoneNumber"
          name="PhoneNumber"
          onChange={(e) => {
            const val = e.target.value;

            setUser((prevState) => {
              return { ...prevState, PhoneNumber: val };
            });
          }}
        />
          </div>
          <div style={child}>
          <TextField
          id="outlined-basic"
          variant="outlined"
          name="MobileNumber"
          label="MobileNumber"
          onChange={(e) => {
            const val = e.target.value;

            setUser((prevState) => {
              return { ...prevState, MobileNumber: val };
            });
          }}
        />
          </div>
      </div>

      <div style={container}>
          <div style={child}>
          <Autocomplete
          id="combo-box-demo"
          name="UserRoleId"
          options={userRole}
         
          onChange={(e, newValue) => {
            if (newValue) {
              const val = newValue.UserRoleId;
              setUser((prevState) => {
                return { ...prevState, UserRoleId: val };
              });
            } else {
              setUserRole(allUserRoles);
            }
          }}
          getOptionLabel={(option) => option.RoleName}
          style={{ width: 200 }}
          renderInput={(params) => <TextField {...params}    label="User Roles" variant="outlined" />}
        />
          </div>
          <div style={child}>
          <TextField
          id="outlined-basic"
          variant="outlined"
          name="Email"
          label="Email"
          onChange={(e) => {
            const val = e.target.value;

            setUser((prevState) => {
              return { ...prevState, EmailAddress: val };
            });
          }}
        />
          </div>
          <div style={child}>
          <TextField
          type="password"
          id="outlined-basic"
          variant="outlined"
          name="Password"
          label="Password"
          onChange={(e) => {
            const val = e.target.value;

            setUser((prevState) => {
              return { ...prevState, Password: val };
            });
          }}
        />
          </div>
      </div>
     
      <form>
        <Button
          variant="contained"
          color="primary"
          component="span"
          onClick={postUser}
        >
          {" "}
          Done{" "}
        </Button>
      </form>
    </div>
  );
};
export default PostCustomer;
