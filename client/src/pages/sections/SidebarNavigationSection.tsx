import { ChevronUpIcon } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navigationItems = [
  {
    label: "Turf Booking",
    icon: "/figmaAssets/ic-round-date-range.svg",
  },
  {
    label: "My Turf",
    icon: "/figmaAssets/material-symbols-home-outline.svg",
  },
  {
    label: "Reports",
    icon: "/figmaAssets/iconoir-reports.svg",
  },
  {
    label: "My Feed",
    icon: "/figmaAssets/mdi-feedback-outline.svg",
  },
  {
    label: "Coaching",
    icon: "/figmaAssets/icon-park-solid-sport.svg",
  },
];

const ecommerceSubItems = [
  {
    label: "Product Listing",
    isActive: true,
  },
  {
    label: "My Orders",
    isActive: false,
  },
];

const bottomNavigationItems = [
  {
    label: "Events",
    icon: "/figmaAssets/material-symbols-event-list.svg",
  },
  {
    label: "My Contacts",
    icon: "/figmaAssets/material-symbols-contacts-outline.svg",
  },
  {
    label: "Partners",
    icon: "/figmaAssets/mdi-partnership-outline.svg",
  },
  {
    label: "Privacy Policy",
    icon: "/figmaAssets/material-symbols-privacy-tip-outline-rounded.svg",
  },
];

export const SidebarNavigationSection = (): JSX.Element => {
  return (
    <aside className="w-full h-full bg-white border-r border-[#eaeaea] flex flex-col">
      <header className="flex items-center gap-2 px-4 py-7">
        <img
          className="w-4 h-4"
          alt="Menu"
          src="/figmaAssets/material-symbols-menu.svg"
        />
        <h1 className="[font-family:'Inter',Helvetica] font-semibold text-[#c9222d] text-base tracking-[0] leading-[normal]">
          PARTNER APP
        </h1>
      </header>

      <Separator className="bg-[#eaeaea]" />

      <nav className="flex-1 flex flex-col px-[10px] pt-[73px]">
        <div className="flex flex-col gap-[9px]">
          {navigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto justify-start gap-2.5 px-2.5 py-[5px] hover:bg-transparent"
            >
              <img className="w-5 h-5" alt={item.label} src={item.icon} />
              <span className="[font-family:'Inter',Helvetica] font-normal text-black text-xs tracking-[0] leading-[normal]">
                {item.label}
              </span>
            </Button>
          ))}

          <div className="flex flex-col">
            <Button
              variant="ghost"
              className="h-auto justify-start gap-2.5 px-2.5 py-[5px] hover:bg-transparent"
            >
              <img
                className="w-5 h-[19px]"
                alt="Ecommerce"
                src="/figmaAssets/material-symbols-add-business-outline.svg"
              />
              <span className="[font-family:'Inter',Helvetica] font-normal text-black text-xs tracking-[0] leading-[normal]">
                Ecommerce
              </span>
              <ChevronUpIcon className="w-[9px] h-[9px] ml-auto" />
            </Button>

            <div className="flex flex-col gap-0 pl-[33px] pt-[7px]">
              {ecommerceSubItems.map((subItem, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className={`h-[25px] justify-center px-3 py-2 hover:bg-transparent ${
                    subItem.isActive ? "bg-[#eeeeee] rounded-[5px]" : ""
                  }`}
                >
                  <span
                    className={`[font-family:'Inter',Helvetica] font-normal text-[11px] tracking-[0] leading-[normal] whitespace-nowrap ${
                      subItem.isActive ? "text-[#c9222d]" : "text-black"
                    }`}
                  >
                    {subItem.label}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          {bottomNavigationItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto justify-start gap-2.5 px-2.5 py-[5px] hover:bg-transparent"
            >
              <img className="w-5 h-5" alt={item.label} src={item.icon} />
              <span className="[font-family:'Inter',Helvetica] font-normal text-black text-xs tracking-[0] leading-[normal]">
                {item.label}
              </span>
            </Button>
          ))}
        </div>
      </nav>

      <div className="px-4 pb-[13px]">
        <Separator className="bg-[#eaeaea] mb-[17px]" />
        <div className="flex items-center gap-2.5">
          <Avatar className="w-[29px] h-[29px]">
            <AvatarImage src="/figmaAssets/image.png" alt="Fenil Shilodre" />
            <AvatarFallback>FS</AvatarFallback>
          </Avatar>
          <div className="flex flex-col flex-1">
            <span className="[font-family:'Inter',Helvetica] font-medium text-[#303030] text-xs tracking-[0] leading-[normal]">
              Fenil Shilodre
            </span>
            <span className="[font-family:'Inter',Helvetica] font-normal text-[#303030] text-[8.4px] tracking-[0] leading-[normal]">
              Venue Owner
            </span>
          </div>
          <Button variant="ghost" size="icon" className="w-[15px] h-[15px] p-0">
            <img
              className="w-[15px] h-[15px]"
              alt="Logout"
              src="/figmaAssets/streamline-logout-1.svg"
            />
          </Button>
        </div>
      </div>
    </aside>
  );
};
