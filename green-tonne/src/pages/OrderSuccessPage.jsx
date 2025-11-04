import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const OrderSuccessPage = () => {
  const { state } = useLocation();
  const { order } = state || {}; // Safely get the order details passed from the previous page

  // If a user navigates here directly without an order, show a fallback message
  if (!order) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold mb-4">No order details found.</h1>
        <Link to="/marketplace" className="text-green-600 hover:underline">
          Explore Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg text-center">
        <div>
          {/* Green Checkmark Icon */}
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
            <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Thank You for Your Purchase!
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Your contribution is making a real impact. A confirmation has been sent to your email.
          </p>
        </div>

        {/* Order Summary */}
        <div className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium text-gray-900">Order Summary</h3>
          <dl className="mt-4 text-sm text-gray-600 space-y-3 text-left">
            <div className="flex justify-between">
              <dt>Order ID:</dt>
              <dd className="font-mono">{order._id}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Credits Bought:</dt>
              <dd className="font-medium text-gray-900">{order.creditsBought}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Total Price:</dt>
              <dd className="font-medium text-gray-900">${order.totalPrice.toFixed(2)}</dd>
            </div>
          </dl>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/dashboard/buyer" // CORRECTED: Now points to the specific buyer dashboard
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
          >
            Go to My Dashboard
          </Link>
          <Link
            to="/marketplace"
            className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            Explore More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;