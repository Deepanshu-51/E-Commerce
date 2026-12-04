import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Provider } from "react-redux";
import { store } from "../../redux/store";
import { ToastContainer } from 'react-toastify';

export function MainLayout() {
    return (<>
        <Provider store={store}>
            <Header />
            <main className="pt-20 min-h-screen">
                <ToastContainer />
                <Outlet />
            </main>
            <Footer />
        </Provider>
    </>);
}