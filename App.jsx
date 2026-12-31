import Layout from "./Components/Layout.jsx";
import ProductCard from "./Components/ProductCard.jsx";
import "./App.css";
const App = () => {

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MQTP3?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=SUFReFd6NEVVOW50TTcxUzVyWlhHZ2tuVHYzMERCZURia3c5SzJFOTlPZ3oveDdpQVpwS0ltY2w2UW05aU90TzVtaW9peGdOaitwV1Nxb1VublZoTVE"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/smartwatch/n/o/z/-enriched-transparent-original-imah76jstup5zdww.png?q=70"
    },
    {
      id: 3,
      name: "Laptop",
      price: 45000,
      image: "https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/l/a/laptop-dell-ds14270-row-blue-gallery-5-dl11i20n-large_1.png"
    },
    {
      id: 4,
      name: "Mobile Phone",
      price: 15999,
      image: "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/apple/494741636/0/t0UQpR735q-8GM_ts62Oi-Apple-iPhone-17-Pro-494741636-i-1-1200Wx1200H.jpeg"
    },
    {
      id: 5,
      name: "Keyboard",
      price: 999,
      image: "https://m.media-amazon.com/images/I/71ZQjdvguTL._AC_UF1000,1000_QL80_.jpg"
    },
    {
      id: 6,
      name: "Mouse",
      price: 599,
      image: "https://upload.wikimedia.org/wikipedia/commons/2/22/3-Tasten-Maus_Microsoft.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
    }
  ];

  return (
    <Layout>
      <h1 className="heading">Our Products</h1>

      <div className="product-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </Layout>
  );
};

export default App;
