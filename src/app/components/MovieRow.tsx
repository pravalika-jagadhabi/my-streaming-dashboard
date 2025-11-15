'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Movie } from '@/types/movie'

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[], categoryTitle: string }) {
  return (
    <section>
      <h3 className="text-lg font-semibold mb-3">{categoryTitle}</h3>
      <div className="flex gap-3 overflow-x-auto pb-4 snap-x scrollbar-hide">
        {movies.map(m => (
          <Link key={m.id} href={`/movie/${m.id}`} className="min-w-[150px] snap-start">
            <div className="group cursor-pointer">
              <div className="relative w-[150px] h-[225px] rounded overflow-hidden">
                <Image
                  src={m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : '/placeholder.jpg'}
                  alt={m.title || m.name}
                  width={150}
                  height={225}
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <p className="mt-2 text-sm line-clamp-2 w-[150px]">{m.title || m.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
