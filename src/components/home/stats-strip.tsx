const stats = [
  { value: "150+", label: "Qualified Doctors" },
  { value: "99%", label: "Success Rate" },
  { value: "500+", label: "Modern Rooms" },
  { value: "50k+", label: "Happy Patients" },
];

export function StatsStrip() {
  return (
    <section aria-label="MediLink in numbers" className="bg-ink text-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 text-center sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse gap-2">
            <dt className="text-base font-medium text-white/70 sm:text-lg">{stat.label}</dt>
            <dd className="text-4xl font-bold tracking-tight text-accent sm:text-5xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
export default StatsStrip;