export default function About() {
  return (
    <section className="py-20 max-w-6xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-12">
        
        <img
          src="https://images.unsplash.com/photo-1588072432836-e10032774350"
          className="rounded-lg shadow"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p className="text-gray-600 leading-relaxed">
            We are committed to offering world-class learning through personalized mentorship,
            hands-on projects, and a supportive community. Our mission is to empower students
            with real-world skills and help them achieve global opportunities.
          </p>

          <p className="mt-4 text-gray-600">
            With a high placement rate and a trusted educational legacy, we ensure
            every learner becomes confident, skilled, and future-ready.
          </p>
        </div>

      </div>
    </section>
  );
}
