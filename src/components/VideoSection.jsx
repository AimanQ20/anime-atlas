export default function VideoSection() {
  return (
    <div className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-white text-center mb-8">Featured Video</h2>
      <div className="max-w-4xl mx-auto">
        <div className="aspect-video">
          <iframe
            width="100%"
            height="100%"
            
            src="https://www.youtube.com/embed/DuH3VpwRWDM"
            title="Anime Atlas Featured Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-lg"
          />
        </div>
      </div>
    </div>
  )
}

