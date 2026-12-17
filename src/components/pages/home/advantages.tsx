import { ClipboardCheck, Headset, ShieldCheck, SlidersHorizontal, Wrench } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { homeAdvantages } from "@/data/home/advantages";

const icons = {
  selection: SlidersHorizontal,
  installation: Wrench,
  warranty: ShieldCheck,
  service: ClipboardCheck,
  consultation: Headset,
};

export default function HomeAdvantages() {
  return (
    <section className="home-advantages" aria-labelledby="advantages-title">
      <h2 id="advantages-title">{homeAdvantages.title}</h2>
      <ul className="home-advantages-list">
        {homeAdvantages.items.map(({ id, icon, title, text }) => {
          const Icon = icons[icon];
          return (
            <li className="home-advantage" key={id}>
              <span className="home-advantage-icon" aria-hidden="true"><Icon /></span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <Separator className="home-section-separator" />
    </section>
  );
}
