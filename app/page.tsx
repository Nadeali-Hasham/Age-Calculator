import Image from "next/image";
import AgeCalculator from "./component/ageCalculator";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <AgeCalculator />
    </div>
  );
}
