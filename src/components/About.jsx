
export function About() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">

            <section className="bg-green-600 px-6 py-20 text-center">
                <h1 className="mb-4 text-4xl font-extrabold text-white md:text-5xl">
                    About ShopEase
                </h1>

                <p className="mx-auto max-w-2xl text-lg text-green-50">
                    Making online shopping simple, convenient,
                    and enjoyable for everyone.
                </p>
            </section>

            <section className="bg-white px-6 py-16 dark:bg-gray-800">
                <div className="mx-auto max-w-4xl text-center">

                    <h2 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
                        Our Mission
                    </h2>

                    <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                        Our mission is to bring convenience and
                        simplicity to online shopping by creating
                        a user-friendly platform where customers
                        can explore products and shop with confidence.
                    </p>

                </div>
            </section>

        </div>
    );
}

export default About;
