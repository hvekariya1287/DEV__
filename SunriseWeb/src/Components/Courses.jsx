export default function Courses() {
  const courses = [
    "English Proficiency",
    "Full-Stack Development",
    "UI/UX Designing",
    "Mobile App Development",
    "Visa Processing",
    "Competitive Exam Preparation"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Our Courses</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {courses.map((c, i) => (
          <div
            key={i}
            className="shadow bg-white p-6 rounded-lg text-center hover:scale-105 transition"
          >
            <img
              className="w-full h-40 object-cover rounded mb-4"
              src="https://images.unsplash.com/photo-1558021211-6d1403321525"
            />
            <h3 className="font-semibold text-lg">{c}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
