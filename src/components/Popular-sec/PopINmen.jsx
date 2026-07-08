import data_product_men from "../../assets/data_product_men";
import Item from "../Item/Item";

function PopINmen(){
    return <div className="popular-container"  >
        <div className="fit-popular-item">
        <h1>POPULAR IN MEN</h1>
        <hr></hr>
        </div>
        <div className="popular-box" >
            {data_product_men.map((item,i)=>{
                return <Item key ={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}></Item>
            })}
        </div>
    </div>
}
export default PopINmen;