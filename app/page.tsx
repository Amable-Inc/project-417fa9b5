import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-gray-900">StepStyle</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#products" className="text-gray-700 hover:text-gray-900 transition">Products</a>
              <a href="#features" className="text-gray-700 hover:text-gray-900 transition">Features</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 transition">Contact</a>
            </div>
            <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
              Shop Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Step Into Style & Comfort
              </h2>
              <p className="text-xl text-gray-600">
                Discover our premium collection of footwear crafted for the modern lifestyle. 
                Quality materials, exceptional design, unmatched comfort.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition">
                  Shop Collection
                </button>
                <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition">
                  Learn More
                </button>
              </div>
              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-gray-900">10K+</p>
                  <p className="text-gray-600">Happy Customers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">500+</p>
                  <p className="text-gray-600">Styles Available</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">4.9</p>
                  <p className="text-gray-600">Average Rating</p>
                </div>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80"
                alt="Premium Sneakers"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Featured Collection</h3>
            <p className="text-xl text-gray-600">Handpicked styles for every occasion</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition group">
              <div className="relative h-80">
                <Image
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"
                  alt="Classic Sneakers"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h4 className="text-2xl font-semibold text-gray-900 mb-2">Classic Sneakers</h4>
                <p className="text-gray-600 mb-4">Timeless design meets modern comfort</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-900">$129</span>
                  <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Product 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition group">
              <div className="relative h-80">
                <Image
                  src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80"
                  alt="Running Shoes"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h4 className="text-2xl font-semibold text-gray-900 mb-2">Performance Runners</h4>
                <p className="text-gray-600 mb-4">Engineered for peak performance</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-900">$159</span>
                  <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            {/* Product 3 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition group">
              <div className="relative h-80">
                <Image
                  src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80"
                  alt="Urban Style"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-6">
                <h4 className="text-2xl font-semibold text-gray-900 mb-2">Urban Collection</h4>
                <p className="text-gray-600 mb-4">Street style with premium materials</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-900">$149</span>
                  <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Why Choose StepStyle</h3>
            <p className="text-xl text-gray-600">Quality and comfort in every step</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ✓
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Premium Quality</h4>
              <p className="text-gray-600">Crafted from the finest materials for lasting durability</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🚚
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Free Shipping</h4>
              <p className="text-gray-600">Free delivery on all orders over $100</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ↩
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Easy Returns</h4>
              <p className="text-gray-600">30-day hassle-free return policy</p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ★
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Customer Service</h4>
              <p className="text-gray-600">24/7 support for all your questions</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Ready to Upgrade Your Style?</h3>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of satisfied customers who trust StepStyle for their footwear needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition">
              Shop Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition">
              View Catalog
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-bold text-gray-900 mb-4">StepStyle</h5>
              <p className="text-gray-600">Premium footwear for the modern lifestyle.</p>
            </div>
            <div>
              <h6 className="font-semibold text-gray-900 mb-4">Shop</h6>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Men</a></li>
                <li><a href="#" className="hover:text-gray-900">Women</a></li>
                <li><a href="#" className="hover:text-gray-900">Kids</a></li>
                <li><a href="#" className="hover:text-gray-900">Sale</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold text-gray-900 mb-4">Support</h6>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-900">Shipping</a></li>
                <li><a href="#" className="hover:text-gray-900">Returns</a></li>
                <li><a href="#" className="hover:text-gray-900">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-semibold text-gray-900 mb-4">Company</h6>
              <ul className="space-y-2 text-gray-600">
                <li><a href="#" className="hover:text-gray-900">About</a></li>
                <li><a href="#" className="hover:text-gray-900">Careers</a></li>
                <li><a href="#" className="hover:text-gray-900">Privacy</a></li>
                <li><a href="#" className="hover:text-gray-900">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-gray-600">
            <p>&copy; 2024 StepStyle. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
