import { nav, site } from "@/lib/site";
import { HeaderShell } from "./header-shell";
import { Mark } from "./mark";

export function Header() {
  return (
    <HeaderShell logo={<Mark size={22} light />} whatsapp={site.contact.whatsapp} links={nav} />
  );
}
