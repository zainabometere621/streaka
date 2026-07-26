import { Flame, Plus } from "lucide-react";
import { Button } from "../ui/button";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-10 py-4 border-b border-[#ECE7DF]">
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFE4D8]">
          <Flame className="h-7 w-7 text-[#E8491D] " />
        </div>
        <span className="text-2xl font-semibold text-[#211D1A]">Streaka</span>
      </div>

      <Button className="bg-[#E8491D] text-base p-4 hover:bg-[#d13f18] text-white">
        <Plus />
        New habit
      </Button>
    </header>
  );
}
