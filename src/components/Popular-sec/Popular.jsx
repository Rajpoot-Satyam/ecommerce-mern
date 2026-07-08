import PopINKids from "./PopINkids";
import PopINMen from "./PopINmen";
import PopINWomen from "./PopINwomen";

function Popular(){
    return(
    
   <div className="popular-wrapper" >
      <PopINWomen />
      <PopINMen />
      <PopINKids />
    </div>
    );
}
export default Popular;