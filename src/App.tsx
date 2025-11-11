import Listing from './component/Listing/Listing';
import type { typeData } from './component/Listing/Listing';
import data from '../data/etsy.json';



function App() {
  const items : typeData[] = []
  
  data.filter((item) => item.state === 'active').forEach((item) => {
    items.push({
      listing_id: item.listing_id,
      title: item.title || "",
      price: item.price || "",
      currency_code: item.currency_code || "",
      quantity: item.quantity || 0,
      url: item.url || "#",
      MainImage: item.MainImage?.url_570xN || "#",
    })})
    


  return (
    <div className="product-grid">
      <Listing cards={items} />
    </div>
  )
}

export default App
