import { Link } from "react-router-dom";

function Home() {
  return (
    <div
  className="min-h-screen bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: "url('https://img.magnific.com/premium-photo/hindu-background-concept-background-hindu-style_1342618-4935.jpg')",
  }}
>

      {/* Navbar */}
      <nav className="bg-orange-600 text-white p-5 flex justify-between">
        <h1 className="text-2xl font-bold">Ramayan </h1>

        <ul className="flex gap-8">
          <li>Home</li>
          <li>Gallery</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center mt-16">

        {/* Image */}
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4mBS6P0Igy7lS9bI9rrC1xqrU9BdSpUhOzClWLg0rKQ&s=10"
          alt="Shree Ram"
          className="w-72 h-72 rounded-full border-4 border-orange-500"
        />
<p className="mt-4 text-xl text-white font-bold drop-shadow-lg">
        <b> ।।श्री गणेशय नमः।।</b>
        </p>

        <h1 className="text-5xl font-bold text-white drop-shadow-lg mt-8">
          Ramayan Booking By Gautam Pathak
        </h1>

        <p className="mt-4 text-xl text-white font-bold drop-shadow-lg">
        <b> विधि का विधान जान , लाभ हानि सहिए ।
जाहि विधि रखे राम , ताहि विधि रहिये ।।</b>
        </p>
<p className="mt-4 text-xl text-white font-bold drop-shadow-lg">
        <b> सीता राम चरन रति मोरें।अनुदिन बढ़उ अनुग्रह तोरें॥जेहि बिधि नाथ होइ हित मोरा।करहु सो बेगि दास मैं तोरा॥</b>
        </p>

        <Link to="/booking">
          <button className="mt-8 bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700">
            Book Now
          </button>
        </Link>

      </div>

    </div>
  );
}

export default Home;