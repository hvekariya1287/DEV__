export default function Success() {
  const students = ["Amit", "Sara", "John", "Meera"];

  return (
    <section className="py-20">
      <h2 className="text-3xl font-bold text-center mb-12">Our Proud Students</h2>

      <div className="flex flex-wrap justify-center gap-8">
        {students.map((s, i) => (
          <div key={i} className="flex flex-col items-center">
            <img
              src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
              className="w-32 h-32 rounded-full object-cover"
            />
            <p className="mt-4 font-medium">{s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
