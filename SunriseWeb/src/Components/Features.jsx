import { FaChalkboardTeacher, FaBook, FaTools, FaComments } from "react-icons/fa";

export default function Features() {
  const items = [
    { icon: <FaChalkboardTeacher size={40} />, title: "Skilled Instructors" },
    { icon: <FaTools size={40} />, title: "Real-World Projects" },
    { icon: <FaComments size={40} />, title: "Doubt Solving Sessions" },
    { icon: <FaBook size={40} />, title: "Book / Resource Library" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {items.map((f, i) => (
          <div key={i} className="bg-white shadow p-6 rounded-lg text-center">
            <div className="text-blue-600 flex justify-center mb-4">{f.icon}</div>
            <h3 classname="font-semibold text-lg">{f.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
