import data_product_kid from "../../assets/data_product_kid";
import Item from "../Item/Item";
import { Link } from "react-router-dom";  // Import Link

function PopINkids() {
  return (
    <div className="popular-container">
      <div className="fit-popular-item">
        <h1>POPULAR IN KIDS</h1>
        <hr />
      </div>

      <div className="popular-box">
        {data_product_kid.map((item, i) => {
          return (
            <Link
              key={i}
              to={`/product/${item.id}`}  // Redirect to product page
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Item
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default PopINkids;
