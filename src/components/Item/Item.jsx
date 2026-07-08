import { Link } from 'react-router-dom'
function Item({name,image,new_price,old_price,id}){
    return <div class="card custom-card" >
  <Link to={`/product/${id}`}><img src={image}class="card-img-top" alt={name}/></Link>
  <div class="card-body">
    <h4>{name}</h4>
    <p class="card-text">{new_price}</p>
    <p class="card-text">{old_price}</p>
  </div>
</div>
}
export default Item;