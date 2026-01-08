import React, { useEffect, useState, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { makeStyles } from "@material-ui/core/styles";
import DeleteIcon from "@material-ui/icons/Delete";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import TextField from "@material-ui/core/TextField";
import Autocomplete from "@material-ui/lab/Autocomplete";
import Button from "@material-ui/core/Button";
import { loadAllCustomer } from "../../redux/actions/customer/customerAction";
import { loadAllStk } from "../../redux/actions/stock/stockActions";
import { loadPostBill } from "../../redux/actions/biil/billActions";

import { debounce } from "../helper";

const Bill = () => {
  const dispatch = useDispatch();
  const inputRef = useRef(null);

  const initialBill = {
    SubTotal: 0,
    PaymentMethodId: "ad99d341-ba99-4786-aed4-4bfe357bc19c",
    CustomerId: "4d29f5f0-bf37-417a-a6c1-088ef6f28a44",
    CustomerCategoryId: "72532cf8-592a-4704-9f56-78d7c1cc2adf",
    DiscountCategoryId: "36216b52-402d-437c-8857-1daeb6b63e53",
    PaymentMethod: "",
    FirstName: "",
    CategoryName: "",
    TotalPrice: 0,
    TotalProfit: 0,
    DiscountableAmount: 0,
    DiscountedAmount: 0,
    TenderAmount: 0,
    ChangeAmount: 0,
    PaymentId: "",
    billDetails: [],
  };

  const initalBillDetail = {
    StockId: "",
    Particulars: "",
    BillDetailId: 0,
    ProductDetail: "",
    HealthAdvisory: "",
    DiscountPercent: 0,
    Discount: 0,
    Total: 0,
    Quantity: 1,
    UnitPrice: 0,
    LandingPrice: 0,
  };

  const [bill, setBill] = useState(initialBill);
  const clearState = (ev) => {
    setBill({ ...bill, ...initialBill });
    setBillDetail({ ...billDetail, ...initalBillDetail });
  };

  const [empty, setempty] = useState("");

  const [billDetail, setBillDetail] = useState(initalBillDetail);

  const { allPaymentMethod, allCustomer, allStocks, allBill } = useSelector((state) => ({
    allPaymentMethod: state.allPaymentMethod,
    allCustomer: state.allCustomer,
    allStocks: state.allStocks,
	allBill: state.allBill
  }));

  const [customer, setCustomer] = useState([]);

  const [paymentMethod, setPaymentMethod] = useState([]);
  const [stock, setStock] = useState([]);
  const [found, setfound] = useState({});

  const [data, setData] = useState({
    page: 0,
    pageSize: 5,
    totalPage: 10,
    search: "",
  });


  useEffect(() => {
    dispatch(loadAllCustomer());
    dispatch(loadAllStk());
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (allCustomer && allCustomer.length > 0) {
      setCustomer(allCustomer);
    }
  }, [allCustomer]);

  useEffect(() => {
    if (allPaymentMethod && allPaymentMethod.length > 0) {
      setPaymentMethod(allPaymentMethod);
    }
  }, [allPaymentMethod]);

  useEffect(() => {
    
    if (found) {
      setStock(found);

      var sp = found.SellingPrice;
      var stockId = found.StockId;
      var pd = found.ProductDetail;
      var lp = found.LandingPrice;
      var ha = found.HealthAdvisory;
      if (pd != "") {
        setBillDetail({
          ...billDetail,

          StockId: stockId,
          Quantity: 1,
          UnitPrice: sp,
          ProductDetail: pd,
          HealthAdvisory: ha,
          LandingPrice: lp,
        });
      }
    }
  }, [found]);

  useEffect(() => {

    getStockData(data);
   
  }, [data.page, data.search, data.order, data.orderBy]);

  const getStockData = useCallback(
    debounce((data) => {
      let found1 = allStocks.find((element) => element.Barcode === data.search);
      
      setfound(found1);
    }, 600),
    []
  );

  const deleteBillDetail = (BillDetailId) => {
    const filterBill = bill.billDetails.filter(
      (json) => json.BillDetailId != BillDetailId
    );
    calculatePrice(filterBill);
  };

  const calculatePrice = (data) => {
    let SubTotal = 0;
    let TotalPrice = 0;
    let DiscountedAmount = 0;
    let SubTotalLandingPrice = 0;
    let DiscountableAmount = 0;
  
  
   

    setBillDetail(initalBillDetail);
    if (data.length > 0) {
      data.forEach((element) => {
        SubTotal += element.UnitPrice * parseFloat(element.Quantity);
        SubTotalLandingPrice +=
          element.LandingPrice * parseFloat(element.Quantity);
        DiscountedAmount += parseFloat(element.Discount);
        TotalPrice = (SubTotal - DiscountedAmount).toFixed(0);
        DiscountableAmount = (SubTotal - SubTotalLandingPrice).toFixed(0);
      });
      setBill({
        ...bill,
        billDetails: data,
        SubTotal,
        TotalPrice,
        DiscountedAmount,
        DiscountableAmount,
      });
    }
  };



  const postbillDetail = async () => {
    let billLists = await bill.billDetails;

    let sum = billDetail.UnitPrice * parseFloat(billDetail.Quantity);

    billDetail.BillDetailId = bill.billDetails.length + 1;
  
    billDetail.Total = parseFloat(sum).toFixed(2);
    billLists.unshift(billDetail);
    calculatePrice(billLists);
  };
  const postBill = async (ev) => {
    try {
      await postData(bill);
	  if(allBill){
		alert('success',allBill)
		console.log('success', allBill)
	  }
      alert(`Change Amount: ${bill.ChangeAmount}`);
    } catch (error) {
      console.log("error", typeof error.response.status);
      if (error.response.status == 500) {
        alert("Some thing went wrong", error);
      }
      if (error.response.status == 400) {
        alert("Bad Request");
      }
    }

    clearState();
  };
  const postData = useCallback(
    debounce((bill) => dispatch(loadPostBill(bill)), 600),
    []
  );

  var container = {
    display: "flex",
    "flex-wrap": "wrap",
    "justify-content": "center",
  };
  var child = {
    flex: "1 1 150px",

    margin: "5px",
  };
  var center = {
    display: "grid",
    "place-items": "center",
  };
  const useStyles = makeStyles({
    table: {
      minWidth: 700,
    },
  });
  const classes = useStyles();

  const handleAutoCompletePaymentMethod = (ev, newValue) => {
    if (newValue) {
      const PaymentMethodId = newValue.PaymentMethodId;
      const PaymentMethod = newValue.PaymentMethod;

      setBill({ ...bill, PaymentMethodId, PaymentMethod });
    } else {
      setPaymentMethod(allPaymentMethod);
    }
  };

 

  const handleParticularChange = async (e) => {
    const val = e.target.value;
    await setData({ ...data, search: val });
    await setempty(val);
  
  };

  return (
    <div>
      

      <div style={container}>
        <div style={child}>
          <Autocomplete
            id="combo-box-demo"
            name="PaymentMethod"
            size="small"
            value={bill.PaymentMethod ? bill : allPaymentMethod[0]}
            options={paymentMethod}
            onChange={(e, newValue) =>
              handleAutoCompletePaymentMethod(e, newValue)
            }
            getOptionLabel={(option) => option.PaymentMethod}
            style={{ width: 200 }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Payment Method"
                variant="outlined"
              />
            )}
          />
        </div>
        <div style={child}>
          <TextField
            id="outlined-basic"
            variant="outlined"
            value={bill.PaymentId}
            size="small"
            label="PaymentId"
            name="PaymentId"
            onChange={(e) => {
              const val = e.target.value;

              setBill((prevState) => {
                return { ...prevState, PaymentId: val };
              });
            }}
          />
        </div>

        <div style={child}>
          <Autocomplete
            id="combo-box-demo"
            name="Customer"
            options={customer}
            size="small"
            onChange={(e, newValue) => {
              if (newValue) {
                const val = newValue.CustomerId;
                const customerName = newValue.FirstName;
                setBill((prevState) => {
                  return {
                    ...prevState,
                    CustomerId: val,
                    FirstName: customerName,
                  };
                });
              } else {
                setCustomer(allCustomer);
              }
            }}
            value={bill.FirstName ? bill : ""}
            getOptionLabel={(option) => option.FirstName}
            style={{ width: 200 }}
            renderInput={(params) => (
              <TextField {...params} label="Customer" variant="outlined" />
            )}
          />
        </div>
      </div>
      <div style={container}>
        <div style={child}>
          <TextField
            id="outlined-basic"
            variant="outlined"
            name="Particulars"
            label="Particulars"
            inputRef={inputRef}
            value={data.search}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                console.log("enter is pressed", billDetail.ProductDetail);
                if (billDetail.ProductDetail != "") {
                  console.log(
                    "product detail is not null",
                    billDetail.ProductDetail
                  );
                  postbillDetail();
                  setData({ ...data, search: "" });
                  setempty("");
                  setBill({ ...bill, DiscountedAmount: 0 });
                }
              }
            }}
            onChange={handleParticularChange}
          />
        </div>
        <div style={child}>
          <TextField
            type="number"
            id="outlined-basic"
            variant="outlined"
            value={billDetail.Quantity}
            label="Quantity"
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                console.log("enter is pressed", billDetail.ProductDetail);

                if (billDetail.ProductDetail != "") {
                  console.log(
                    "product detail is not null",
                    billDetail.ProductDetail
                  );
                  postbillDetail();
                  setData({ ...data, search: "" });
                  setempty("");
                  inputRef.current.focus();
                }
              }
            }}
            onChange={(e) => {
              const val = e.target.value;

              setBillDetail((prevState) => {
                return { ...prevState, Quantity: val };
              });
            }}
          />
        </div>
        <div style={child}>
          <TextField
            label="Product"
            id="outlined-basic"
            variant="outlined"
            name="PaidAmount"
            value={billDetail.ProductDetail}
          />
        </div>

        <div style={child}>
          <TextField
            type="number"
            label="Price"
            id="outlined-basic"
            variant="outlined"
            name="PaidAmount"
            value={billDetail.UnitPrice}
          />
        </div>
      </div>

      {bill.billDetails.length > 0 && (
        <div>
          <div
            style={{
              margin: "20px 10px",
              display: "flex",
              flexDirection: "row",
            }}
          >
            <div className="m-bill-list" style={{ width: "35%" }}>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={1}>Subtotal</TableCell>
                    <TableCell>{bill.SubTotal}</TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell colSpan={1}>Discountable Amount</TableCell>
                    <TableCell>{bill.DiscountableAmount}</TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell colSpan={1}>Total</TableCell>
                    <TableCell>{bill.TotalPrice}</TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell align="right">
                      <TextField
                        type="number"
                        label="Discount Amount"
                        id="outlined-basic"
                        variant="outlined"
                        value={bill.DiscountedAmount}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            let TotalPrice =
                              bill.TotalPrice - bill.DiscountedAmount;
                            setBill((prevState) => {
                              return {
                                ...prevState,
                                TotalPrice: TotalPrice,
                              };
                            });
                          }
                        }}
                        onChange={(e) => {
                          const val =
                            e.target.value < 0
                              ? (e.target.value = 0)
                              : e.target.value;

                          setBill((prevState) => {
                            return {
                              ...prevState,
                              DiscountedAmount: val,
                            };
                          });
                        }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <TextField
                        type="number"
                        label="Tender Amount"
                        id="outlined-basic"
                        variant="outlined"
                        name="TenderAmount"
                        onChange={(e) => {
                          const val =
                            e.target.value < 0
                              ? (e.target.value = 0)
                              : e.target.value;
                          const ChangeAmount = val - bill.TotalPrice;

                          setBill((prevState) => {
                            return {
                              ...prevState,
                              TenderAmount: val,
                              ChangeAmount,
                            };
                          });
                        }}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={1}>Change Amount</TableCell>
                    <TableCell>{bill.ChangeAmount}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              {empty == "" && (
                <div>
                  <Button
                    style={center}
                    variant="contained"
                    color="primary"
                    component="span"
                    onClick={postBill}
                  >
                    Print
                  </Button>
                </div>
              )}
            </div>
            <div className="m-bill-list" style={{ width: "65%" }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell align="center" colSpan={3}>
                      Details
                    </TableCell>
                    <TableCell align="right">Price</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Particulars</TableCell>
                    <TableCell align="right">Qty.</TableCell>
                    <TableCell align="right">Price</TableCell>
                    <TableCell align="right">Sum</TableCell>                    
                    <TableCell align="right">Health Advisory</TableCell>
                    <TableCell align="right">Total</TableCell>
                    <TableCell align="right">Delete</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {bill.billDetails.map((row) => (
                    <TableRow key={row.BillDetailId}>
                      <TableCell>{row.ProductDetail}</TableCell>
                      <TableCell align="right">{row.Quantity}</TableCell>
                      <TableCell align="right">{row.UnitPrice}</TableCell>
                      <TableCell align="right">
                        {row.UnitPrice * parseInt(row.Quantity)}
                      </TableCell>
                      <TableCell align="right">{row.HealthAdvisory}</TableCell>
                      
                      <TableCell align="right">{row.Total}</TableCell>
                      <TableCell align="right">
                        <DeleteIcon
                          onClick={() => deleteBillDetail(row.BillDetailId)}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Bill;
