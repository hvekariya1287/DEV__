export default function Testimonials() {
  const data = [
    { name: "Aarav", text: "Amazing learning environment!" },
    { name: "Sophia", text: "Teachers are super supportive." },
    { name: "Karan", text: "Great place to build real-world skills." },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Testimonials</h2>

      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {data.map((t, i) => (
          <div key={i} className="shadow bg-white p-6 rounded-lg">
            <p className="text-gray-600">"{t.text}"</p>
            <h4 className="mt-4 font-semibold">{t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
