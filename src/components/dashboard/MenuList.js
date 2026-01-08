import React, { Component } from "react";
import axios from "axios";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import ListSubheader from "@material-ui/core/ListSubheader";
import DashboardIcon from "@material-ui/icons/Dashboard";
import ShoppingCartIcon from "@material-ui/icons/ShoppingCart";
import PeopleIcon from "@material-ui/icons/People";
import LayersIcon from "@material-ui/icons/Layers";
import StoreIcon from "@material-ui/icons/Store";
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import HistoryIcon from "@material-ui/icons/History";
import GroupAddIcon from "@material-ui/icons/GroupAdd";
import BusinessIcon from "@material-ui/icons/Business";
import LocalOfferIcon from '@material-ui/icons/LocalOffer';
import AssignmentIcon from "@material-ui/icons/Assignment";
import AddCircleIcon from "@material-ui/icons/AddCircle";
import AccountBalanceIcon from '@material-ui/icons/AccountBalance';
import AttachMoneyIcon from '@material-ui/icons/AttachMoney';
import Home from "../Home/home";
import { NavLink } from "react-router-dom";

export class MenuList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      redirectToReferrer: false,
      clicked: false,
    };
  }
  submitHandler = (e) => {
    this.setState({ redirectToReferrrer: true });
  };

  render() {
    console.log("aaaa", this.props);

    const hello = "Say that you love me";

    return (
      <div>
        <ListItem button onClick={() => this.props.triggerParent("NewBill")}>
          <ListItemIcon>
            <ShoppingCartIcon />
          </ListItemIcon>

          <ListItemText primary="NewBill" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("ViewBill")}>
          <ListItemIcon>
            <HistoryIcon />
          </ListItemIcon>
          <ListItemText primary="View Bill" />
        </ListItem>
        <ListItem
          button
          onClick={() => this.props.triggerParent("ProductEntry")}
        >
          <ListItemIcon>
            <BusinessIcon />
          </ListItemIcon>
          <ListItemText primary="Product Entry" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("NewProductEntry")}>
          <ListItemIcon>
            <AttachMoneyIcon />
          </ListItemIcon>
          <ListItemText primary="New Productentry" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("QRProductEntry")}>
          <ListItemIcon>
            <BusinessIcon />
          </ListItemIcon>
          <ListItemText primary="QRProductentry" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("Stock")}>
          <ListItemIcon>
            <StoreIcon />
          </ListItemIcon>
          <ListItemText primary="Stock" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("Order")}>
          <ListItemIcon>
            <LocalOfferIcon />
          </ListItemIcon>
          <ListItemText primary="Order" />
        </ListItem>

        <ListItem button onClick={() => this.props.triggerParent("Customer")}>
          <ListItemIcon>
            <GroupAddIcon />
          </ListItemIcon>
          <ListItemText primary="Customer" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("User")}>
          <ListItemIcon>
            <GroupAddIcon />
          </ListItemIcon>
          <ListItemText primary="User" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("Advisory")}>
          <ListItemIcon>
            <PrecisionManufacturingIcon />
          </ListItemIcon>
          <ListItemText primary="Advisory" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("Product")}>
          <ListItemIcon>
            <AddCircleIcon />
          </ListItemIcon>
          <ListItemText primary="Product" />
        </ListItem>

        <ListItem button onClick={() => this.props.triggerParent("Supplier")}>
          <ListItemIcon>
            <PeopleIcon />
          </ListItemIcon>
          <ListItemText primary="Supplier" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("Journal")}>
          <ListItemIcon>
            <AccountBalanceIcon />
          </ListItemIcon>
          <ListItemText primary="Journal" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("DamagedProduct")}>
          <ListItemIcon>
            <AddCircleIcon />
          </ListItemIcon>
          <ListItemText primary="DamagedProduct" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("Sales")}>
          <ListItemIcon>
            <AttachMoneyIcon />
          </ListItemIcon>
          <ListItemText primary="Daily Sales" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("SalesReportTable")}>
          <ListItemIcon>
            <AttachMoneyIcon />
          </ListItemIcon>
          <ListItemText primary="Sales Report" />
        </ListItem>

        <ListItem button onClick={() => this.props.triggerParent("DailySalesReportTable")}>
          <ListItemIcon>
            <AttachMoneyIcon />
          </ListItemIcon>
          <ListItemText primary="Daily Sales Report" />
        </ListItem>
       
        <ListItem button onClick={() => this.props.triggerParent("AdminSales")}>
          <ListItemIcon>
            <AttachMoneyIcon />
          </ListItemIcon>
          <ListItemText primary="Mobile Stock" />
        </ListItem>
        <ListItem button onClick={() => this.props.triggerParent("Home")}>
          <ListItemIcon>
            <LayersIcon />
          </ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
      </div>
    );
  }
}

export default MenuList;