export default function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-full border border-[#c9d7f2] bg-[#e8eefb] px-3.5 py-1 text-[0.9375rem] dark:border-[#2c3f66] dark:bg-[#16203a]">
      {children}
    </li>
  );
}
