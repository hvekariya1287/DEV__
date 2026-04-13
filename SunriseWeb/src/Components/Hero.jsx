export default function Hero() {
  return (
    <section className="w-full h-screen bg-[url('https://images.unsplash.com/photo-1584697964356-5d5b1e1b3241')] bg-cover bg-center">
      <div className="bg-black bg-opacity-50 w-full h-full flex items-center justify-center text-center px-4">
        <div className="max-w-3xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Your Passport to an International Future
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Learn. Improve. Achieve. Your journey begins here.
          </p>

          <div className="flex gap-4 justify-center">
            <button className="bg-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-700">
              Read More
            </button>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
