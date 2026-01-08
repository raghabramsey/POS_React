
import React, { useMemo, useState } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Typography,
  Box,
  IconButton,
  Tooltip,
  Divider,
  Alert,
  FormControlLabel,
  Switch,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

// ---- Configurable guards/derivations ----
const READ_ONLY_FIELDS = new Set([
  "totalamount", // derived = costamount - discountamount
]);

const NUMERIC_FIELDS = new Set([
  "quantity",
  "sellingprice",
  "landingprice",
  "marketprice",
  "discountable",
  "costamount",
  "discountamount",
  "totalamount",
  "paidamount",
]);

const DATE_FIELDS = new Set(["manufacturedate", "expiredate"]);

// Wider editing experience for long text fields:
const WIDE_COLS = new Set(["productname", "productdetail", "brand"]);
const WIDE_COL_MIN_WIDTH = 360; // width for wide text columns (px)

// Scroll container height:
const SCROLL_CONTAINER_HEIGHT = "70vh";

// Pin key columns to keep orientation while scrolling:
const PINNED_COLS = new Set(["#", "productname"]);
// Left offsets for pinned columns (match their widths roughly)
const PINNED_LEFT_OFFSETS = {
  "#": 0,
  productname: 80, // leaves some space for the row index column
};

const DERIVED_FIELDS = {
  costamount: (p) => safeNum(p.quantity) * safeNum(p.landingprice),
  totalamount: (p) => safeNum(p.costamount) - safeNum(p.discountamount),
};

function safeNum(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function toFixed2(n) {
  return Number.isFinite(n) ? Number(n.toFixed(2)) : n;
}

const QRProductEntry = () => {
  const [rawJson, setRawJson] = useState("");        // Raw JSON
  const [data, setData] = useState(null);            // Parsed editable object { supplier, products }
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [compactMode, setCompactMode] = useState(false); // reduce input height

  // 1) Format button logic
  const handleFormatJson = () => {
    try {
      const parsed = JSON.parse(rawJson);
      if (!parsed || typeof parsed !== "object") {
        throw new Error("Root must be an object");
      }
      if (!Array.isArray(parsed.products)) {
        throw new Error("Missing or invalid 'products' array");
      }
      setData(parsed); // seed table state
      setError("");
      setSuccess("");
    } catch (err) {
      setError(`❌ Invalid JSON: ${err?.message || "Parse error"}`);
      setSuccess("");
      setData(null);
    }
  };

  // 2) Helpers
  const supplierKeys = useMemo(() => {
    if (!data?.supplier) return [];
    return Object.keys(data.supplier);
  }, [data]);

  const productColumns = useMemo(() => {
    if (!data?.products?.length) return [];
    const firstKeys = Object.keys(data.products[0]);
    const extraKeys = Array.from(
      new Set(
        data.products
          .flatMap((p) => Object.keys(p))
          .filter((k) => !firstKeys.includes(k))
      )
    );
    // Ensure productname appears early (helps with pinned col)
    const ordered = [...firstKeys, ...extraKeys];
    // Optional: move productname to front (after "#")
    const idx = ordered.indexOf("productname");
    if (idx > 0) {
      ordered.splice(idx, 1);
      ordered.unshift("productname");
    }
    return ordered;
  }, [data]);

  const recalcDerived = (product) => {
    const next = { ...product };
    if (DERIVED_FIELDS.costamount) {
      next.costamount = toFixed2(DERIVED_FIELDS.costamount(next));
    }
    if (DERIVED_FIELDS.totalamount) {
      next.totalamount = toFixed2(DERIVED_FIELDS.totalamount(next));
    }
    return next;
  };

  const isReadOnly = (field) => READ_ONLY_FIELDS.has(field);

  const coerceValue = (field, value) => {
    if (NUMERIC_FIELDS.has(field)) {
      if (value === "") return "";
      const n = Number(value);
      return Number.isFinite(n) ? n : value;
    }
    if (DATE_FIELDS.has(field)) {
      return value; // ISO validation done server-side + quick client checks before send
    }
    return value;
  };

  // 3) Editing handlers
  const handleSupplierChange = (key, value) => {
    if (!data) return;
    setData((prev) => ({
      ...prev,
      supplier: { ...prev.supplier, [key]: value },
    }));
  };

  const handleProductCellChange = (rowIndex, key, rawValue) => {
    if (!data) return;
    if (isReadOnly(key)) return;

    const value = coerceValue(key, rawValue);

    setData((prev) => {
      const nextProducts = prev.products.map((p, i) => {
        if (i !== rowIndex) return p;
        const updated = { ...p, [key]: value };
        if (["quantity", "landingprice", "discountamount"].includes(key)) {
          return recalcDerived(updated);
        }
        return updated;
      });
      return { ...prev, products: nextProducts };
    });
  };

  const handleResetFromRaw = () => {
    // Re-parse raw JSON to reset the tables
    try {
      const parsed = JSON.parse(rawJson);
      setData(parsed);
      setError("");
      setSuccess("");
    } catch {
      setError("❌ Cannot reset: Raw JSON is invalid");
      setSuccess("");
    }
  };

  // 4) Send to backend
  const handleSend = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const payload = data;
      if (!payload) throw new Error("Nothing to send: please format JSON first.");

      // Quick client-side checks (expiredate must be future)
      const now = new Date().getTime();
      (payload.products ?? []).forEach((p, idx) => {
        if (!p.expiredate || Number.isNaN(Date.parse(p.expiredate))) {
          throw new Error(`Product #${idx + 1}: invalid expiredate`);
        }
        if (new Date(p.expiredate).getTime() <= now) {
          throw new Error(`Product #${idx + 1}: expiredate must be in the future`);
        }
        if (!p.manufacturedate || Number.isNaN(Date.parse(p.manufacturedate))) {
          throw new Error(`Product #${idx + 1}: invalid manufacturedate`);
        }
        if (new Date(p.manufacturedate).getTime() >= new Date(p.expiredate).getTime()) {
          throw new Error(`Product #${idx + 1}: manufacturedate must be before expiredate`);
        }
      });

      const response = await axios.post(
        "http://localhost:8001/ProductDetailsQRcode",
        payload,
        { headers: { "Content-Type": "application/json" } }
      );

      setSuccess(response.data.message || "✅ Data sent successfully!");
    } catch (err) {
      if (err?.response?.data?.message) {
        setError(`❌ ${err.response.data.message}`);
      } else if (err?.message) {
        setError(`❌ ${err.message}`);
      } else {
        setError("❌ Failed to send data or invalid JSON");
      }
    } finally {
      setLoading(false);
    }
  };

  // 5) UI
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <Typography variant="h5" gutterBottom>
        QR Code JSON Formatter & Editor
      </Typography>

      {/* Raw JSON input only */}
      <TextField
        label="Paste Raw JSON Here"
        multiline
        rows={8}
        fullWidth
        value={rawJson}
        onChange={(e) => setRawJson(e.target.value)}
        variant="outlined"
        sx={{ mb: 2 }}
      />

      <Box display="flex" gap={1} alignItems="center" sx={{ mb: 2 }}>
        <Button variant="contained" color="secondary" onClick={handleFormatJson}>
          Format JSON
        </Button>
        <Tooltip title="Reset tables from the raw JSON above">
          <span>
            <IconButton
              color="primary"
              onClick={handleResetFromRaw}
              disabled={!rawJson}
              size="small"
            >
              <RefreshIcon />
            </IconButton>
          </span>
        </Tooltip>
        <FormControlLabel
          sx={{ ml: 1 }}
          control={
            <Switch
              checked={compactMode}
              onChange={(e) => setCompactMode(e.target.checked)}
              color="primary"
            />
          }
          label="Compact mode"
        />
      </Box>

      {/* Supplier Table */}
      {data?.supplier && (
        <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Supplier (edit values; headers locked)
          </Typography>
          <Box
            sx={{
              maxHeight: 300,
              overflow: "auto",
              border: "1px solid #e0e0e0",
              borderRadius: 1,
            }}
          >
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, position: "sticky", top: 0, zIndex: 2, backgroundColor: "white" }}>Field</TableCell>
                  <TableCell sx={{ fontWeight: 700, position: "sticky", top: 0, zIndex: 2, backgroundColor: "white" }}>Value</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {supplierKeys.map((key) => (
                  <TableRow key={key}>
                    <TableCell sx={{ whiteSpace: "nowrap", fontWeight: 600 }}>{key}</TableCell>
                    <TableCell>
                      <TextField
                        fullWidth
                        size={compactMode ? "small" : "medium"}
                        value={data.supplier[key] ?? ""}
                        onChange={(e) => handleSupplierChange(key, e.target.value)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Paper>
      )}

      {/* Products Table with sticky header + pinned first columns + scroll container */}
      {Array.isArray(data?.products) && data.products.length > 0 && (
        <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Products (inline editable; protected fields locked)
          </Typography>

          <Box
            sx={{
              maxHeight: SCROLL_CONTAINER_HEIGHT,
              overflow: "auto",
              border: "1px solid #e0e0e0",
              borderRadius: 1,
            }}
          >
            <Table size="small">
              <TableHead>
                <TableRow>
                  {/* Pinned row index column */}
                  <TableCell
                    sx={{
                      fontWeight: 700,
                      position: "sticky",
                      left: PINNED_LEFT_OFFSETS["#"],
                      top: 0,
                      zIndex: 3,
                      backgroundColor: "white",
                      minWidth: 80,
                    }}
                  >
                    #
                  </TableCell>

                  {productColumns.map((col) => (
                    <TableCell
                      key={col}
                      sx={{
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        minWidth: WIDE_COLS.has(col) ? WIDE_COL_MIN_WIDTH : 140,
                        position: PINNED_COLS.has(col) ? "sticky" : "static",
                        left: PINNED_COLS.has(col) ? PINNED_LEFT_OFFSETS[col] : "auto",
                        top: 0,
                        zIndex: PINNED_COLS.has(col) ? 3 : 2,
                        backgroundColor: "white",
                      }}
                    >
                      {col}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {data.products.map((row, rowIdx) => (
                  <TableRow key={rowIdx}>
                    {/* Pinned index cell */}
                    <TableCell
                      sx={{
                        position: "sticky",
                        left: PINNED_LEFT_OFFSETS["#"],
                        backgroundColor: "white",
                        zIndex: 2,
                        minWidth: 80,
                      }}
                    >
                      {rowIdx + 1}
                    </TableCell>

                    {productColumns.map((col) => {
                      const val = row[col] ?? "";
                      const readOnly = isReadOnly(col);
                      const isWide = WIDE_COLS.has(col);
                      const isPinned = PINNED_COLS.has(col);
                      return (
                        <TableCell
                          key={`${rowIdx}-${col}`}
                          sx={{
                            minWidth: isWide ? WIDE_COL_MIN_WIDTH : 140,
                            position: isPinned ? "sticky" : "static",
                            left: isPinned ? PINNED_LEFT_OFFSETS[col] : "auto",
                            backgroundColor: isPinned ? "white" : "inherit",
                            zIndex: isPinned ? 1 : "auto",
                          }}
                        >
                          <TextField
                            fullWidth
                            size={compactMode ? "small" : isWide ? "medium" : "small"}
                            multiline={isWide}
                            maxRows={isWide ? 4 : 1}
                            value={String(val)}
                            onChange={(e) =>
                              handleProductCellChange(rowIdx, col, e.target.value)
                            }
                            disabled={readOnly}
                            inputProps={{
                              inputMode: NUMERIC_FIELDS.has(col) ? "decimal" : "text",
                              style: isWide
                                ? { fontSize: compactMode ? 13 : 14, lineHeight: 1.4 }
                                : undefined,
                            }}
                            helperText={readOnly ? "read-only" : " "}
                          />
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Paper>
      )}

      <Divider sx={{ my: 2 }} />

      <Button
        variant="contained"
        color="primary"
        onClick={handleSend}
        disabled={loading || !data}
      >
        {loading ? "Sending..." : "Send to Backend"}
      </Button>

      <Box sx={{ mt: 2 }}>
        {success && <Alert severity="success">{success}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}
      </Box>
    </div>
  );
};

export default QRProductEntry;
