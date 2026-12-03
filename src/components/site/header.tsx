import { chatChannel, nav } from "@/lib/site";
import { HeaderShell } from "./header-shell";
import { Mark } from "./mark";

export function Header() {
  const chat = chatChannel();
  return (
    <HeaderShell
      logo={<Mark size={22} light />}
      chat={chat ? { href: chat.href, label: `Chat with Melissa on ${chat.name}` } : null}
      links={nav}
    />
  );
}
