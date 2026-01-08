import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeStyles } from '@material-ui/core/styles';

import TextField from '@material-ui/core/TextField';

import ListItemText from '@material-ui/core/ListItemText';
import Button from '@material-ui/core/Button';

import { loadAllStock, loadStockCounterByPage } from '../../redux/actions/stock/stockActions';
import {
	loadProductEntryByPage,
	loadPostProductEntry,
  } from "../../redux/actions/productentry/productEntryAction";

import { debounce } from '../helper';

const NewProductEntry = () => {
	const dispatch = useDispatch();
	const inputRef = useRef(null);

	const initialBill = {
		SubTotal: 0,
		PaymentMethodId: 'ad99d341-ba99-4786-aed4-4bfe357bc19c',
		CustomerId: '4d29f5f0-bf37-417a-a6c1-088ef6f28a44',
		CustomerCategoryId: '72532cf8-592a-4704-9f56-78d7c1cc2adf',
		DiscountCategoryId: '36216b52-402d-437c-8857-1daeb6b63e53',
		PaymentMethod: '',
		FirstName: '',
		CategoryName: '',
		TotalPrice: 0,
		TotalProfit: 0,
		DiscountableAmount: 0,
		DiscountedAmount: 0,
		TenderAmount: 0,
		ChangeAmount: 0,
		PaymentId: '',
		billDetails: []
	};

	const initalBillDetail = {
		StockId: '',
		Particulars: '',
		BillDetailId: 0,
		ProductDetail: '',
		DiscountPercent: 0,
		Discount: 0,
		Total: 0,
		Quantity: 1,
		UnitPrice: 0,
		LandingPrice: 0,
        Supplier: '',
        ProductName: '',
	};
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
	const [bill, setBill] = useState(initialBill);
	const clearState = (ev) => {
		setBill({ ...bill, ...initialBill });
		setBillDetail({ ...billDetail, ...initalBillDetail });
	};

	const [empty, setempty] = useState('');

	const [billDetail, setBillDetail] = useState(initalBillDetail);

	const {
	

		
	
		allStocks,
		
		
	} = useSelector((state) => ({
		
		
	
		allStocks: state.allStocks,
		
		
	}));

	
	
	const [stock, setStock] = useState([]);

	
	const [data, setData] = useState({
		page: 0,
		pageSize: 5,
		totalPage: 10,
		search: ''
	});
	console.log('billhamro', bill)

	useEffect(() => {
		
		dispatch(loadAllStock());
		inputRef.current.focus();
	}, []);

	

	
	

	

	useEffect(() => {
		if (allStocks && allStocks.length > 0) {
			setStock(allStocks);
		
		
			
			if (allStocks.length == 1) {
				var sp = allStocks[0].SellingPrice;
				var stockId = allStocks[0].StockId;
				var pd = allStocks[0].ProductDetail;
				var pdid = allStocks[0].ProductDetailId;
				var lp= allStocks[0].LandingPrice;
				var quantity =allStocks[0].Quantity;
                var product= allStocks[0].ProductName;
				var productId = allStocks[0].ProductId;
                var supplier= allStocks[0].ProductEntry[0].SupplierName;
				var supplierId= allStocks[0].ProductEntry[0].SupplierId;
                console.log('first',allStocks[0].ProductEntry[0].SupplierName);
				if (pd != '') {
					setBillDetail({
						...billDetail,

						StockId: stockId,
						Quantity: quantity,
						UnitPrice: sp,
						ProductDetail: pd,
						LandingPrice: lp,
                        Supplier: supplier,
                        ProductName: product
					});
					setProductEntry({
						...productEntry,
						ProductId: productId,
						ProductDetailId: pdid,
						SupplierId: supplierId,
					})
				}
			}
		}
		if(allStocks.length < 1 || allStocks == undefined){
			//empty
			alert("New Product")
		}
	}, [allStocks]);

	useEffect(() => {
		// console.log("search", data.search);
		getStockData(data);
		// dispatch(loadStockByPage(data.page+1, data.search, data.order, data.orderBy));
	}, [data.page, data.search, data.order, data.orderBy]);

	const getStockData = useCallback(
		debounce((data) => dispatch(loadStockCounterByPage(data.page + 1, data.search, data.order, data.orderBy)), 600),
		[]
	);

	
	var container = {
		display: 'flex',
		'flex-wrap': 'wrap',
		'justify-content': 'center'
	};
	var child = {
		flex: '1 1 150px',
		flex: '0 1 150px',
		margin: '5px'
	};
	var center = {
		display: 'grid',
		'place-items': 'center'
	};
	const useStyles = makeStyles({
		table: {
			minWidth: 700
		}
	});
	const classes = useStyles();

	const postProductEntry = async (ev) => {
    
		await postData(productEntry)
		  dispatch(loadProductEntryByPage());
		console.log('gggg', productEntry);
		alert("post product entry success". productEntry);
	  };
	  const postData = useCallback(
			debounce((productEntry) => dispatch(loadPostProductEntry(productEntry)), 600),
			[]
		);

	const handleParticularChange = async (e) => {
		const val = e.target.value;
		await setData({ ...data, search: val });
		await setempty(val);
	
	};

	return (
		<div>
			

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
							if (e.key === 'Enter') {
								console.log('enter is pressed', billDetail.ProductDetail);
								if (billDetail.ProductDetail != '') {
									console.log('product detail is not null', billDetail.ProductDetail);
									
									setData({ ...data, search: '' });
									setempty('');
								}
							}
						}}
						onChange={handleParticularChange}
					/>

                
            </div>
            <div style={child}>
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
            </div>
            <div style={child}>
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
                </div>
                <div style={child}>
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
                </div>
                <div style={child}>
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
							if (e.key === 'Enter') {
								console.log('enter is pressed', billDetail.ProductDetail);
								if (billDetail.ProductDetail != '') {
									console.log('product detail is not null', billDetail.ProductDetail);
									
									setData({ ...data, search: '' });
									setempty('');
								}
							}
						}}
						onChange={handleParticularChange}
					/>
				</div>
				
                <div style={child}>
					<TextField
						
						label="product"
						id="outlined-basic"
						variant="outlined"
						name="ProductName"
						value={billDetail.ProductName}
					/>
				</div>
         
				<div style={child}>
					<TextField
						label="ProductDetail"
						id="outlined-basic"
						variant="outlined"
						name="PaidAmount Detail"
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
                <div style={child}>
					<TextField
						id="outlined-basic"
						label="Supplier"
						variant="outlined"
						name="Supplier"
						value={billDetail.Supplier}
					/>
				</div>
				
				<div style={child}>
					<TextField
						type="number"
						label="Quantity"
						id="outlined-basic"
						variant="outlined"
						name="Quantity"
						value={billDetail.Quantity}
					/>
				</div>
				<div style={child}>
					<TextField
						type="number"
						label="Landing Price"
						id="outlined-basic"
						variant="outlined"
						name="landing price"
						value={billDetail.LandingPrice}
					/>
				</div>
				<div style={child}>
			<form>
            
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
			  label='LandingPrice'
              name="LandingPrice"
              value={productEntry.TotalAmount / productEntry.Quantity}
            />
          </form>
			</div>
			<div style={child}>
			<form>
            
            <TextField
              type="number"
              id="outlined-basic"
              variant="outlined"
			  label='ProfitMargin'
              name="ProfitMargin"
              value={
                ((productEntry.SellingPrice - productEntry.LandingPrice) *
                  100) /
                productEntry.SellingPrice
              }
            />
          </form>
			</div>
               
                
			</div>
			<div style={container}>
				<div style={child}>

				</div>

			</div>
            
			<div style={container}>
			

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
export default NewProductEntry;
