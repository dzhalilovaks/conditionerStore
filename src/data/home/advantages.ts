import { ClipboardCheck, Headset, ShieldCheck, SlidersHorizontal, Wrench } from "lucide-react";
import type { Advantages } from "@/types/home";

export const advantages: Advantages = {
  title: "Почему выбирают нас",
  items: [
    { id: "selection", icon: SlidersHorizontal, title: "Подбор под ваши задачи", text: "Учитываем площадь, особенности помещения и ваши пожелания." },
    { id: "installation", icon: Wrench, title: "Профессиональный монтаж", text: "Устанавливаем кондиционеры с учётом технических требований." },
    { id: "warranty", icon: ShieldCheck, title: "Гарантия на оборудование", text: "Помогаем разобраться в условиях гарантии производителя." },
    { id: "service", icon: ClipboardCheck, title: "Сервис и обслуживание", text: "Помогаем поддерживать оборудование в рабочем состоянии." },
    { id: "consultation", icon: Headset, title: "Поддержка специалистов", text: "Консультируем по выбору оборудования и дальнейшей эксплуатации." },
  ],
};
