import { ShopContext } from '../store/ShopContext';
import React, { useContext } from 'react';
import { RxCross1 } from "react-icons/rx";

const CartItems = () => {
  const { getTotalCartAmount, all_products, cartItems, removeFromCart } = useContext(ShopContext);

  const containerStyle = {
    maxWidth: "1000px",
    margin: "50px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 0.5fr",
    gap: "10px",
    fontWeight: "bold",
    marginBottom: "10px",
    textAlign: "center",
  };

  const itemStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 0.5fr",
    alignItems: "center",
    gap: "10px",
    padding: "10px 0",
    textAlign: "center",
  };

  const imgStyle = {
    width: "80px",
    height: "80px",
    objectFit: "cover",
    borderRadius: "8px",
  };

  const quantityButtonStyle = {
    padding: "5px 10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    backgroundColor: "#f0f0f0",
  };

  const totalContainerStyle = {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px",
    gap: "20px",
    flexWrap: "wrap",
  };

  const totalBoxStyle = {
    flex: "1",
    minWidth: "250px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    backgroundColor: "#fafafa",
  };

  const totalItemStyle = {
    display: "flex",
    justifyContent: "space-between",
    margin: "10px 0",
  };

  const promoBoxStyle = {
    display: "flex",
    flexDirection: "column",
    marginTop: "20px",
  };

  const promoInputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "10px",
    width: "100%",
    boxSizing: "border-box",
  };

  const buttonStyle = {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  };

  const removeIconStyle = {
    cursor: "pointer",
    color: "red",
    fontSize: "20px",
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {all_products.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div style={itemStyle}>
                <img src={e.image} alt="" style={imgStyle} />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button style={quantityButtonStyle}>{cartItems[e.id]}</button>
                <p>${e.new_price * cartItems[e.id]}</p>
                <RxCross1 style={removeIconStyle} onClick={() => removeFromCart(e.id)} />
              </div>
              <hr />
            </div>
          );
        }
        return null;
      })}
      <div style={totalContainerStyle}>
        <div style={totalBoxStyle}>
          <h2>Cart Totals</h2>
          <div style={totalItemStyle}>
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <hr />
          <div style={totalItemStyle}>
            <p>Shipping Fee</p>
            <p>Free</p>
          </div>
          <hr />
          <div style={totalItemStyle}>
            <p>Total</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <button style={{ ...buttonStyle, marginTop: "20px", width: "100%" }}>
            PROCEED TO CHECKOUT
          </button>
        </div>

        <div style={totalBoxStyle}>
          <p>If you have a promo code, enter it here:</p>
          <div style={promoBoxStyle}>
            <input type="text" placeholder="Promo code" style={promoInputStyle} />
            <button style={buttonStyle}>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
