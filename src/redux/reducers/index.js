import { combineReducers } from 'redux';
import allProducts from './allProductReducer';
import productDetails from './productDetailsReducer';
import allDiscountCategory from './allDiscountCategoryReducer';
import allDiscountProductDetail from './allDiscountProductDetailReducer';
import allDiscountProduct from './allDiscountProductReducer';
import selectedDiscountCategory from './selectedDiscountCategoryReducer'
import allDiscountAnalysis from './allDiscountAnalysisReducer';
import allDiscountAnalysisCategory from  './allDiscountAnalysisCategoryReducer';
import allSales  from './allsalesReducer';
import allSalesReport  from'./allSalesReportReducer';
import allJournal from './allJournalReducer';
import allDiscount from './allDiscountReducer';
import allExcel from './allExcel';
import apiCallInProgress from './apiStatusReducer';
import allSuppliers from './allSupplierReducer';
import allCategory from "./allCategoryReducer";
import postProduct from "./postProductReducer";
import allProductEntry from "./allProductEntryReducer";
import allPurchaseReturn from './allPurchseReturnReducer';
import allUserRoles from "./allUserRoleReducer";
import allStocks from "./allStockReducer";
import allPaymentMethod from "./allPaymentReducer"
import allUsers from "./allUserReducer"
import allCustomerCategory from "./allCustomerCategoryReducer";
import allReport from "./allReportReducer";
import allCustomer from "./allCustomerReducer"
import allBill from "./allBillReducer";
import auth from "./authReducer";
import allDamagedProduct from './allDamagedProductReducer';
import allAdminSalesReducer from './allAdminSaleReducer';
import allDailySalesReport from './allDailySalesReportReducer';


const rootReducer = combineReducers({ allProducts, productDetails, allProductEntry,allDamagedProduct, allSuppliers,allPurchaseReturn, allReport, allSalesReport ,allDailySalesReport, allJournal, allDiscountCategory, allSales, allDiscountAnalysisCategory,allDiscountProductDetail,allDiscountProduct, allDiscount, allCustomer, selectedDiscountCategory, allDiscountAnalysis, allUserRoles, allPaymentMethod, auth, allBill, allUsers, allExcel, allCustomerCategory, allStocks, allCategory, allAdminSalesReducer, postProduct,apiCallInProgress });


export default rootReducer;
