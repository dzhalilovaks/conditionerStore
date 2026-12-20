import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function NavigationSearch() {
  return (
    <div className="relative w-[270px] max-w-full max-[1150px]:order-first">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-[10px] top-1/2 size-4 -translate-y-1/2 text-icon"
      />
      <Input
        type="search"
        placeholder="Поиск"
        aria-label="Поиск, скоро"
        disabled
        className="h-[34px] w-full cursor-default bg-background pl-8 text-secondary opacity-100 disabled:cursor-default disabled:opacity-100"
      />
    </div>
  );
}
