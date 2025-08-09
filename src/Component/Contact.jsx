export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
        <p className="text-lg text-gray-700 mb-8">
          Feel free to reach out to me for collaborations, opportunities, or just to say hi!
        </p>

        <div className="bg-white shadow-lg rounded-lg p-6 max-w-md mx-auto">
          <div className="mb-4">
            <h3 className="text-xl font-semibold">📞 Phone</h3>
            <a
              href="tel:+919789845444"
              className="text-blue-500 hover:underline block mt-1"
            >
              +91 97898 45444
            </a>
          </div>
          <div>
            <h3 className="text-xl font-semibold">📧 Email</h3>
            <a
              href="mailto:thameenansari456@gmail.com"
              className="text-blue-500 hover:underline block mt-1"
            >
              thameenansari456@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
