import React, { useContext } from 'react';
import Item from "../components/Item/Item";
import { ShopContext } from '../store/ShopContext.jsx';

function ShopCategory({ category, banner }) {
  const { all_products } = useContext(ShopContext);

  return (
    <div className='shop-category'>
      <img className='shopcategory-banner' src={banner} alt="" />
      
      <div className='shopcategory-indexSort'>
        <p>
          <span>Showing our Best Products</span>  of our Collection
        </p>
      </div>

      <div className="shopcategory-products">
        {all_products
          .filter(item => item.category === category)
          .map((item, i) => (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        }
      </div>
    </div>  
  );
}

export default ShopCategory;
