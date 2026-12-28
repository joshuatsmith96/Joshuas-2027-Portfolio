/* Consistent page sizer */
import type { ReactNode } from "react";

type PageProps = {
  children: ReactNode;
};

export default function Page({ children }: PageProps) {
  return (
    <div className="mx-auto w-full max-w-[1450px] py-5 px-20">
      {children}
    </div>
  );
}