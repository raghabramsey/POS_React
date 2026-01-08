
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import ListItemText from "@material-ui/core/ListItemText";
import Button from "@material-ui/core/Button";
import Typography from "@material-ui/core/Typography";
import Snackbar from "@material-ui/core/Snackbar";
import MuiAlert from "@material-ui/lab/Alert";
import { makeStyles } from "@material-ui/core/styles";
import {
  loadAllProduct,
  loadProductDetails,
  loadPostadvisory
} from "../../redux/actions/products/productActions";

const useStyles = makeStyles((theme) => ({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: theme.spacing(3),
    marginTop: theme.spacing(4),
    padding: theme.spacing(3),
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#fafafa",
    maxWidth: "900px",
    margin: "auto",
  },
  header: {
    fontWeight: "bold",
    marginBottom: theme.spacing(2),
    color: "#1976d2",
  },
  row: {
    display: "flex",
    justifyContent: "center",
    gap: theme.spacing(3),
    flexWrap: "wrap",
    width: "100%",
  },
  field: {
    flex: "1",
    minWidth: "300px",
  },
  button: {
    marginTop: theme.spacing(2),
    width: "200px",
  },
}));

// MUI Alert wrapper
function Alert(props) {
  return <MuiAlert elevation={6} variant="filled" {...props} />;
}

const Advisory = () => {
  const dispatch = useDispatch();
  const classes = useStyles();

  const [productEntry, setProductEntry] = useState({
    ProductId: "",
    ProductDetailId: "",
    HealthAdvisory: "",
    ReferenceLinks: "",
    productDetailData: [],
  });

  // Snackbar state
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackSeverity, setSnackSeverity] = useState("success"); // 'success' | 'error' | 'warning' | 'info'
  const [snackMessage, setSnackMessage] = useState("");

  const { allProducts, productDetails } = useSelector((state) => ({
    allProducts: state.allProducts,
    productDetails: state.productDetails,
  }));

  const [productDetailData, setProductDetail] = useState([]);

  useEffect(() => {
    dispatch(loadAllProduct());
    dispatch(loadProductDetails());
  }, [dispatch]);

  const handleSnackClose = (_, reason) => {
    if (reason === "clickaway") return;
    setSnackOpen(false);
  };

  const postProductEntry = async (ev) => {
    ev.preventDefault();

    // Basic client-side validation
    if (!productEntry.ProductId || !productEntry.ProductDetailId) {
      setSnackSeverity("warning");
      setSnackMessage("Please select both Product and Product Detail.");
      setSnackOpen(true);
      return;
    }
    if (!productEntry.HealthAdvisory?.trim()) {
      setSnackSeverity("warning");
      setSnackMessage("Please enter a Health Advisory.");
      setSnackOpen(true);
      return;
    }

    try {
      // Map ReferenceLinks to 'reference' expected by API if needed
      const payload = {
        ProductId: productEntry.ProductId,
        ProductDetailId: productEntry.ProductDetailId,
        HealthAdvisory: productEntry.HealthAdvisory,
        Reference: productEntry.ReferenceLinks, // adjust to your API’s expected field name
      };

      const response = await dispatch(loadPostadvisory(payload));

      // If using redux-thunk or redux-toolkit, response may be like:
      // { type: '...', payload: { ok: true, message: 'Record updated successfully' } }
      const message =
        response?.payload?.message ||
        response?.payload?.result ||
        "Operation completed.";

      const ok =
        typeof response?.payload?.ok === "boolean"
          ? response.payload.ok
          : !String(message).toLowerCase().startsWith("error");

      setSnackSeverity(ok ? "success" : "error");
      setSnackMessage(message);
      setSnackOpen(true);

      // Optional: clear fields after success
      if (ok) {
        setProductEntry((prev) => ({
          ...prev,
          HealthAdvisory: "",
          ReferenceLinks: "",
        }));
      }
    } catch (err) {
      setSnackSeverity("error");
      setSnackMessage(err?.message || "Something went wrong. Please try again.");
      setSnackOpen(true);
    }
  };

  return (
    <div className={classes.container}>
      {/* Header */}
      <Typography variant="h5" className={classes.header}>
        Health Advisory Section
      </Typography>

      {/* Row 1: Product & Product Detail */}
      <div className={classes.row}>
        <div className={classes.field}>
          <ListItemText primary="Product" />
          <Autocomplete
            options={allProducts}
            getOptionLabel={(option) => option.ProductName}
            onChange={(e, newValue) => {
              if (newValue) {
                const val = newValue.ProductId;
                const filterProductDetail = productDetails.filter(
                  (json) => json.ProductId === val
                );
                const details = filterProductDetail?.[0]?.ProductDetail || [];
                setProductEntry((prevState) => ({
                  ...prevState,
                  ProductId: val,
                  productDetailData: details,
                }));
                setProductDetail(details);
              }
            }}
            renderInput={(params) => <TextField {...params} variant="outlined" />}
          />
        </div>

        <div className={classes.field}>
          <ListItemText primary="Product Detail" />
          <Autocomplete
            options={productDetailData}
            getOptionLabel={(option) => option.ProductDetail}
            onChange={(e, newValue) => {
              if (newValue) {
                const val = newValue.ProductDetailId;
                setProductEntry((prevState) => ({
                  ...prevState,
                  ProductDetailId: val,
                }));
              }
            }}
            renderInput={(params) => <TextField {...params} variant="outlined" />}
          />
        </div>
      </div>

      {/* Row 2: Health Advisory & Reference Links */}
      <div className={classes.row}>
        <div className={classes.field}>
          <ListItemText primary="Health Advisory" />
          <TextField
            variant="outlined"
            placeholder="Write health advisory here"
            multiline
            rows={3}
            fullWidth
            value={productEntry.HealthAdvisory}
            onChange={(e) =>
              setProductEntry((prevState) => ({
                ...prevState,
                HealthAdvisory: e.target.value,
              }))
            }
          />
        </div>

        <div className={classes.field}>
          <ListItemText primary="Reference Links" />
          <TextField
            variant="outlined"
            placeholder="Enter reference links (comma or semicolon separated)"
            fullWidth
            value={productEntry.ReferenceLinks}
            onChange={(e) =>
              setProductEntry((prevState) => ({
                ...prevState,
                ReferenceLinks: e.target.value,
              }))
            }
          />
        </div>
      </div>

      {/* Send Button */}
      <Button
        className={classes.button}
        variant="contained"
        color="primary"
        onClick={postProductEntry}
      >
        Send
      </Button>

      {/* Snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={3500}
        onClose={handleSnackClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={handleSnackClose} severity={snackSeverity}>
          {snackMessage}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default Advisory;
