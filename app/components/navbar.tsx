import { useRouter, usePathname } from "next/navigation";
import { InboxIcon, LayoutDashboardIcon, PlugZap } from "lucide-react";

export default function Navbar() {
  const pathName = usePathname();
  const router = useRouter();

  const sidebarItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboardIcon />,
      link: "/",
    },
    {
      id: "inbox",
      label: "Inbox",
      icon: <InboxIcon />,
      link: "/inbox",
    },
    {
      id: "integrations",
      label: "Integrations",
      icon: <PlugZap />,
      link: "/integrations",
    },
  ];
  return (
    <nav className="w-[15vw] h-full bg-secondary">
      <div className="flex flex-col gap-4 p-4">
        {sidebarItems.map((item) => {
          return (
            <div
              className={`flex items-center gap-2  text-white cursor-pointer border-2 p-2 border-white rounded-lg ${
                pathName === item.link ? "border-secondary text-secondary" : ""
              }`}
              key={item.id}
              onClick={() => router.push(item.link)}
            >
              <span className="text-sm">{item?.icon}</span> <p>{item?.label}</p>
            </div>
          );
        })}
      </div>
      <div></div>
    </nav>
  );
}
