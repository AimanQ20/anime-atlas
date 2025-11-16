export default function AnimeCard({ name, image, alt, variant = 'default' }) {
  if (variant === 'genre') {
    // For genre pages (Fantasy, Slice of Life)
    return (
      <div className="bg-white rounded-[10px] shadow-[0_4px_6px_rgba(0,0,0,0.2)] flex h-[350px] relative flex-[1_1_200px] max-w-[300px] group cursor-pointer">
        <img 
          src={image} 
          alt={alt} 
          className="w-full h-full rounded-[10px] object-cover min-h-[250px]"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.8)] text-white p-[15px] text-center font-bold text-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100 rounded-b-[10px]">
          {name}
        </div>
      </div>
    )
  }
  
  // For thriller page
  return (
    <div className="flex flex-col items-center">
      <img 
        src={image} 
        alt={alt} 
        className="w-[190px] h-[290px] rounded-[10px] bg-maroon shadow-[0_4px_10px_rgba(0,0,0,0.7)] transition-all duration-300 object-cover hover:scale-110 hover:cursor-pointer hover:shadow-[0_8px_20px_rgba(0,0,0,0.9),0_0_15px_red]"
      />
      <figcaption className="text-white font-[650] indent-[10px] mt-[5px] text-sm font-sans">
        {name}
      </figcaption>
    </div>
  )
}

