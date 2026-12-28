/* Creating this page as a consistent page sizer. */
import type { ReactNode } from "react"

type Page = {
    children: ReactNode;
}

export default function Page({children}: Page){
    return(
        <div>{children}</div>
    )
}