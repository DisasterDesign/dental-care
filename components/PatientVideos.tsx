'use client';

import { useRef } from 'react';

const videos = [
  { id: 'smile', title: 'לחייך שוב בביטחון' },
  { id: 'family', title: 'שלושה דורות במרפאה' },
  { id: 'anxiety', title: 'להתגבר על הפחד מטיפול שיניים' },
];

export default function PatientVideos() {
  const playing = useRef<HTMLVideoElement | null>(null);

  return (
    <section id="videos" aria-labelledby="videos-title" className="glass-section px-4 py-16 md:py-20">
      <h2 id="videos-title" className="mb-9 text-center text-3xl font-bold text-[#1A2B3C] md:text-4xl">
        המטופלים שלנו מספרים
      </h2>
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
        {videos.map(({ id, title }) => (
          <figure key={id} className="mx-auto w-full max-w-xs">
            <video
              aria-label={title}
              className="aspect-[9/16] w-full rounded-2xl bg-black shadow-lg"
              controls
              playsInline
              preload="none"
              poster={`/videos/${id}.jpg`}
              src={`/videos/${id}.mp4`}
              onPlay={({ currentTarget }) => {
                if (playing.current !== currentTarget) playing.current?.pause();
                playing.current = currentTarget;
              }}
            />
            <figcaption className="mt-3 text-center text-lg font-semibold text-[#1A2B3C]">
              {title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
