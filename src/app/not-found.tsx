'use client';

import React from 'react';
import Link from 'next/link';
import { Home, ArrowLeft, Search, ShoppingBag } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          {/* <div className="relative mx-auto w-64 h-64 mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-20"></div>
            <div className="relative flex items-center justify-center h-full">
              <div className="text-8xl font-bold text-gray-300">404</div>
            </div>
          </div> */}
          
          {/* Error Icon */}
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-red-100 rounded-full">
              <Search className="h-12 w-12 text-red-500" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Oops! The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <p className="text-gray-500">
            It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Link
            href="/"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <Home className="h-5 w-5" />
            Go to Homepage
          </Link>
          
          <Link
            href="/products"
            className="w-full border border-gray-300 hover:border-gray-400 text-gray-700 py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="h-5 w-5" />
            Browse Products
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="w-full text-gray-600 hover:text-gray-800 py-2 px-4 font-medium transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>

        {/* Help Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Need Help?
          </h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>
              <Link href="/about" className="text-blue-600 hover:text-blue-700">
                Contact our support team
              </Link>
            </p>
            <p>
              <Link href="/products" className="text-blue-600 hover:text-blue-700">
                Explore our product catalog
              </Link>
            </p>
          </div>
        </div>

        {/* Fun Message */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            💡 <strong>Pro tip:</strong> Use the search bar to find what you&apos;re looking for!
          </p>
        </div>
      </div>
    </div>
  );
}
