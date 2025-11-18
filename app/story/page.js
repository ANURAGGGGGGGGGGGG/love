export const metadata = {
  title: "Our Story",
};

export default function StoryPage() {
  const timeline = [
    {
      title: "When we first met",
      text:
        "I still remember the butterflies. Your smile felt like home.",
    },
    {
      title: "Our first date",
      text:
        "Nervous laughter, long conversations, and the feeling that time could stop.",
    },
    {
      title: "Little traditions",
      text:
        "The songs we hum, the silly jokes, and the way we say goodnight.",
    },
    {
      title: "Everyday love",
      text:
        "Not just the big moments — the small ones that make everything sweet.",
    },
  ];

  return (
    <div className="mx-auto max-w-3xl py-8">
      <h1 className="mb-4 text-3xl font-bold">Our Story</h1>
      <p className="mb-8 opacity-85">
        A few chapters from us. Edit these to make it truly ours.
      </p>

      <ol className="space-y-6">
        {timeline.map((item, idx) => (
          <li key={idx} className="love-card p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--love-rose)] text-sm font-bold">
                {idx + 1}
              </span>
              <h3 className="text-xl font-semibold">{item.title}</h3>
            </div>
            <p className="mt-3 leading-7 opacity-85">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}