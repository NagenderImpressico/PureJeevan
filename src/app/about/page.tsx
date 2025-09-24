'use client';

import React from 'react';
import Image from 'next/image';
import { Leaf, Recycle, Heart, Globe, TreePine, Zap } from 'lucide-react';

export default function AboutUs() {
  const values = [
    {
      icon: Leaf,
      title: 'Sustainable Products',
      description: 'Every product we sell is carefully selected for its minimal environmental impact and sustainable production methods.',
    },
    {
      icon: Recycle,
      title: 'Zero Waste',
      description: 'We promote circular economy principles and help you reduce waste in your daily life.',
    },
    {
      icon: Heart,
      title: 'Ethical Sourcing',
      description: 'All our products come from suppliers who share our commitment to fair trade and ethical practices.',
    },
    {
      icon: Globe,
      title: 'Carbon Neutral',
      description: 'We offset all shipping emissions and use carbon-neutral delivery methods whenever possible.',
    },
  ];

  const stats = [
    { number: '10,000+', label: 'Trees Planted' },
    { number: '50,000+', label: 'Plastic Bottles Saved' },
    { number: '100%', label: 'Eco-Friendly Products' },
    { number: '25,000+', label: 'Happy Customers' },
  ];

  const team = [
     {
       name: 'Nagender Pratap Chauhan',
       role: 'Founder & CEO',
       bio: 'Environmental scientist with 10+ years of experience in sustainable business practices.',
       image: '/images/about/ceo.jpeg',
     },
    {
      name: 'Michael Chen',
      role: 'Head of Product',
      bio: 'Product designer focused on creating beautiful, functional, and sustainable solutions.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    },
    {
      name: 'Emma Rodriguez',
      role: 'Sustainability Director',
      bio: 'Environmental engineer ensuring all our products meet the highest sustainability standards.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-8 w-8 text-green-300" />
                <span className="text-green-300 font-semibold">PureJeevan</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Making the World
                <span className="block text-green-300">Greener</span>
              </h1>
              <p className="text-xl mb-8 text-green-100">
                {"We're passionate about providing eco-friendly, sustainable products that help you  live a more conscious lifestyle while protecting our planet for future generations."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#our-story"
                  className="bg-green-300 hover:bg-green-400 text-green-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
                >
                  Our Story
                </a>
                <a  href="/products"
                  className="border-2 border-white hover:bg-white hover:text-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
                >
                  Shop Sustainable
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square relative">
                <Image
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Eco-friendly products"
                  fill
                  className="object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="our-story" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  PureJeevan was born from a simple belief: that every purchase we make 
                  should contribute to a healthier planet. Founded in 2020 by environmental 
                  scientist Sarah Johnson, our mission is to make sustainable living accessible 
                  and affordable for everyone.
                </p>
                <p>
                  What started as a small collection of eco-friendly products has grown into 
                  a comprehensive marketplace featuring thousands of sustainable alternatives 
                  to everyday items. We carefully vet every product to ensure it meets our 
                  strict environmental and ethical standards.
                </p>
                <p>
                 {"Today, we're proud to serve over 25,000 customers worldwide who share our  commitment to protecting the environment. Together, we've saved millions of plastic bottles from landfills and planted thousands of trees."}
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square relative">
                <Image
                  src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Sustainable living"
                  fill
                  className="object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do, from product selection 
              to customer service and environmental impact.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
             {"Together with our customers, we're making a real difference for the planet."}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-green-300 mb-2">
                  {stat.number}
                </div>
                <div className="text-green-100 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate individuals working together to create a more sustainable future.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-green-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <TreePine className="h-12 w-12 text-green-400" />
            <Zap className="h-8 w-8 text-green-400" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join the Green Revolution
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Every sustainable choice you make creates a ripple effect. 
            Start your eco-friendly journey with us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/products"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Shop Sustainable Products
            </a>
            <a
              href="/contact"
              className="border border-gray-600 hover:border-gray-500 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
