import { nav } from "@/lib/site";
import { HeaderShell } from "./header-shell";
import { Mark } from "./mark";

export function Header() {
  return <HeaderShell logo={<Mark size={22} light />} links={nav} />;
}
