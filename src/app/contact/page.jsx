import React from "react";

function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl p-10">

        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Contact Us ✈️
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Left Info Section */}
          <div className="flex flex-col justify-center gap-6 text-gray-700">
            <h2 className="text-2xl font-semibold">Get In Touch</h2>
            <p>
              Planning your next adventure? Have questions about destinations?
              We're here to help you plan the perfect trip.
            </p>

            <div>
              <p className="font-semibold">📍 Location:</p>
              <p>New Delhi, India</p>
            </div>

            <div>
              <p className="font-semibold">📧 Email:</p>
              <p>support@travelguide.com</p>
            </div>

            <div>
              <p className="font-semibold">📞 Phone:</p>
              <p>+91 98765 43210</p>
            </div>
          </div>


          {/* Right Form Section */}
          <form className="flex flex-col gap-5">

            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            ></textarea>

            <button
              type="submit"
              className="bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition duration-300 font-semibold"
            >
              Send Message
            </button>

          </form>

        </div>
      </div>

    </div>
  );
}

export default Page;
