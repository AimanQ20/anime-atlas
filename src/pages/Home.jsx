import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TextCard from '../components/TextCard'
import homepageData from '../data/homepageData.json'
import AIChatBox from '../components/AIChatBox'
import VideoSection from '../components/VideoSection'
import AnimeAPI from '../components/AnimeAPI'
import FeedbackForm from '../components/FeedbackForm'

export default function Home() {
  const [cards] = useState(homepageData.cards)

  return (
    <div className="bg-maroon min-h-screen w-full">
      <Header />

      {/* DISCOVER BANNER */}
      <div className="relative h-[400px] overflow-hidden bg-black">
        <img
          src={homepageData.discoverImage}
          alt="discover"
          className="w-full h-full object-cover animate-zoomIn"
        />
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
          text-white text-5xl md:text-6xl font-extrabold tracking-[10px]
          drop-shadow-[0_0_20px_black] font-rubik animate-fadeInGlow">
          {homepageData.discoverText}
        </p>
      </div>

      {/* SPACE BELOW BANNER */}
      <div className="my-[150px]"></div>

      {/* CARD ROW - 2x2 Grid */}
      <div className="grid grid-cols-2 gap-[10px] mt-[60px] px-4 justify-items-center max-w-[800px] mx-auto" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
        {cards.map((card) => (
          <TextCard
            key={card.id}
            image={card.image}
            title={card.title}
            text={card.text}
            path={card.path}
          />
        ))}
      </div>

      {/* Video Section */}
      <VideoSection />

      {/* API Section */}
      <AnimeAPI />

      {/* AI Chat Box */}
      <AIChatBox />

      {/* Feedback Form Section */}
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Send Us Your Feedback</h2>
        <FeedbackForm />
      </div>

      <Footer />
    </div>
  )
}

