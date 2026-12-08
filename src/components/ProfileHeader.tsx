type Props = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          className="h-32 w-32 rounded-full object-cover ring-[5px] ring-white/80 shadow-[0_14px_32px_-8px_rgba(74,48,32,0.45),0_4px_10px_-4px_rgba(74,48,32,0.25)] sm:h-36 sm:w-36 dark:ring-white/10 dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.7)]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-cafe-caramel to-cafe-roast text-5xl font-bold text-cafe-cream ring-[5px] ring-white/80 shadow-[0_14px_32px_-8px_rgba(74,48,32,0.45),0_4px_10px_-4px_rgba(74,48,32,0.25)] sm:h-36 sm:w-36 dark:ring-white/10"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-[1.625rem] font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[0.9375rem] text-cafe-roast/90 dark:text-cafe-mocha">{bio}</p>
    </header>
  );
}
