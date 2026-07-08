import React from 'react'
// import "./BredCrums.css";

const Bredcrums = (props) => {
const {product} = props;
  return (
    <div className='bredcrums'>
Home / SHOP / {product.category} / {product.name} 
    </div>
  )
}

export default Bredcrums