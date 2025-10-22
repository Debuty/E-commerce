export default function About() {        
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">About TechStore</h1>
                
                <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Welcome to TechStore, your premier destination for cutting-edge technology products and accessories. 
                        We're passionate about bringing you the latest and greatest tech at competitive prices.
                    </p>
                    
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-3">Our Mission</h2>
                        <p className="text-gray-700 leading-relaxed">
                            Our mission is to make technology accessible to everyone. We carefully curate our product selection 
                            to ensure quality, value, and innovation in every item we offer.
                        </p>
                    </div>
                    
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-3">Why Choose Us?</h2>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <span className="text-blue-600 mr-2">✓</span>
                                <span className="text-gray-700">Carefully selected, high-quality products</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-blue-600 mr-2">✓</span>
                                <span className="text-gray-700">Competitive pricing and regular deals</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-blue-600 mr-2">✓</span>
                                <span className="text-gray-700">Fast, reliable shipping</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-blue-600 mr-2">✓</span>
                                <span className="text-gray-700">Excellent customer support</span>
                            </li>
                        </ul>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
                        <p className="text-gray-700 italic">
                            <strong>Note:</strong> This is a demo e-commerce application built with Next.js for educational purposes. 
                            It showcases key Next.js features including the App Router, Server and Client Components, 
                            Dynamic Routes, Context API for state management, and responsive design with Tailwind CSS.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}