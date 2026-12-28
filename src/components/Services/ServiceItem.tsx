export type Service = {
  title: string;
  description: string;
  result: string;
  proof: string;
};

export default function ServiceItem({ title, description, result, proof }: Service) {
  return (
    <li className="grid gap-5 border-t border-[#d5deed] py-8 lg:grid-cols-2 lg:gap-14 dark:border-[#22304a]">
      <div>
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h3>
        <p className="mt-2 leading-relaxed text-[#475673] dark:text-[#b8c5dc]">
          {description}
        </p>
      </div>
      <div>
        <p className="w-fit bg-linear-to-r from-[#2456d6] to-[#0b7f78] bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-[2.5rem] sm:leading-tight dark:from-[#5b8cff] dark:to-[#2fe3cf]">
          {result}
        </p>
        <p className="mt-1 leading-relaxed text-[#475673] dark:text-[#b8c5dc]">
          {proof}
        </p>
      </div>
    </li>
  );
}
