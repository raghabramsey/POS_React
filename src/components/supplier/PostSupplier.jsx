import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import {
    loadAllSupllier,
    loadDeleteSupplier, loadPostSupplier
  } from "../../redux/actions/suppliers/supplierAction";

const PostSupplier = () => {
    const dispatch = useDispatch();
    const [supplier, setSupplier] = useState({
        SupplierId: "",
        CompanyName: "",
        FirstName: "",
        LastName: "",
        Phone: "",
        Email: "",
        Code: "",
        Address: "",
        City: "",
        State: "",
        CompanyName: "",
        VatNo: "",
      });
    const postSupplier = async(ev) => {
        await dispatch(loadPostSupplier(supplier))
    }
    return(
        <div>
            <h1>Supplier </h1>
            <form>
        <ListItemText primary="Company Name" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="CompanyName"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, CompanyName: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="First Name" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="FirstName"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, FirstName: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="Last Name" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="LastName"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, LastName: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="Phone" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Phone"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, Phone: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="Email" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Email"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, Email: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="Code" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Code"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, Code: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="Address" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Address"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, Address: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="City" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="City"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, City: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="Country" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="Country"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, Country: val}
            })
          } }
        />
      </form>
      
      <form>
        <ListItemText primary="State" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="State"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, State: val}
            })
          } }
        />
      </form>
      <form>
        <ListItemText primary="VatNo" />
        <TextField
          id="outlined-basic"
          variant="outlined"
          name="VatNo"
          onChange={(e) =>{
            const val= e.target.value;

            setSupplier( prevState => {
              return {...prevState, VatNo: val}
            })
          } }
        />
      </form>
      <form>
        <Button
          variant="contained"
          color="primary"
          component="span"
          onClick={postSupplier}
        >
          {" "}
          Done{" "}
        </Button>
      </form>
      

        </div>
    )
}

export default PostSupplier