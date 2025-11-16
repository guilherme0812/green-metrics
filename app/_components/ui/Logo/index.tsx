import Link from "next/link";
import { LuLeaf } from "react-icons/lu";

function Logo() {
  return (
    <Link href={"/"}>
      <div className="flex gap-2 items-center">
        <LuLeaf className="text-xl" />
        <h1>Green Matrics</h1>
      </div>
    </Link>
  );
}

export default Logo;
