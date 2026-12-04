import { createSlice, current } from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        totalQuantity: localStorage.getItem("total-qty") ? parseInt(localStorage.getItem("total-qty")) : 0,
        cartItems: JSON.parse(localStorage.getItem("cart-items")) ?? []
    },
    reducers: {
        addCart: (state, action) => {
            const product = action.payload;

            const existingItem = state.cartItems.find(
                (item) => item.id == product.id
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.cartItems.push({
                    ...product,
                    quantity: 1
                });
            }

            state.totalQuantity += 1;
            localStorage.setItem("cart-items", JSON.stringify(state.cartItems));
            localStorage.setItem("total-qty", state.totalQuantity);
        },
        deleteCart: (state, action) => {
            const { id } = action.payload;
            const deletingItem = state.cartItems.find(
                (item) => item.id == id
            );
            if (deletingItem) {
                state.totalQuantity -= deletingItem.quantity;
                state.cartItems = state.cartItems.filter((product) => product.id != id);
                localStorage.setItem("cart-items", JSON.stringify(state.cartItems));
                localStorage.setItem("total-qty", state.totalQuantity);
            }
        },

        changeQty: (state, action) => {
            console.log(current(state.cartItems));

            const { id, qty } = action.payload;
            console.log("payload: ", action.payload);

            const existingItem = state.cartItems.find(
                (item) => item.id === id
            );

            if (existingItem) {
                existingItem.quantity = qty;

                state.totalQuantity = state.cartItems.reduce(
                    (total, product) => total + product.quantity,
                    0
                );

                localStorage.setItem("cart-items", JSON.stringify(state.cartItems));
                localStorage.setItem("total-qty", state.totalQuantity);
            }
        }

    }
});

export const { addCart, deleteCart, changeQty } = cartSlice.actions;
export default cartSlice.reducer;