import { restaurant } from "@/data/restaurant";

const LineIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8-6C21.4 14.2 22 12.7 22 11c0-4.4-4.5-8-10-8Zm-3.6 10.4H6.5a.5.5 0 0 1-.5-.5V9a.5.5 0 0 1 1 0v3.4h1.4a.5.5 0 0 1 0 1Zm1.9-.5a.5.5 0 0 1-1 0V9a.5.5 0 0 1 1 0v3.9Zm4.6 0a.5.5 0 0 1-.9.3L12 10.5v2.4a.5.5 0 0 1-1 0V9a.5.5 0 0 1 .9-.3l2 2.7V9a.5.5 0 0 1 1 0v3.9Zm3.1-2.4a.5.5 0 0 1 0 1h-1.4v.9H18a.5.5 0 0 1 0 1h-1.9a.5.5 0 0 1-.5-.5V9c0-.3.2-.5.5-.5H18a.5.5 0 0 1 0 1h-1.4v.9H18Z" /></svg>
);
const MessengerIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="currentColor"><path d="M12 2C6.4 2 2 6.1 2 11.7c0 2.9 1.2 5.5 3.2 7.2v3.1l3-1.6c1.2.3 2.4.5 3.8.5 5.6 0 10-4.1 10-9.7S17.6 2 12 2Zm1 13-2.6-2.7-5 2.7 5.5-5.8 2.6 2.7 5-2.7L13 15Z" /></svg>
);

/**
 * "Chat on LINE / Messenger" buttons. Until the restaurant's accounts are linked
 * (restaurant.lineUrl / messengerUrl empty), they open the website chat instead.
 */
export function ChannelButtons({ className = "", size = "md", variant = "solid" }: { className?: string; size?: "sm" | "md"; variant?: "solid" | "text" }) {
  const pad = size === "sm" ? "px-3.5 py-2 text-sm" : "px-5 py-3 text-[15px]";
  const items = [
    { label: "LINE", href: restaurant.lineUrl, msg: "Hi! (from the LINE button) I'd like to chat.", cls: "bg-[#06C755] hover:bg-[#05b34c]", Icon: LineIcon },
    { label: "Messenger", href: restaurant.messengerUrl, msg: "Hi! (from the Messenger button) I'd like to chat.", cls: "bg-[#0866FF] hover:bg-[#0757d9]", Icon: MessengerIcon },
  ];
  if (variant === "text")
    return (
      <span className={`inline-flex flex-wrap items-center gap-x-4 gap-y-1 ${className}`}>
        {items.map(({ label, href, msg, Icon }) => {
          const cls = "inline-flex items-center gap-1.5 font-semibold text-white/90 underline-offset-4 transition hover:text-white hover:underline";
          return href
            ? <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={cls}><Icon />{label}</a>
            : <button key={label} type="button" data-open-chat={msg} className={cls}><Icon />{label}</button>;
        })}
      </span>
    );
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map(({ label, href, msg, cls, Icon }) =>
        href ? (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full font-semibold text-white transition ${pad} ${cls}`}><Icon />{label}</a>
        ) : (
          <button key={label} type="button" data-open-chat={msg} className={`inline-flex items-center gap-2 rounded-full font-semibold text-white transition ${pad} ${cls}`}><Icon />{label}</button>
        ),
      )}
    </div>
  );
}
