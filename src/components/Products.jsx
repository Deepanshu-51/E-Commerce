import { ProductCard } from "./ProductCard";
import axios from "axios";
import { useEffect, useState } from "react";

export function Products() {
    const [products, setProducts] = useState([]);

    function getProducts() {
        axios.get(`https://dummyjson.com/products`)
            .then((res) => res.data)
            .then((finalRes) => {
                setProducts(finalRes.products)
            })
    }

    useEffect(() => {
        getProducts();
    }, [])

    return (<>
        <section className="py-5">
            <h1 className="text-3xl text-center font-bold">Our Products</h1>

            <div className="max-w-[70%] mx-auto grid grid-cols-4 gap-5  mt-5">
                {
                    products.map((product, index) => {
                        return <ProductCard key={index} product={product} />
                    })
                }
            </div>
        </section>

    </>);
}