import Image from 'next/image'
import { Movie } from '@/types/movie'
import Link from 'next/link'

export default function HeroBanner({ movie }: { movie: Movie }) {
  const backdrop = movie.backdrop_path ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : '/placeholder.jpg'
  return (
    <section className="relative h-72 md:h-96 rounded overflow-hidden">
      <Image src={backdrop} alt={movie.title || movie.name || 'Movie'} fill priority style={{ objectFit: 'cover' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute bottom-6 left-6 max-w-xl">
        <h2 className="text-2xl md:text-4xl font-bold">{movie.title || movie.name}</h2>
        <p className="mt-2 line-clamp-3 text-sm text-gray-200 max-w-lg">{movie.overview}</p>
        <Link href={`/movie/${movie.id}`} className="inline-block mt-4 px-4 py-2 border rounded">View Details</Link>
      </div>
    </section>
  )
}
