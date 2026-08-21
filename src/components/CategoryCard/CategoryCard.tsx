import Link from "next/link";

type CategoryCardProps = {
  title: string;
  description: string;
  emoji: string;
  href: string;
};

export default function CategoryCard({
  title,
  description,
  emoji,
  href,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-3xl border border-[#EAE6DD] bg-[#FCFAF5] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C8795A]/30 hover:shadow-xl"
    >

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm transition duration-300 group-hover:scale-110">
        {emoji}
      </div>

      <h3 className="mt-6 text-xl font-bold text-[#354231]">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#7A8176]">
        {description}
      </p>

      <div className="mt-5 text-sm font-semibold text-[#5F7358]">
        Explore category →
      </div>

    </Link>
  );
}