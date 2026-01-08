import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { loadAllProduct } from '../redux/actions/products/productActions';
import { loadAllSupllier } from '../redux/actions/suppliers/supplierAction';

const Products = () => {
  const { allProducts, allSuppliers } = useSelector((state) => ({
    allProducts: state.allProducts,
    allSuppliers: state.allSuppliers
  }));
  //   const { allProducts } = useSelector((state) => {
  //     allProducts: state.allProducts;
  //   });
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadAllProduct());
    dispatch(loadAllSupllier());
  }, []);

  console.log('zzz', allSuppliers);
  return <div>Supllier</div>;
};

export default Products;
