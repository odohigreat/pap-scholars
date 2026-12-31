export function YouTubePlayer({ id, title }: { id: string; title: string }) {
  return (
    <iframe
      className="block aspect-video h-full min-h-[200px] w-full border-0"
      src={`https://www.youtube-nocookie.com/embed/${id}?playsinline=1`}
      title={title}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      allow="encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  );
}
