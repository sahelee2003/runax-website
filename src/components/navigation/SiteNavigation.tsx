import { useState, useSyncExternalStore } from "react";
import { Menu } from "lucide-react";
import type { NavItem } from "../../data/navigation";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

const navFont = "font-[Poppins,Lato,sans-serif]! font-medium";
const menuButton = "flex min-h-11 items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-[.875rem] font-semibold text-white! hover:bg-white/20";
const groupTitle = "mx-2! mb-2! text-[.72rem] font-black uppercase tracking-[.1em] text-(--brand-red)";
const groupLink = "block! min-h-10 rounded-lg! px-3 py-2 text-[.9rem] leading-[1.45] text-(--ink)! hover:bg-(--brand)! hover:text-white! focus-visible:bg-(--brand)! focus-visible:text-white! transition-colors";
const desktopItem = `${navFont} relative whitespace-nowrap text-[.85rem] max-xl:text-[.8rem] uppercase tracking-[.03em] text-white/95! hover:text-white! hover:bg-white/10! rounded-lg transition-colors`;
const itemSpacing = "min-h-10 px-2.5 max-xl:px-2";
const activeItem = "bg-white/12! text-white! after:absolute after:inset-x-2.5 max-xl:after:inset-x-2 after:bottom-[3px] after:h-[2.5px] after:rounded-full after:bg-(--brand-red)";
const dropdown = "nav-dropdown max-h-[75svh] overflow-auto p-4";

function subscribeToRoute(update: () => void) {
  document.addEventListener('astro:after-swap', update);
  return () => document.removeEventListener('astro:after-swap', update);
}

export default function SiteNavigation({
  items,
  currentPath: initialPath,
}: {
  items: NavItem[];
  currentPath: string;
}) {
  const currentPath = useSyncExternalStore(subscribeToRoute, () => location.pathname, () => initialPath);
  const portalContainer = typeof document === "undefined" ? null : document.getElementById("navigation-portals");
  const [open, setOpen] = useState(false);

  return (
    <>
      <NavigationMenu
        className="min-w-0 max-w-none flex-initial max-[1081px]:hidden"
        portalContainer={portalContainer}
        align="center"
        aria-label="Main navigation"
      >
        <NavigationMenuList className="gap-1">
          {items.map((item) => {
            const isActive = item.href === currentPath;
            const hasActiveChild = item.groups?.some(group =>
              group.links.some(link => link.href === currentPath)
            );
            const isCta = item.label.toLowerCase() === 'apply online';
            return (
              <NavigationMenuItem key={item.label}>
                {item.href && !item.groups && (
                  <NavigationMenuLink
                    href={item.href}
                    active={isActive}
                    className={
                      isCta
                        ? `${navFont} ml-1.5 min-h-10 whitespace-nowrap rounded-lg bg-(--brand-red)! px-3.5 max-xl:px-3 text-[.82rem] max-xl:text-[.78rem] font-semibold uppercase tracking-[.04em] text-white! shadow-[0_6px_16px_rgba(237,28,36,0.3)] hover:bg-(--brand-red-deep)! transition-colors`
                        : `main-nav-link ${desktopItem} ${itemSpacing} ${isActive ? activeItem : ""}`
                    }
                  >
                    {item.label}
                  </NavigationMenuLink>
                )}
                {item.groups && (
                  <>
                    <NavigationMenuTrigger
                      className={`${desktopItem} ${itemSpacing} ${isActive || hasActiveChild ? activeItem : ""} bg-transparent! data-popup-open:bg-white/15! data-popup-open:text-white!`}
                      data-current={(isActive || hasActiveChild) || undefined}
                    >
                      {item.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className={`${dropdown} w-[290px]`}>
                        {item.groups.map((group) => (
                          <div key={group.label}>
                            <p className={groupTitle}>{group.label}</p>
                            {group.links.map((link) => (
                              <NavigationMenuLink
                                className={groupLink}
                                aria-current={link.href === currentPath ? "page" : undefined}
                                href={link.href}
                                key={link.href}
                              >
                                {link.label}
                              </NavigationMenuLink>
                            ))}
                          </div>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </>
                )}
              </NavigationMenuItem>
            );
          })}
        </NavigationMenuList>
      </NavigationMenu>

      <div className="min-[1081px]:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className={menuButton}>
            <Menu size={20} aria-hidden="true" />
            <span>Menu</span>
          </SheetTrigger>
          <SheetContent portalContainer={portalContainer} className="mobile-sheet w-[min(92vw,400px)]! max-w-[400px]! overflow-y-auto p-5 [&_[data-slot=sheet-close]]:min-h-11 [&_[data-slot=sheet-close]]:min-w-11">
            <SheetHeader>
              <SheetTitle className="text-(--brand-deep)">Runax Institute</SheetTitle>
              <SheetDescription>
                Courses, gallery, blog and admissions
              </SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile navigation" className="px-2 pb-8">
              <Accordion>
                {items.map((item) =>
                  item.groups ? (
                    <AccordionItem value={item.label} key={item.label}>
                      <div className="flex items-center [&>*]:flex-1">
                        <AccordionTrigger className={`${navFont} min-h-[50px] text-[.98rem] text-(--ink)`}>{item.label}</AccordionTrigger>
                      </div>
                      <AccordionContent keepMounted>
                        {item.groups.map((group) => (
                          <div className="py-2" key={group.label}>
                            {group.links.map((link) => (
                              <a
                                className={groupLink}
                                key={link.href}
                                aria-current={link.href === currentPath ? "page" : undefined}
                                href={link.href}
                                onClick={() => setOpen(false)}
                              >
                                {link.label}
                              </a>
                            ))}
                          </div>
                        ))}
                      </AccordionContent>
                    </AccordionItem>
                  ) : (
                    <a
                      key={item.label}
                      className={`${navFont} block min-h-[50px] border-b border-(--line) py-3 text-[.98rem] text-(--ink) hover:text-(--brand-red)!`}
                      href={item.href}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </a>
                  ),
                )}
              </Accordion>
              <a
                href="/payment/"
                onClick={() => setOpen(false)}
                className="mt-5 flex min-h-12 items-center justify-center rounded-xl bg-(--brand-red) font-bold text-white! hover:bg-(--brand-red-deep) transition-colors"
              >
                Quick Pay — Admission Kit
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
