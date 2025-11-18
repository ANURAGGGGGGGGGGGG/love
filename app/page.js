import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center gap-6 py-6 max-[426px]:gap-4 max-[426px]:py-4">
      {/* Banner GIF between navbar and hero */}
      <div className="w-full overflow-hidden rounded-2xl ring-1 ring-rose-300/40 max-[426px]:rounded-xl">
        <img
          src="https://i.pinimg.com/originals/e0/08/11/e0081139d1de9c1ccc694d9df2ed27b3.gif"
          alt="Love banner"
          className="w-full object-cover  md:h-150 max-[426px]:h-110"
        />
      </div>
      <section className="love-card w-full max-w-3xl p-8 max-[426px]:p-5">
        <div className="mb-6 max-[426px]:mb-4 flex items-center gap-3 max-[426px]:gap-2">
          <Image src="/heart-black.svg" alt="heart" width={28} height={28} />
          <h1 className="text-3xl max-[426px]:text-2xl font-bold tracking-tight text-black">To My Love</h1>
        </div>
        <p className="text-lg leading-8 max-[426px]:text-base max-[426px]:leading-7 text-black">
          You light up my world in a million little ways. I made this
          tiny corner of the internet just for you — a place to keep our
          moments, our story, and a letter from my heart.
        </p>

        <div className="mt-8 max-[426px]:mt-6 flex flex-wrap items-center gap-4 max-[426px]:gap-3">
          <Link href="/letter" className="love-button text-sm max-[426px]:text-sm">
            Read My Letter
          </Link>
          <Link
            href="/story"
            className="px-4 py-3 max-[426px]:px-3 max-[426px]:py-2.5 text-sm rounded-full border border-rose-300/70 bg-white/70 hover:bg-white text-black"
          >
            Our Story
          </Link>
          <Link
            href="/gallery"
            className="px-4 py-3 max-[426px]:px-3 max-[426px]:py-2.5 text-sm rounded-full border border-rose-300/70 bg-white/70 hover:bg-white text-black"
          >
            Photo Gallery
          </Link>
        </div>
      </section>
    </div>
  );
}
