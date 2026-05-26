export default function FeatureCard({ icon, title }) {
  return (
    <div className="bg-white/10 p-8 rounded-3xl text-center">
      <div className="flex justify-center mb-4">
        {icon}
      </div>

      <h3 className="text-2xl font-bold">
        {title}
      </h3>
    </div>
  );
}