import productsData from './data/products.json'

function Test(){
    const [products, setProducts]=useState(productsData);

    return(
        <div>
            {products.map(product=>(
                <div key={products.id}>
                    <h3>{product.name}</h3>
                    <p>R${product.price}</p>
                </div>
            ))}
        </div>
    );
}
