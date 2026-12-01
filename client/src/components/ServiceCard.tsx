
type ServiceCardProps = {
  number: string;
  title: string;
  description: string;
};

function ServiceCard({
  number,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-2 hover:border-orange-400/50 hover:bg-white/[0.06]">
      <div className="mb-8 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {number}
        </span>

        <span className="text-2xl text-orange-400 transition group-hover:rotate-45">
          ↗
        </span>
      </div>

      <h3 className="mb-4 text-2xl font-semibold">
        {title}
      </h3>

      <p className="leading-7 text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default ServiceCard;
