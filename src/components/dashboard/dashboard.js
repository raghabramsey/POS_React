import React, { useEffect } from "react";
import clsx from "clsx";
import { makeStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Drawer from "@material-ui/core/Drawer";
import Box from "@material-ui/core/Box";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import List from "@material-ui/core/List";
import Typography from "@material-ui/core/Typography";
import Divider from "@material-ui/core/Divider";
import IconButton from "@material-ui/core/IconButton";
import Badge from "@material-ui/core/Badge";
import Container from "@material-ui/core/Container";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import Link from "@material-ui/core/Link";
import MenuIcon from "@material-ui/icons/Menu";
import ChevronLeftIcon from "@material-ui/icons/ChevronLeft";
import NotificationsIcon from "@material-ui/icons/Notifications";
import { mainListItems, secondaryListItems } from "./list";
import Chart from "./Chart";
import Deposits from "./Deposits";
import Orders from "./Orders";
import ProductEntry from "../productEntry/ProductEntry";
import Stock from "../stock/Stock";
import Bill from "../pos/Bill";
import User from "../user/User"
import Home from "../Home/home";
import MenuList from "./MenuList";
import Message from "../Home/Message";
import Customer from "../customer/Customer";
import Supplier from "../supplier/Supplier";
import Product from "../product/Product";
import BillTable from "../pos/BillTable";
import Discount from "../Discount/Discount"
import SalesTable from "../Sales/SalesTable";
import AdminSalesTable from "../AdminSales/AdminSalesTable";
import JournalTable from "../Journal/JournalTable";
import SalesReportTable from "../salesReport/salesreport";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import authService from "../../services/authService";
import NewProductEntry from "../productEntry/NewProductentry";
import StockTableMobile from "../stock/StockTableMobile";
import Advisory from "../productEntry/Advisory"
import QRProductEntry from "../productEntry/QRProductEntry";
import BasicCard from "../customer/BasicCard"
import DamagedProductTable from "../DamagedProduct/DamagedproductTable";
import DamagedProduct from "../DamagedProduct/DamgedProduct";
import DailySalesReportTable from "../DailySalesReport/dailySalesReport"
const drawerWidth = 240;

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    background: "../../images/ttt.jpg",
    width :"100%",
  },
  toolbar: {
    paddingRight: 24, // keep right padding when drawer closed
  },
  toolbarIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: "0 8px",
    ...theme.mixins.toolbar,
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  appBarShift: {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  menuButton: {
    marginRight: 36,
  },
  menuButtonHidden: {
    display: "none",
  },
  title: {
    flexGrow: 1,
  },
  drawerPaper: {
    position: "relative",
    whiteSpace: "nowrap",
    width: drawerWidth,
    
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  drawerPaperClose: {
    overflowX: "hidden",
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    width: theme.spacing(7),
    [theme.breakpoints.up("sm")]: {
      width: theme.spacing(9),
    },
  },
  appBarSpacer: theme.mixins.toolbar,
  content: {
    flexGrow: 1,
    height: "100vh",
    overflow: "auto",
  },
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },
  paper: {
    padding: theme.spacing(2),
    display: "flex",
    overflow: "auto",
    flexDirection: "column",
  },
  fixedHeight: {
    height: 240,
  },
}));

export default function Dashboard() {
  const classes = useStyles();
  const [open, setOpen] = React.useState(true);
  const [component, setComponent] = React.useState("");

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const handleDrawerClose = () => {
    setOpen(false);
  };

  const Random = (componentName) => {
    setComponent(componentName);
  };

  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);
  var body = {
    "background-color": "steelblue",
  };

  const handleLogout = () => {
    authService.logout();
    window.location.reload();
  };

  return (
    <div className={classes.root}>
      <CssBaseline />
      <AppBar
        position="absolute"
        className={clsx(classes.appBar, open && classes.appBarShift)}
      >
        <Toolbar className={classes.toolbar}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            className={clsx(
              classes.menuButton,
              open && classes.menuButtonHidden
            )}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            component="h1"
            variant="h6"
            color="inherit"
            noWrap
            className={classes.title}
          >
            <span className="material-icons" style={{ padding: "15px" }}>
              flutter_dash
            </span>
            {component}
          </Typography>
          {/* <IconButton color="inherit">
            <Badge badgeContent={10} color="secondary">
              <NotificationsIcon />
            </Badge>
          </IconButton> */}

          <ExitToAppIcon onClick={handleLogout}></ExitToAppIcon>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        classes={{
          paper: clsx(classes.drawerPaper, !open && classes.drawerPaperClose),
        }}
        open={open}
      >
        <div className={classes.toolbarIcon}>
          <IconButton onClick={handleDrawerClose}>
            <ChevronLeftIcon />
          </IconButton>
        </div>
        <Divider />
        <List>
          <MenuList triggerParent={Random} />{" "}
        </List>
        <Divider />
        <List>{secondaryListItems}</List>
      </Drawer>
      <main className={classes.content}>
        <div className={classes.appBarSpacer} />
        <Container maxWidth="lg" className={classes.container}>
          <Grid container spacing={3}>
            {/* Recent Orders */}
            <Grid item xs={12}>
              <Paper className={classes.paper}>
                {component == "Products" ? (
                  <div>
                    <Stock></Stock>
                  </div>
                ) : component == "ProductEntry" ? (
                  <div>
                    <ProductEntry></ProductEntry>
                  </div>
                ) : component == "Product" ? (
                  <div>
                    <Product />
                  </div>
                ) : component == "Stock" ? (
                  <div>
                    <Stock />
                  </div>
                ) : component == "Journal" ? (
                  <div>
                    <JournalTable />
                  </div>
                ) :component == "Order" ? (
                  <div>
                    <Discount />
                  </div>
                ) : component == "Supplier" ? (
                  <div>
                    <Supplier />
                  </div>
                ): component == "DailySalesReportTable" ? (
                  <div>
                    <DailySalesReportTable></DailySalesReportTable>
                  </div>
                ) : component == "ViewBill" ? (
                  <div>
                    <BillTable />
                  </div>
                ) : component == "Customer" ? (
                  <div>
                    <Customer></Customer>
                  </div>
                ) : component == "Sales" ? (
                  <div>
                    <SalesTable></SalesTable>
                  </div>
                ): component == "DamagedProduct" ? (
                  <div>
                  <DamagedProduct></DamagedProduct>
                  </div>
                ): component == "SalesReportTable" ? (
                  <div>
                    <SalesReportTable></SalesReportTable>
                  </div>
                ):
                component == "AdminSales" ? (
                  <div>
                    <StockTableMobile></StockTableMobile>
                  </div>
                ):
                component == "Advisory" ? (
                  <div>
                    <Advisory></Advisory>
                  </div>
                ):
                component == "NewProductEntry" ? (
                  <div>
                    <NewProductEntry></NewProductEntry>
                  </div>
                ):
                component == "QRProductEntry" ? (
                  <div>
                    <QRProductEntry></QRProductEntry>
                  </div>
                ): component == "User" ? (
                  <div>
                    <User></User>
                  </div>
                ): component == "NewBill" ? (
                  <div>
                    <Bill></Bill>
                  </div>
                ) : (
                  <div>
                    {/* Chart */}
                    <Grid item xs={12}>
                      <Paper className={fixedHeightPaper}>
                        <Chart />
                      </Paper>
                    </Grid>
                    <BillTable />
                  </div>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </main>
    </div>
  );
}