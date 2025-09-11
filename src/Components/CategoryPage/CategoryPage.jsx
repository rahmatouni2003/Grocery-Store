
import Banner from "../Banner/Banner";
import ProductList from "../productlist/ProductList";
import Cards from "../Cards/Cards";
function CategoryPage(props) {
  let filterdItems = props.category.includes('All')
  ? ProductList 
  : ProductList.filter(item=>
    props.category.includes(item.category)) 
    const renderProduct = filterdItems.map(item =>{
        return(
            <Cards image = {item.image} title ={item.title} price={item.price} />
        )
    })
  return (
    <div>
      <Banner title = {props.title} bgImage = {props.bgImage} />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10"> {renderProduct}</div>
    </div>
  );
}

export default CategoryPage;
