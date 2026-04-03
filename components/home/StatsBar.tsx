const stats = [
  { value: "200+", label: "Projects" },
  { value: "5,000+", label: "Happy Families" },
  { value: "5+", label: "Cities in Rajasthan" },
  { value: "30+", label: "Builder Partners" },
];

export default function StatsBar() {
  return (
    <section className="bg-navy-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-amber-500 md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
