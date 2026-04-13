export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white py-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        <div>
          <h3 className="font-bold text-lg mb-3">Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Courses</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3">Contact Info</h3>
          <p>📞 +91 98765 43210</p>
          <p>📧 info@eduinstitute.com</p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3">Branches</h3>
          <p>City A</p>
          <p>City B</p>
        </div>

      </div>

      <p className="text-center mt-6 text-sm">
        © 2025 EduInstitute, All Rights Reserved.
      </p>
    </footer>
  );
}
