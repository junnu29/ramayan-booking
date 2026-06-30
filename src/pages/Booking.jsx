import { Link } from "react-router-dom";

function Booking() {
  return (
    <div className="min-h-screen bg-orange-50 p-10">
      <h1 className="text-4xl font-bold text-center text-orange-600 mb-10">
        Select Booking Type
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">

        <Link to="/form/ramayan">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 duration-300 cursor-pointer">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_MugfjzXFdas-hUxs09OhyIbO85z7BWeAxUJJ_m8klg&s"
              alt="Ramayan"
              className="w-full h-60 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold text-orange-600">
             रामायण
             
            </h2>
           <h2>शहर के भीतर (माइक सहित) दक्षिणा: ₹11,000 <br />अवधि 1 दिन /24 घंटे  <br /> शहर के बाहर दक्षिणा: दूरी के अनुसार </h2>

          </div>
        </Link>

        <Link to="/form/sundarkand">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 duration-300 cursor-pointer">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR77k1se_8Hm3iEZIcljFcDGMUz0tCOKjNzcdN1m5Yv_Fi-7a5oE8ZuonX8&s=10"
              alt="Sundarkand"
              className="w-full h-60 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold text-orange-600">
               सुंदरकाण्ड
            </h2>
            <h2>शहर के भीतर (माइक सहित) दक्षिणा: ₹4,500<br />अवधि 3 घंटे  <br /> शहर के बाहर दक्षिणा: दूरी के अनुसार </h2>
          </div>
        </Link>

        <Link to="/form/bhajan">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 duration-300 cursor-pointer">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRPOVXQHDlZO7jMLSvS6CtV8-5l3ysEc0O4FrJVxKJPg&s"
              alt="Bhajan"
              className="w-full h-60 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold text-orange-600">
              भजन-कीर्तन
            </h2>
            <h2>शहर के भीतर (माइक सहित) दक्षिणा: समय के अनुसार <br />अवधि  <br /> शहर के बाहर दक्षिणा: दूरी के अनुसार </h2>
          </div>
        </Link>

        <Link to="/form/ramkatha">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 duration-300 cursor-pointer">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgllvJpjRR_AMiFa2c9Lveur1x3rk8rHvRGxkaMmgByQ&s"
              alt="Ramkatha"
              className="w-full h-60 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold text-orange-600">
              राम कथा
            </h2>
           <h2>शहर के भीतर दक्षिणा: ₹51,000 <br />अवधि 7 दिन  <br /> शहर के बाहर दक्षिणा: दूरी के अनुसार </h2>
          </div>
        </Link>

      </div>
    </div>
  );
}

export default Booking;