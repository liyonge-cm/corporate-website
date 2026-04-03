
function Hero() {
    return <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-primary-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 dark:text-white">
                        Transforming Ideas into <span className="text-primary-600 dark:text-primary-400">Digital Reality</span>
                    </h1>
                    <p className="text-lg text-gray-700 dark:text-gray-300">
                        We build cutting-edge digital solutions that help businesses grow, innovate, and stay ahead of the competition.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button className="btn-primary">Get Started</button>
                        <button className="btn-outline">Learn More</button>
                    </div>
                </div>
                <div className="hidden md:block">
                    <img
                        src="https://picsum.photos/id/1/600/400"
                        alt="Digital transformation illustration"
                        className="rounded-xl shadow-2xl hover:shadow-primary-500/20 transition-shadow duration-500 w-full object-cover"
                    />
                </div>
            </div>
        </div>
    </section>
}


export default Hero;