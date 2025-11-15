import React from "react";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { Link } from "react-router-dom";

const FeedbackSubmitted = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#088178] p-6">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 text-center">
        <AiOutlineCheckCircle className="mx-auto text-[#088178]" size={64} />

        <h1 className="text-2xl font-bold mt-4 text-gray-800">
           Feedback Submitted Succesfully!
        </h1>
        <p className="text-gray-600 mt-2">
          Thanks for giving your opinion. Your message has been submitted to the 
          <span className="text-xl md:text-2xl text-[#088178] ml-3 mr-3 font-semibold">Cara</span>
          and will be helpful.
        </p>

        <div className="mt-6 space-y-3">
          <Link
            to="/contactUs"
            className="block w-full bg-[#088178] text-white py-3 rounded-xl font-medium hover:opacity-90 transition"
          >
            Continue 
          </Link>
          <Link
            to="/"
            className="block w-full border border-[#088178] text-[#088178] py-3 rounded-xl font-medium hover:bg-[#088178] hover:text-white transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeedbackSubmitted ;
