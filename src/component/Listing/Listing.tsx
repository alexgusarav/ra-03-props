export type typeData = {
    listing_id: number;
    title?: string | undefined;
    price?: string | undefined;
    currency_code?: string | undefined;
    quantity?: number | undefined;
    url?: string | undefined;
    MainImage?: string | undefined;
    };

    

function Listing({cards}: {cards: typeData[]}) {

    const currency: Record<string, string> = {
        USD: "$",
        EUR: "€",
        GBP: "£",
      }

    return (
        <>
            {cards.map((item) => (
                <a className="product-card" key={item.listing_id} href={item.url}>
                <img className="product-image" src={item.MainImage}/>
                <div className="product-info" >
                  <h3 className="product-title">{item.title.length > 50 ? item.title.slice(0, 50) + "..." : item.title}</h3>
                  <div className="price-container">
                    <div className="product-price">
                      {
                        currency[item.currency_code]
                        ? `${currency[item.currency_code]}${item.price}`
                        : `${item.currency_code}${item.price}`
                      }
                    </div>
                    <span className={
                      item.quantity < 10 
                      ? "stock-badge stock-low"
                      : item.quantity <= 20
                      ? "stock-badge stock-medium"
                      : "stock-badge stock-high"
                    }>{item.quantity} left</span>
                  </div>
                </div>
              </a>
            )
            )}
            
        </>
    )
}

export default Listing
