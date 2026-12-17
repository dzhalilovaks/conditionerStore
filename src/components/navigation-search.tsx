import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function NavigationSearch() {
  return (
    <div className="navigation-search">
      <Search aria-hidden="true" />
      <Input type="search" placeholder="Поиск" aria-label="Поиск, скоро" disabled />
    </div>
  );
}
