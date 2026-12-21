import { DraftingCompass, Settings, Wrench } from "lucide-react";
import type { ServicesPreview } from "@/types/home";

export const servicesPreview: ServicesPreview = {
  title: "Наши услуги",
  linkLabel: "Все услуги",
  items: [
    { id: "design", icon: DraftingCompass, title: "Проектирование", description: "Продумываем размещение оборудования и трасс с учётом особенностей объекта." },
    { id: "installation", icon: Wrench, title: "Монтаж", description: "Устанавливаем кондиционеры и климатические системы с соблюдением технических требований." },
    { id: "maintenance", icon: Settings, title: "Обслуживание", description: "Помогаем поддерживать оборудование в рабочем состоянии и проводим профилактику." },
  ],
};
