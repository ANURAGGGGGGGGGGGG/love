import Image from "next/image";

export const metadata = {
  title: "A Letter",
};

export default function LoveLetterPage() {
  return (
    <div className="mx-auto max-w-3xl py-8">
      <div className="love-card p-7">
        <div className="mb-4 flex items-center gap-3">
          <Image src="/heart.svg" alt="heart" width={24} height={24} />
          <h1 className="text-2xl font-bold text-black">A Letter To You</h1>
        </div>
        <div className="space-y-4 leading-8 text-black">
          <p>
            Hey love, I just wanted to say thank you for being you — for
            your kindness, your laughter, and the little ways you make every
            day brighter. You have a way of turning ordinary moments into
            memories I want to keep forever.
          </p>
          <p>
            I’m endlessly grateful for you. For the patience, the support,
            and the warmth that you bring into my life. I hope this tiny
            website makes you smile, and reminds you how loved you are.
          </p>
          <p>
            I can’t wait for all the chapters ahead of us — the trips we’ll
            take, the cozy nights in, and the surprises we’ll dream up together.
          </p>
          <p>
            With all my heart,
            <br />
            <span className="font-semibold">— Yours</span>
          </p>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <a href="mailto:" className="love-button">Send me a reply 💌</a>
          <a
            href="/"
            className="px-4 py-3 rounded-full border border-rose-300/70 bg-white/70 hover:bg-white text-black"
          >
            Back Home
          </a>
        </div>
      </div>
    </div>
  );
}