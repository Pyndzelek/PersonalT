import {
  LayoutDashboard,
  Users,
  Dumbbell,
  Sheet,
  ChartLine,
} from "lucide-react";
import NavLink from "@/components/navlink";
import SignOutButton from "./auth/sign-out-button";

const navItems = [
  {
    href: "/dashboard",
    label: "Panel główny",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/clients",
    label: "Podopieczni",
    icon: Users,
  },
  {
    href: "/dashboard/exercises",
    label: "Biblioteka ćwiczeń",
    icon: Dumbbell,
  },
  {
    href: "/dashboard/workouts",
    label: "Treningi",
    icon: ChartLine,
  },
  {
    href: "/dashboard/workout-plans",
    label: "Plany treningowe",
    icon: Sheet,
  },
];

export default function Sidebar() {
  return (
    <aside className="flex flex-col w-64  border-r  p-6 ">
      <div className="flex items-center gap-2 mb-10">
        <Dumbbell className="h-8 w-8 text-green-600" />
        <h1 className="text-2xl font-bold">Panel Trenera</h1>
      </div>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <NavLink key={item.href} href={item.href}>
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <SignOutButton />
      </div>
    </aside>
  );
}
