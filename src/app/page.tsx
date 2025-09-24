// app/page.tsx
"use client";

import React from "react";

const AcademyPage = () => {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] flex items-center justify-center text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1588075592446-2403d5d86f34?w=1600&h=900&fit=crop"
          alt="Academy Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-5xl font-extrabold mb-4">Hassan Academy</h1>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Learn from the best educators and enhance your skills for a brighter future.
          </p>
          <a
            href="#courses"
            className="px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Explore Courses
          </a>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="px-8 py-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Our Popular Courses</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Web Development",
              desc: "Learn HTML, CSS, JavaScript and modern frameworks like Next.js.",
              img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
            },
            {
              title: "Graphic Design",
              desc: "Master Adobe tools and create stunning visual designs.",
              img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
            },
            {
              title: "Digital Marketing",
              desc: "Learn SEO, Social Media, and Email Marketing strategies.",
              img: "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=600&h=400&fit=crop",
            },
          ].map((course, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                <p className="text-gray-600">{course.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Teachers Section */}
      <section id="teachers" className="px-8 py-20 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Meet Our Teachers</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Ali Raza",
              subject: "Web Development",
              img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop",
            },
            {
              name: "Sara Khan",
              subject: "Graphic Design",
              img: "https://images.unsplash.com/photo-1544725176-7c40e5a71c29?w=400&h=400&fit=crop",
            },
            {
              name: "Hassan Ali",
              subject: "Digital Marketing",
              img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop",
            },
          ].map((teacher, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl shadow hover:shadow-xl transition p-6 text-center"
            >
              <img
                src={teacher.img}
                alt={teacher.name}
                className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-semibold">{teacher.name}</h3>
              <p className="text-gray-600">{teacher.subject}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-8 py-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">What Students Say</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Ayesha",
              review:
                "The courses are very detailed and practical. I learned so much in a short time!",
              img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop",
            },
            {
              name: "Bilal",
              review:
                "Great teachers and well-structured courses. Highly recommend Hassan Academy.",
              img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
            },
            {
              name: "Mariam",
              review:
                "Best learning experience ever! The projects helped me build a strong portfolio.",
              img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=200&fit=crop",
            },
          ].map((test, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow p-6 text-center"
            >
              <img
                src={test.img}
                alt={test.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <p className="text-gray-600 mb-4">“{test.review}”</p>
              <h4 className="font-semibold">{test.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="px-8 py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <p className="mb-6 text-lg">Have questions? Get in touch with Hassan Academy.</p>
        <form className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg text-gray-800">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 mb-4 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 mb-4 border rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 mb-4 border rounded-lg"
            rows={4}
          ></textarea>
          <button
            type="submit"
            className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="px-8 py-10 bg-gray-900 text-gray-300 text-center">
        <p>&copy; {new Date().getFullYear()} Hassan Academy. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default AcademyPage;
