import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaShippingFast, FaStar, FaLock, FaHeadset } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';


 const aboutImages = {
 lady: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=90',
  man: 'https://i.pinimg.com/474x/8c/a1/2b/8ca12b1cddece82596cfbbb42f85147b.jpg',

};


const testimonials = [
  {
    name: 'Emma Johnson',
    role: 'Fashion Enthusiast',
    quote:
      'Shopping here has completely transformed my wardrobe! The quality and style of women’s wear are unmatched.',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Michael Lee',
    role: 'Style Guru',
    quote:
      'The men’s collection is trendy and affordable. Fast shipping and excellent customer service make it my go-to store.',
    photo: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    name: 'Sophia Brown',
    role: 'Mom & Blogger',
    quote:
      'Finding stylish and comfortable kids’ clothes is easy here. Plus, their accessories and footwear collections are fantastic!',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
];

const blogs = [
  {
    title: 'Elevate Your Style: Must-Have Men’s Wear This Season',
    date: 'May 10, 2025',
    snippet:
      'Discover the latest trends in men’s fashion—from casual streetwear to sharp formal looks...',
    fullContent: `Explore a curated selection of men’s apparel that combines comfort and style. From sleek jackets to versatile denim and statement tees, our collection is designed to upgrade your everyday look. Don't forget to check out our matching footwear to complete your outfit.`,
    link: 'https://www.example.com/products/mens-wear',
    bgImage:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Women’s Wear Trends That Turn Heads',
    date: 'April 28, 2025',
    snippet:
      'Step out in style with the season’s hottest women’s fashion and timeless classics...',
    fullContent: `From flowing dresses and chic blouses to statement accessories and elegant footwear, our women’s wear collection is all about expressing your unique style. Explore pieces that transition effortlessly from day to night, keeping you fashionable for every occasion.`,
    link: 'https://www.example.com/products/womens-wear',
    bgImage:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Kids’ Fashion: Fun, Comfortable, and Durable',
    date: 'April 15, 2025',
    snippet:
      'Keep your little ones looking adorable with our stylish and practical kids’ clothing line...',
    fullContent: `From playful prints to easy-care fabrics, our kids’ wear collection is designed to handle all the adventures. Plus, our range of colorful accessories and comfy footwear ensures your kids stay both stylish and comfortable.`,
    link: 'https://www.example.com/products/kids-wear',
    bgImage:
      'https://images.unsplash.com/photo-1542068829-1115f7259450?auto=format&fit=crop&w=800&q=80',
  },
];

const collections = [
{ 
  title: "Women's Fashion", 
  img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=900" 
},
{
  title: "Men's Fashion",
  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3Nvb5Q56xVG5iS_soE_bU4nu900WdNOENBQ&s"
},
{
  title: "Kids' Fashion",
  img: "https://img.joomcdn.net/fb42dbb55824c75d781126d9d66fb0ec0eb8dbda_original.jpeg"
}
,
  { title: "Accessories", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF4vi87tTJ7dhJ9Rb81yH2G4N5h6fRlICjlg&s" },
  { title: "Footwear", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCrFjwk-wF0XrpJYVtUF2I7fJg-CJY_cU39Q&s" },
];

const ShoppingAbout = () => {
  const [currentBlog, setCurrentBlog] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const nextBlog = () => {
    setExpanded(false);
    setCurrentBlog((prev) => (prev + 1) % blogs.length);
  };

  const prevBlog = () => {
    setExpanded(false);
    setCurrentBlog((prev) => (prev - 1 + blogs.length) % blogs.length);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-white min-h-screen py-16 px-6 max-w-7xl mx-auto space-y-28 font-sans">
      {/* About Section */}
      <motion.section
        className="flex flex-col md:flex-row items-center max-w-6xl mx-auto gap-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex-1">
          <h2 className="text-5xl font-extrabold text-indigo-700 mb-8">
            About Us
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-xl">
            We are dedicated to bringing you an unparalleled shopping experience with a rich variety of products across categories.
            Whether you are looking for the latest trends in men’s wear, chic styles in women’s wear, durable and adorable kids’ clothing, 
            or must-have accessories and footwear, we’ve got you covered.
          </p>
          <p className="mt-6 text-gray-700 max-w-xl">
            Our collections are thoughtfully curated to balance style, comfort, and quality. We partner with trusted brands and designers 
            to ensure that every item meets high standards. Plus, our seamless shopping platform, fast delivery, and dedicated customer service 
            ensure your experience is smooth and enjoyable.
          </p>
          <p className="mt-4 text-gray-700 max-w-xl">
            Explore our categories:
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong>Men’s Wear:</strong> From casual tees to formal suits, dress sharp for every occasion.</li>
              <li><strong>Women’s Wear:</strong> Elegant dresses, tops, and outerwear crafted to highlight your style.</li>
              <li><strong>Kids:</strong> Fun, comfy, and durable clothes for your little stars.</li>
              <li><strong>Accessories:</strong> Bags, belts, jewelry, and more to complete your look.</li>
              <li><strong>Footwear:</strong> Shoes and sandals that combine comfort with trend-setting design.</li>
            </ul>
          </p>
          <p className="mt-4 text-gray-700 max-w-xl">
            Join thousands of happy shoppers who trust us to provide quality products and excellent service every time.
            Your next favorite outfit or accessory is just a few clicks away!
          </p>
        </div>

        {/* Images */}
        <div className="flex-1 flex gap-10 justify-center">
          <img
            src={aboutImages.lady}
            alt="Beautiful Lady"
            className="w-72 h-96 rounded-3xl object-cover shadow-xl hover:scale-105 transition-transform duration-500 cursor-pointer"
            loading="lazy"
          />
          <img
            src={aboutImages.man}
            alt="Handsome Man"
            className="w-72 h-96 rounded-3xl object-cover shadow-xl hover:scale-105 transition-transform duration-500 cursor-pointer"
            loading="lazy"
          />
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.div
        className="grid md:grid-cols-4 gap-12 max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {[{
          icon: FaShippingFast,
          title: 'Fast & Reliable Shipping',
          description: 'Get your orders delivered swiftly and safely right to your doorstep.',
        }, {
          icon: FaStar,
          title: 'Top Quality Products',
          description: 'We offer premium products sourced from trusted brands worldwide.',
        }, {
          icon: FaLock,
          title: 'Secure Payments',
          description: 'Our payment systems are safe and encrypted for your peace of mind.',
        }, {
          icon: FaHeadset,
          title: '24/7 Customer Support',
          description: 'We’re here to help you anytime with friendly and responsive support.',
        }].map(({ icon: Icon, title, description }) => (
          <motion.div
            key={title}
            className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center text-center"
            whileHover={{ scale: 1.05 }}
          >
            <Icon className="text-indigo-600 text-5xl mb-4" aria-hidden="true" />
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Testimonials Section */}
      <section className="max-w-5xl mx-auto space-y-12 text-center">
        <h2 className="text-4xl font-extrabold text-indigo-700 mb-10">What Our Customers Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map(({ name, role, quote, photo }) => (
            <motion.div
              key={name}
              className="bg-white p-8 rounded-2xl shadow-md flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={photo}
                alt={`Photo of ${name}`}
                className="w-24 h-24 rounded-full object-cover mb-4"
                loading="lazy"
              />
              <blockquote className="italic text-gray-700 mb-4">“{quote}”</blockquote>
              <p className="font-semibold text-indigo-700">{name}</p>
              <p className="text-gray-500 text-sm">{role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* New Collections Section */}
      <section className="max-w-6xl mx-auto my-20">
        <h2 className="text-4xl font-extrabold text-indigo-700 mb-12 text-center">
          Explore Our Collections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {collections.map(({ title, img }) => (
            <motion.div
              key={title}
              className="relative rounded-3xl overflow-hidden cursor-pointer shadow-lg"
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('/', { state: { category: title } }  )}
              title={`View ${title}`}
            >
              <img
                src={img}
                alt={title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-0 w-full bg-indigo-900 bg-opacity-60 text-white text-lg font-semibold py-2 text-center">
                {title}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="max-w-6xl mx-auto relative">
        <h2 className="text-4xl font-extrabold text-indigo-700 mb-12 text-center">
          Latest Blog & News
        </h2>

        <motion.div
          key={currentBlog}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-xl overflow-hidden shadow-2xl"
        >
          <img
            src={blogs[currentBlog].bgImage}
            alt={blogs[currentBlog].title}
            className="w-full h-72 object-cover brightness-75"
            loading="lazy"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-start p-10 text-white max-w-4xl">
            <h3 className="text-3xl font-bold mb-2">{blogs[currentBlog].title}</h3>
            <p className="text-sm italic mb-4">{blogs[currentBlog].date}</p>
            <p className="mb-4 max-w-3xl">
              {expanded
                ? blogs[currentBlog].fullContent
                : blogs[currentBlog].snippet}
            </p>
            <button
              className="text-indigo-300 underline hover:text-indigo-100 mb-6"
              onClick={() => setExpanded((e) => !e)}
              aria-expanded={expanded}
              aria-controls="blog-content"
            >
              {expanded ? 'Show Less' : 'Read More'}
            </button>
            <button
              onClick={() => window.open(blogs[currentBlog].link, '_blank')}
              className="bg-indigo-600 hover:bg-indigo-700 rounded-md px-6 py-3 text-white font-semibold"
            >
              Shop Now
            </button>
          </div>
        </motion.div>

        {/* Navigation for Blogs */}
        <div className="flex justify-between mt-8 max-w-4xl mx-auto">
          <button
            onClick={prevBlog}
            aria-label="Previous blog post"
            className="px-4 py-2 bg-indigo-200 hover:bg-indigo-300 rounded-md text-indigo-700 font-semibold"
          >
            Previous
          </button>
          <button
            onClick={nextBlog}
            aria-label="Next blog post"
            className="px-4 py-2 bg-indigo-200 hover:bg-indigo-300 rounded-md text-indigo-700 font-semibold"
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
};

export default ShoppingAbout;
