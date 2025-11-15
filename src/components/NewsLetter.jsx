import React, { useState } from "react";
import { Link } from "react-router-dom";


const NewsLetter = () => {
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [email, setEmail] = useState("");

  const handleSignUp = () => {
    if (email.trim() !== "") {
      setIsSignedUp(true);
    } else {
      alert("Please enter a valid email address.");
    }
  };

  const handleContinue = () => {
    setIsSignedUp(false);
    setEmail("");
  };

  return (
    <>
      <div
        className="my-15 md:my-0 md:mb-25 w-full h-60 md:h-50 bg-no-repeat flex flex-wrap justify-evenly items-center bg-[#041e42]"
        style={{ backgroundImage: "url('/images/b14.png')" }}
      >
        {!isSignedUp ? (
          <>
            <div className="w-full md:w-[40%] flex flex-col items-center md:items-start">
              <h3 className="mb-2 text-white text-2xl md:text-3xl font-semibold tracking-wide">
                Sign Up for NewsLetters
              </h3>
              <p className="md:text-start text-center text-[15px] text-[#818ea0]">
                Get E-mail updates about our latest shop and
                <span className="text-yellow-400"> special offers</span>
              </p>
            </div>

            <div className="w-full md:w-[40%] flex justify-center">
              <input
                name="userEmail"
                className="w-[60%] rounded-l-md bg-white text-[14px] px-5 py-3 tracking-wider outline-0"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                onClick={handleSignUp}
                className="cursor-pointer rounded-r-md text-[14px] px-5 py-3 text-white bg-[#088178]"
              >
                Sign Up
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col justify-center items-center w-full">
            <h3 className="text-white text-2xl md:text-3xl font-semibold mb-3">
              Signed Up Successfully 
            </h3>
            <p className="text-[#818ea0] mb-5 text-[15px] text-center">
              Thank you for subscribing to our newsletter!
            </p>

            <div className="flex gap-5">
              <button
                onClick={handleContinue}
                className="bg-[#FF3B30] text-white px-6 py-2 rounded-md text-sm hover:bg-[#066b65]"
              >
                LogOut
              </button>
              <Link
                to="/"
                className="bg-[#fff] text-[#041e42] px-6 py-2 rounded-md text-sm font-medium hover:bg-gray-200"
              >
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default NewsLetter;
