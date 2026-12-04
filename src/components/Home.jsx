import { Link } from "react-router-dom";

export function Home() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <section className="px-6 py-16 text-center">
                <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
                    Ready to start shopping?
                </h2>

                <p className="mb-7 text-gray-600 dark:text-gray-400">
                    Find something you'll love today.
                </p>

                <Link
                    to="/products"
                    className="inline-block rounded-lg bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700"
                >
                    Explore Products
                </Link>
            </section>

        </div>
    );
}
