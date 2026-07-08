import data_product from "../../assets/data_product";
import Item from "../Item/Item";

function PopINwomen(){
    return <div className="popular-container" >
        <div className="fit-popular-item">
        <h1>POPULAR IN WOMEN</h1>
        <hr></hr>
        </div>
        <div className="popular-box" >
            {data_product.map((item,i)=>{
                return <Item key ={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}></Item>
            })}
        </div>
    </div>
}
export default PopINwomen;