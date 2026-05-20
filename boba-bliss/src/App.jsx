const menuItems = [
  {
    name: "Brown Sugar Boba",
    price: "Rp 28.000",
    image:
      "https://images.unsplash.com/photo-1558857563-b371033873b8?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Matcha Milk Tea",
    price: "Rp 30.000",
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Taro Cream Boba",
    price: "Rp 27.000",
    image:
      "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?q=80&w=800&auto=format&fit=crop",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-[#f8efe6] text-[#3b2416]">
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#f8efe6]/80 backdrop-blur-md shadow-sm flex items-center justify-between px-10 py-6">
        <h1 className="text-3xl font-bold">Boba Bliss</h1>

        <div className="hidden md:flex gap-8 font-medium">
          <a href="#">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="bg-[#6f3e2e] text-white px-5 py-2 rounded-full">
          Order Now
        </button>
      </nav>

      <section className="grid md:grid-cols-2 items-center gap-10 px-10 pt-32 pb-16">
        <div>
          <p className="text-[#b46b45] font-semibold mb-3">
            Fresh • Sweet • Aesthetic
          </p>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            Fresh Bubble Tea For Your Day
          </h2>

          <p className="mt-6 text-lg text-[#6b4b3a] max-w-xl">
            Enjoy premium bubble tea with fresh milk, soft boba pearls, and cozy
            cafe vibes.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#menu"
              className="bg-[#6f3e2e] text-white px-6 py-3 rounded-full font-semibold"
            >
              Explore Menu
            </a>

            <a
              href="#about"
              className="border border-[#6f3e2e] px-6 py-3 rounded-full font-semibold"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="bg-[#e8c9ad] rounded-[40px] p-8 shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1558857563-b371033873b8?q=80&w=800&auto=format&fit=crop"
            alt="Bubble Tea"
            className="rounded-[32px] w-full h-[420px] object-cover"
          />
        </div>
      </section>

      <section id="menu" className="scroll-mt-28 px-10 py-20">
        <div className="text-center mb-12">
          <p className="text-[#b46b45] font-semibold">Our Favorites</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Best Seller Menu
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[32px] p-5 shadow-lg hover:-translate-y-2 duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[260px] object-cover rounded-[26px]"
              />

              <h3 className="text-2xl font-bold mt-5">{item.name}</h3>
              <p className="text-[#b46b45] font-semibold mt-2">
                {item.price}
              </p>

              <button className="mt-5 bg-[#6f3e2e] text-white px-5 py-2 rounded-full">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="scroll-mt-28 px-10 py-20">
        <div className="bg-[#6f3e2e] text-white rounded-[40px] p-10 md:p-16">
          <p className="text-orange-200 font-semibold mb-3">
            About Boba Bliss
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            More Than Just Bubble Tea
          </h2>

          <p className="mt-6 text-lg text-orange-100 max-w-3xl leading-8">
            Boba Bliss is a modern bubble tea cafe that combines premium
            ingredients, aesthetic interiors, and cozy vibes. We believe every
            drink should bring happiness and comfort to your day.
          </p>

          <button className="mt-8 bg-white text-[#6f3e2e] px-6 py-3 rounded-full font-semibold">
            Learn More
          </button>
        </div>
      </section>

      <footer
        id="contact"
        className="scroll-mt-28 bg-[#3b2416] text-white px-10 py-10"
      >
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <h1 className="text-3xl font-bold text-orange-200">Boba Bliss</h1>

            <p className="mt-4 text-orange-100 max-w-sm">
              Fresh bubble tea with aesthetic vibes and premium taste.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>

            <p>Instagram: @bobabliss</p>
            <p>Email: bobabliss@gmail.com</p>
            <p>Depok, Indonesia</p>
          </div>
        </div>

        <div className="border-t border-[#5b3a29] mt-10 pt-6 text-center text-orange-100">
          © 2026 Boba Bliss. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;