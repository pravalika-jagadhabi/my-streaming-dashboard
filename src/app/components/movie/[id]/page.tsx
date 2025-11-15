import { fetchMovieById } from '@/lib/tmdb'
import Image from 'next/image'
import { Movie } from '@/types/movie'

export default async function MoviePage({ params }: { params: { id: string } }) {
  const data: Movie = await fetchMovieById(params.id)

  const poster = data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : '/placeholder.jpg'

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="min-w-[300px] md:w-1/3">
          <div className="relative w-full h-[450px] rounded overflow-hidden">
            <Image src={poster} alt={data.title || data.name} width={500} height={750} style={{ objectFit: 'cover' }} />
          </div>
        </div>

        <div className="md:flex-1">
          <h1 className="text-3xl font-bold">{data.title || data.name}</h1>
          <p className="mt-3 text-gray-300">{data.overview}</p>
          <div className="mt-4 space-y-1 text-sm text-gray-400">
            <div><strong>Release:</strong> {data.release_date}</div>
            <div><strong>Rating:</strong> {data.vote_average ?? 'N/A'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
