import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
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

const navFont = "font-display! font-semibold";
const menuButton = "flex min-h-10 items-center gap-2 rounded-full border border-(--brand-deep)/20 bg-white px-4 py-2 text-[.85rem] font-semibold text-(--brand-deep)! shadow-xs transition-colors hover:border-[#C99220] hover:text-(--brand-red)!";
const groupTitle = "mx-2! mb-2! text-[.72rem] font-black uppercase tracking-[.1em] text-[#b9831a]";
const groupLink = "block! min-h-10 rounded-lg! px-3 py-2 text-[.9rem] leading-[1.45] text-(--ink)! hover:bg-(--brand)! hover:text-white! focus-visible:bg-(--brand)! focus-visible:text-white! transition-colors";
const navUnderline = "after:absolute after:inset-x-2.5 max-xl:after:inset-x-2 after:bottom-[3px] after:h-[2.5px] after:rounded-full after:bg-[#C99220] after:origin-left after:scale-x-0 after:transition-transform after:duration-250 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 data-popup-open:after:scale-x-100 data-open:after:scale-x-100";
const desktopItem = `${navFont} relative whitespace-nowrap text-[.86rem] max-xl:text-[.8rem] uppercase tracking-[.03em] text-(--brand-deep)! hover:text-(--brand-red)! bg-transparent! hover:bg-transparent! focus:bg-transparent! data-active:bg-transparent! data-popup-open:bg-transparent! data-open:bg-transparent! rounded-none transition-colors ${navUnderline}`;
const itemSpacing = "min-h-10 px-2.5 max-xl:px-2";
const activeItem = "text-(--brand-deep)! after:scale-x-100!";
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
  const [menuValue, setMenuValue] = useState<string | null>(null);
  const splitRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setMenuValue(null);
      closeTimerRef.current = null;
    }, 180);
  };

  useEffect(() => () => clearCloseTimer(), []);

  return (
    <>
      <NavigationMenu
        className="min-w-0 max-w-none flex-initial max-[1081px]:hidden"
        portalContainer={portalContainer}
        anchor={menuValue ? splitRefs.current[menuValue] ?? undefined : undefined}
        align="center"
        value={menuValue}
        onValueChange={(value) => {
          clearCloseTimer();
          setMenuValue(value as string | null);
        }}
        aria-label="Main navigation"
      >
        <NavigationMenuList className="gap-1.5 xl:gap-2.5">
          {items.map((item) => {
            const isActive = item.href === currentPath;
            const hasActiveChild = item.groups?.some(group =>
              group.links.some(link => link.href === currentPath)
            );
            const isCta = item.label.toLowerCase() === 'apply online';
            return (
              <NavigationMenuItem key={item.label} value={item.label}>
                {item.href && !item.groups && (
                  <NavigationMenuLink
                    href={item.href}
                    active={isActive}
                    className={
                      isCta
                        ? `${navFont} relative z-10 ml-2 inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-(--brand-red)! px-6 max-xl:px-4.5 text-[.82rem] max-xl:text-[.78rem] font-bold uppercase tracking-[.04em] text-white! shadow-[0_8px_20px_rgba(199,0,10,0.28)] hover:bg-(--brand-red-deep)! transition-colors`
                        : `main-nav-link ${desktopItem} ${itemSpacing} ${isActive ? activeItem : ""}`
                    }
                  >
                    <span>{item.label}</span>
                    {isCta && <ArrowUpRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />}
                  </NavigationMenuLink>
                )}
                {item.groups && (
                  <>
                    {item.href ? (
                      <div
                        ref={(el) => {
                          splitRefs.current[item.label] = el;
                        }}
                        className={`relative inline-flex items-center transition-colors ${navUnderline} ${menuValue === item.label ? "after:scale-x-100!" : ""} ${isActive || hasActiveChild ? activeItem : ""}`}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") {
                            clearCloseTimer();
                            setMenuValue(item.label);
                          }
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === "mouse") {
                            scheduleClose();
                          }
                        }}
                      >
                        <NavigationMenuLink
                          href={item.href}
                          active={isActive}
                          onClick={() => {
                            clearCloseTimer();
                            setMenuValue(null);
                          }}
                          className={`main-nav-link ${navFont} whitespace-nowrap min-h-10 rounded-l-lg rounded-r-none bg-transparent! pl-2.5 pr-0.5 max-xl:pl-2 text-[.86rem] max-xl:text-[.8rem] uppercase tracking-[.03em] text-(--brand-deep)! hover:bg-transparent! hover:text-(--brand-red)! focus:bg-transparent! data-active:bg-transparent! transition-colors`}
                        >
                          {item.label}
                        </NavigationMenuLink>
                        <NavigationMenuTrigger
                          aria-label={`Toggle ${item.label} menu`}
                          className={`${navFont} min-h-10 rounded-l-none rounded-r-lg bg-transparent! pl-0.5 pr-2 max-xl:pr-1.5 text-(--brand-deep)! hover:bg-transparent! hover:text-(--brand-red)! data-popup-open:bg-transparent! data-popup-open:text-(--brand-red)! [&>svg]:ml-0`}
                          data-current={(isActive || hasActiveChild) || undefined}
                        />
                      </div>
                    ) : (
                      <NavigationMenuTrigger
                        className={`${desktopItem} ${itemSpacing} ${isActive || hasActiveChild ? activeItem : ""} data-popup-open:text-(--brand-red)!`}
                        data-current={(isActive || hasActiveChild) || undefined}
                      >
                        {item.label}
                      </NavigationMenuTrigger>
                    )}
                    <NavigationMenuContent
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") clearCloseTimer();
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === "mouse") scheduleClose();
                      }}
                    >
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
                      <div className="flex items-center">
                        {item.href ? (
                          <>
                            <a
                              href={item.href}
                              aria-current={item.href === currentPath ? "page" : undefined}
                              onClick={() => setOpen(false)}
                              className={`${navFont} flex flex-1 min-h-[50px] items-center text-[.98rem] text-(--ink) hover:text-(--brand-red)!`}
                            >
                              {item.label}
                            </a>
                            <AccordionTrigger
                              aria-label={`Toggle ${item.label} submenu`}
                              className="min-h-[50px] min-w-11 flex-none items-center justify-center px-2 text-(--ink) [&>svg]:ml-0"
                            />
                          </>
                        ) : (
                          <div className="flex flex-1 items-center [&>*]:flex-1">
                            <AccordionTrigger className={`${navFont} min-h-[50px] text-[.98rem] text-(--ink)`}>{item.label}</AccordionTrigger>
                          </div>
                        )}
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
                className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-(--brand-red) font-bold text-white! hover:bg-(--brand-red-deep) transition-colors"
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
