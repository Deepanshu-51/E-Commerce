import { createSlice, current } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name: "product",
    initialState: {
        products: [
            {
                id: 1,
                name: "Wireless Headphones",
                description: "High-quality wireless headphones with noise cancellation.",
                price: 2499,
                category: "Electronics",
                image: "https://placehold.co/300x300?text=Headphones",
                stock: 25,
                rating: 4.5
            },
            {
                id: 2,
                name: "Smart Watch",
                description: "Smartwatch with fitness tracking and heart rate monitoring.",
                price: 3999,
                category: "Electronics",
                image: "https://placehold.co/300x300?text=Smart+Watch",
                stock: 15,
                rating: 4.3
            },
            {
                id: 3,
                name: "Running Shoes",
                description: "Comfortable and lightweight shoes for everyday running.",
                price: 1999,
                category: "Footwear",
                image: "https://placehold.co/300x300?text=Running+Shoes",
                stock: 40,
                rating: 4.6
            },
            {
                id: 4,
                name: "Travel Backpack",
                description: "Durable backpack with multiple compartments and laptop storage.",
                price: 1499,
                category: "Accessories",
                image: "https://placehold.co/300x300?text=Backpack",
                stock: 30,
                rating: 4.2
            },
            {
                id: 5,
                name: "Bluetooth Speaker",
                description: "Portable Bluetooth speaker with powerful stereo sound.",
                price: 1799,
                category: "Electronics",
                image: "https://placehold.co/300x300?text=Speaker",
                stock: 20,
                rating: 4.4
            },
            {
                id: 6,
                name: "Cotton T-Shirt",
                description: "Premium cotton casual T-shirt with a comfortable fit.",
                price: 599,
                category: "Clothing",
                image: "https://placehold.co/300x300?text=T-Shirt",
                stock: 50,
                rating: 4.1
            },
            {
                id: 7,
                name: "Sunglasses",
                description: "Stylish UV-protected sunglasses for everyday use.",
                price: 899,
                category: "Accessories",
                image: "https://placehold.co/300x300?text=Sunglasses",
                stock: 35,
                rating: 4.0
            },
            {
                id: 8,
                name: "Mechanical Keyboard",
                description: "RGB mechanical keyboard with responsive keys for gaming and work.",
                price: 2999,
                category: "Electronics",
                image: "https://placehold.co/300x300?text=Keyboard",
                stock: 12,
                rating: 4.7
            }
        ]
    },
    reducers: {
        // getProductList: (state) => {
        //     let id = param.payload.id
        //     // let filterdList = state.productList.filter((product)=>{
        //     //     if()
        //     // });
            
        // },
        getProductDetails: (state) => {
          console.log(current(state.products));
          
          
        }
    }
});

export const {getProductDetails} = productSlice.actions;
export default productSlice.reducer;