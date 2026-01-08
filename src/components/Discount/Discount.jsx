
// src/components/Discount.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import { loadProductDetailLowOnStock } from "../../redux/actions/productentry/productEntryAction";

const Discount = () => {
  const dispatch = useDispatch();
  const lowStockItems = useSelector((state) => state.allProductEntry);

  const [items, setItems] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Search dialog states
  const [openSearchDialog, setOpenSearchDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    dispatch(loadProductDetailLowOnStock());
  }, [dispatch]);

  useEffect(() => {
    if (Array.isArray(lowStockItems) && lowStockItems.length > 0) {
      setItems(lowStockItems.map(it => ({ ...it })));
    } else {
      setItems([]);
    }
  }, [lowStockItems]);

  const handleAddClick = (item) => {
    alert(`Add clicked for ${item.productdetail}`);
    setItems(prev =>
      prev.filter(i =>
        item.guid ? i.guid !== item.guid : i.productdetailid !== item.productdetailid
      )
    );
  };

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setOpenDialog(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:8001/ProductDetails/${itemToDelete.guid}`);
      setItems(items.filter(i => i.guid !== itemToDelete.guid));
      alert(`${itemToDelete.productdetail} deleted successfully!`);
    } catch (error) {
      alert(`Failed to delete ${itemToDelete.productdetail}.`);
    } finally {
      setOpenDialog(false);
    }
  };

  const handleQuantityChange = (idObj, newQty) => {
    setItems(prev =>
      prev.map(item => {
        const match =
          (idObj.guid && item.guid === idObj.guid) ||
          (!idObj.guid && item.productdetailid === idObj.productdetailid);
        return match ? { ...item, quantity: newQty } : item;
      })
    );
  };

  // Search functionality (basic)
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    try {
      const { data } = await axios.get("http://localhost:8001/ProductDetails/search", {
        params: { q: searchQuery }
      });
      setSearchResults(Array.isArray(data) ? data : []);
    } catch (error) {
      alert("Search failed. Please try again.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        <h2>Low Stock Items</h2>
        <Button
          variant="outlined"
          startIcon={<SearchIcon />}
          onClick={() => setOpenSearchDialog(true)}
        >
          Search Medicine
        </Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Product Name</strong></TableCell>
              <TableCell><strong>Product Detail</strong></TableCell>
              <TableCell><strong>Quantity</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => {
              const rowKey = item.guid || item.productdetailid;
              const idObj = item.guid ? { guid: item.guid } : { productdetailid: item.productdetailid };

              return (
                <TableRow key={rowKey}>
                  <TableCell>{item.productname}</TableCell>
                  <TableCell>{item.productdetail}</TableCell>
                  <TableCell>
                    <TextField
                      type="number"
                      size="small"
                      value={item.quantity ?? 0}
                      onChange={(e) => {
                        const val = e.target.value;
                        const parsed = val === "" ? "" : Number(val);
                        handleQuantityChange(idObj, parsed);
                      }}
                      inputProps={{ min: 0 }}
                      sx={{ width: 100 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Button variant="contained" color="primary" onClick={() => handleAddClick(item)}>Add</Button>
                    <Button variant="contained" color="error" onClick={() => handleDeleteClick(item)} style={{ marginLeft: "10px" }}>Delete</Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete <strong>{itemToDelete?.productdetail}</strong>?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} color="secondary">Cancel</Button>
          <Button onClick={confirmDelete} color="error">Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Search Dialog */}
      <Dialog open={openSearchDialog} onClose={() => setOpenSearchDialog(false)} fullWidth maxWidth="sm">
        <DialogTitle>Search Medicine</DialogTitle>
        <DialogContent>
          <TextField
            label="Enter medicine name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
            sx={{ mt: 1 }}
          />
          <Button variant="contained" onClick={handleSearch} sx={{ mt: 2 }}>Search</Button>

          {/* Display search results */}
          {searchResults.length > 0 && (
            <div style={{ marginTop: "20px" }}>
              <h4>Results:</h4>
              <ul>
                {searchResults.map((r) => (
                  <li key={r.guid || r.productdetailid}>{r.productname} - {r.productdetail}</li>
                ))}
              </ul>
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSearchDialog(false)} color="secondary">Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Discount;
