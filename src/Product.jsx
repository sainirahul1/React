import Description from "./Description.jsx";
import "./Product.css";
import Price from "./price.jsx";      
function Product({ title,Description,idx,features}) {
    //let list=features.map((features)=><li>{features}</li>);
    // let style={backgroundColor:price>30000?"yellow":""}; 
    let oldPrices=["12,499","8,999","2,799","2,499"];
    let newPrices=["11,999","7,999","2,499","2,299"];
    return (
    <div className="Product">
        <h1>{title}</h1>
        <p>{Description}</p>
     <Price oldPrices={oldPrices[idx]} newPrices={newPrices[idx]}/>
    </div>
    );
}
export default Product;
