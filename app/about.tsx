import Image from "next/image";

type AboutInfo = {
  name: string;
  birth: string;
  strand: string;
  place_of_birth: string;
  place_of_residence: string;
  hobbies: string;
  interests: string;
};

// Leave `src` out to show a placeholder. To use a real photo, put the file in
// /public/images and set src, e.g. src: "/images/portrait.jpg"
type Photo = {
  src?: string;
  alt: string;
};

const about: AboutInfo[] = [
  {
    name: "Zendrei Martin Jac A. Perales",
    birth: "March 2, 2007",
    strand: "Bachelor of Science in Information Technology",
    place_of_birth: "Cotabato City, Maguindanao",
    place_of_residence: "Davao City, Davao del Sur",
    hobbies: "Singing, Learning Programming",
    interests: "Anime, Music, Video Games, Food, Travel",
  },
];

const portrait: Photo = { src: "/files/images/Perales, Zendrei Martin Jac A-2530.jpg", alt: "Me" };

const gallery: Photo[] = [
  { src: "/files/images/Perales, Zendrei Martin Jac A-2793.jpg", alt: "Photo 1" },
  { src: "/files/images/903069945_1633640078142109_5291421950662292503_n.jpg", alt: "Photo 2" },
  { src: "/files/images/897575222_1631993231640127_6427632146434505544_n.jpg", alt: "Photo 3" },
  { src: "/files/images/902438833_1633501148156002_6332848487227483995_n.jpg", alt: "Photo 4" },
];

const favoriteGames = [
  "Geometry Dash",
  "Roblox",
  "Minecraft",
  "Tekken (specifically Tekken 6, Tag Tournament 2, and Tekken 8)",
  "Need For Speed games",
  "Fate: Unlimited Codes",
  "Uma Musume: Pretty Derby",
];

const favoriteShows = [
  "Detective Conan",
  "Kamen Rider (themed after this site is Kamen Rider Zeztz)",
  "So many anime shows that I can't list them all",
];

const favoriteArtists = [
  "Dara (Bulgarian singer, most listened to artist on Spotify 2026)",
  "Tyler, The Creator",
  "JJ (Austrian-Filipino singer)",
  "Camellia (Japanese EDM producer)",
  "Creo (Austrian EDM producer)",
  "Sissal (Faroese-Danish singer, most listened to artist on Spotify 2025)",
];

function PhotoFrame({
  src,
  alt,
  sizes,
  className = "",
}: Photo & { sizes: string; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-surface ${className}`}
    >
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={`${alt} (placeholder)`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-8"
          >
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <circle cx="9" cy="10" r="1.75" />
            <path d="m21 16-5-5-9 9" />
          </svg>
          <span className="text-sm">{alt}</span>
        </div>
      )}
    </div>
  );
}

function AboutItem({
  name,
  birth,
  strand,
  place_of_birth,
  place_of_residence,
  hobbies,
  interests,
}: AboutInfo) {
  const details = [
    { label: "Name", value: name },
    { label: "Date of Birth", value: birth },
    { label: "Strand", value: strand },
    { label: "Birthplace", value: place_of_birth },
    { label: "Residence", value: place_of_residence },
    { label: "Hobbies", value: hobbies },
    { label: "Interests", value: interests },
  ];

  return (
    <dl className="flex flex-col gap-5">
      {details.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-lg font-semibold">{label}</dt>
          <dd className="mt-1">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function FavoritesList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-3 list-disc space-y-1 pl-6 marker:text-accent-border">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default function About() {
  return (
    <>
      <section aria-labelledby="about" className="mt-14">
        <h2 id="about">About Me</h2>

        {/* Photo on the left, details on the right; stacks on small screens */}
        <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-start md:gap-10">
          <PhotoFrame
            {...portrait}
            sizes="(min-width: 768px) 20rem, 20rem"
            className="mx-auto aspect-4/5 w-full max-w-xs md:max-w-none"
          />
          <div>
            {about.map((item) => (
              <AboutItem key={item.name} {...item} />
            ))}
          </div>
        </div>

        {/* Four more photos along the bottom */}
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {gallery.map((photo) => (
            <li key={photo.alt}>
              <PhotoFrame
                {...photo}
                sizes="(min-width: 640px) 12rem, 50vw"
                className="aspect-square"
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-about" className="mt-14">
        <h2 id="more-about">More about me:</h2>

        <div className="mt-6 flex flex-col gap-8">
          <FavoritesList title="My Favorite Games:" items={favoriteGames} />
          <FavoritesList
            title="My Favorite Shows (not everything is listed):"
            items={favoriteShows}
          />
          <FavoritesList
            title="My Favorite Artists (not everything is listed):"
            items={favoriteArtists}
          />
        </div>
      </section>
    </>
  );
}