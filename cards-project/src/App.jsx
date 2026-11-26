
const cards = [
  {
    title: "Mountain",
    description: "Explore beautiful mountains and enjoy fresh air.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500",
  },
  {
    title: "Beach",
    description: "Relax by the blue ocean and sandy beaches.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500",
  },
  {
    title: "Forest",
    description: "Discover peaceful forests and green nature.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=500",
  },
  {
    title: "City",
    description: "Experience modern buildings and urban life.",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500",
  },
  {
    title: "Dog",
    description: "A loyal friend who brings happiness.",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500",
  },
  {
    title: "Cat",
    description: "Cute little pets with lovely personalities.",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500",
  },
  {
    title: "Flower",
    description: "Beautiful flowers that brighten your day.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500",
  },
  {
    title: "Car",
    description: "Discover stylish cars and amazing designs.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500",
  },
  {
    title: "Laptop",
    description: "Work smarter with modern technology.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
  },
  {
    title: "Headphones",
    description: "Enjoy your favorite music anytime.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
]

function App() {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-12">
      <h1 className="mb-3 text-center text-4xl font-bold text-gray-800">
        Our Amazing Collection
      </h1>

      <p className="mb-10 text-center text-gray-500">
        Explore 10 beautiful cards with images, titles and descriptions.
      </p>

      <div className="flex gap-6 overflow-x-auto pb-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="w-64 min-w-64 overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <img
              src={card.image}
              alt={card.title}
              className="h-48 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="mb-2 text-xl font-bold text-gray-800">
                {card.title}
              </h2>

              <p className="mb-4 text-sm leading-6 text-gray-600">
                {card.description}
              </p>

              <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
