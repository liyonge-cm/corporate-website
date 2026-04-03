import { FaLaptopCode, FaMobileAlt, FaPalette, FaChartLine, FaCloud, FaUsers } from 'react-icons/fa';
import { services } from '../const/const';

function Services() {
    const serviceIconSize = 32;
    const serviceIcon = {
        "web": <FaLaptopCode size={serviceIconSize} />,
        "app": <FaMobileAlt size={serviceIconSize} />,
        "ui": <FaPalette size={serviceIconSize} />,
        "marketing": <FaChartLine size={serviceIconSize} />,
        "cloud": <FaCloud size={serviceIconSize} />,
        "consulting": <FaUsers size={serviceIconSize} />
    };

    return <section id="services" className="section-container">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Comprehensive digital solutions tailored to your business needs
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
                <div
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700"
                >
                    <div className="text-primary-600 dark:text-primary-400 mb-4">
                        {serviceIcon[service.key]}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                        {service.description}
                    </p>
                </div>
            ))}
        </div>
    </section>
}

export default Services;