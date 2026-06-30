import { useRef } from "react";
import { useParams } from "react-router-dom";
import emailjs from "@emailjs/browser";

function BookingForm() {
  const { event } = useParams();
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_rurf8hl",
        "template_5viffwn",
        form.current,
        "gJ8FjaQyX7HdX5c4z"
      )
      .then(() => {
        alert("Booking Submitted Successfully!");
        form.current.reset();
      })
      .catch((error) => {
        alert("Something went wrong!");
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen bg-orange-50 flex justify-center items-center py-10">
      <form
        ref={form}
        onSubmit={sendEmail}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg"
      >
        <h1 className="text-3xl font-bold text-center text-orange-600 mb-6">
          {event.toUpperCase()} Booking Form
        </h1>

        <input type="hidden" name="booking_type" value={event} />

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="tel"
          name="mobile"
          placeholder="Mobile Number"
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="date"
          name="date"
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="time"
          name="time"
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Program Location"
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="number"
          name="days"
          placeholder="Number of Days"
          className="w-full border p-3 rounded mb-4"
          required
        />

        <textarea
          name="message"
          placeholder="Special Requirements"
          rows="4"
          className="w-full border p-3 rounded mb-4"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700"
        >
          Book Now
        </button>
      </form>
    </div>
  );
}

export default BookingForm;