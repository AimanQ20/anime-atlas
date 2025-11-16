import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactForm from '../components/ContactForm'

export default function Contact() {
  return (
    <div className="bg-maroon min-h-screen w-full">
      <Header />
      
      <div className="container mx-auto px-4 py-16 text-white">
        <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>
        
        <div className="max-w-2xl mx-auto">
          <p className="text-lg mb-8 text-center">
            Have questions, suggestions, or feedback? We'd love to hear from you!
          </p>
          
          <ContactForm />
        </div>
      </div>

      <Footer />
    </div>
  )
}

