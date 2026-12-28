/* Consistent page sizer */
import type { ReactNode } from "react";

type PageProps = {
  children: ReactNode;
};

export default function Page({ children }: PageProps) {
  return (
    <div className="mx-auto w-full max-w-[1600px] border border-red-500 p-5">
      {children}
    </div>
  );
}