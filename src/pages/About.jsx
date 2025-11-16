import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div className="bg-maroon min-h-screen w-full">
      <Header />
      
      <div className="container mx-auto px-4 py-16 text-white">
        <h1 className="text-4xl font-bold mb-8 text-center">About Anime Atlas</h1>
        
        <div className="max-w-3xl mx-auto space-y-6 text-lg leading-relaxed">
          <p>
            Welcome to <strong>Anime Atlas</strong>, your comprehensive guide to the world of anime!
          </p>
          
          <p>
            Our mission is to help anime enthusiasts discover new series, explore different genres, 
            and learn about the rich culture and locations that inspire these incredible stories.
          </p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4 text-red-500">What We Offer</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Explore vast anime genres including thriller, action, fantasy, slice of life, and romance</li>
            <li>Discover famous Japanese foods featured in anime</li>
            <li>Learn about real-life Japanese locations seen in your favorite series</li>
            <li>Immerse yourself in Japanese culture, traditions, and festivals</li>
          </ul>
          
          <p className="mt-8">
            Whether you're a seasoned anime fan or just starting your journey, Anime Atlas is here 
            to guide you through the amazing world of Japanese animation.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  )
}

