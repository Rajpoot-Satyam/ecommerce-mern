import React, { useContext } from 'react'
import { ShopContext } from '../store/ShopContext';
import { useParams } from 'react-router-dom';
import Bredcrums from '../Components/BredCrums';
import ProductDisplay from '../components/ProductDisplay';

// import Description from '../Components/Description/Description';
// import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';
const Product = () => {
  const {all_products} = useContext(ShopContext);
  const {productId} = useParams();
  const product = all_products.find((e)=> e.id === parseInt(productId));
  return (
    <div>
      <Bredcrums product={product}/>
     <ProductDisplay product={product}/>
      {/* <Description/>
      <RelatedProducts/> */}
    </div>
  )
}

export default Product;
