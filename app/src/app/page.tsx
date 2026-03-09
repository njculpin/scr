import Link from "next/link";

const sections = [
  { title: "Car Builder", description: "Design your custom vehicle body, wheels and engine.", href: "/car-builder" },
  { title: "Map Builder", description: "Build tracks and environments for your race.",        href: "/map-builder" },
  { title: "Drive",       description: "Get behind the wheel and race on your map.",          href: "/drive" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 p-12 bg-background text-foreground">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">Sunset City Racers</h1>
        <p className="mt-4 text-lg text-gray-500">Build. Design. Race.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="flex flex-col gap-2 rounded-xl border border-black/10 p-6 hover:bg-black/5 transition-colors"
          >
            <h2 className="text-xl font-semibold">{s.title}</h2>
            <p className="text-sm text-gray-500">{s.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
