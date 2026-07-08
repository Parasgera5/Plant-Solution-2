// frontend/src/pages/Contact.jsx
export default function Contact() {
  return (
    <div className="py-16 px-4 max-w-2xl mx-auto min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
      <form className="space-y-4 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <input className="w-full p-3 border rounded-lg" placeholder="Full Name" />
        <input className="w-full p-3 border rounded-lg" placeholder="Email / Phone" />
        <textarea className="w-full p-3 border rounded-lg h-32" placeholder="Your Message"></textarea>
        <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold">Send Message</button>
      </form>
    </div>
  );
}