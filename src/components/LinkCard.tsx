"use client";

type Props = {
  id: string;
  title: string;
  url: string;
  count: number;
  onClicked?: () => void;
};

// 페이지를 떠나는 중에도 전송되도록 sendBeacon을 우선 사용합니다.
function recordClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  try {
    if (navigator.sendBeacon?.("/api/clicks", new Blob([body], { type: "application/json" }))) {
      return;
    }
  } catch {}
  fetch("/api/clicks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export default function LinkCard({ id, title, url, count, onClicked }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        recordClick(id);
        onClicked?.();
      }}
      className="relative block w-full rounded-[1.25rem] border border-white/60 bg-white/40 px-6 py-[1.125rem] text-center text-[0.9375rem] font-semibold text-cafe-espresso shadow-[0_8px_24px_-12px_rgba(74,48,32,0.35)] backdrop-blur-md transition duration-300 ease-out hover:-translate-y-px hover:bg-white/55 hover:shadow-[0_12px_28px_-12px_rgba(74,48,32,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cafe-caramel/60 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:text-cafe-cream dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      {/* 제목은 가운데에 두고, 클릭 수는 오른쪽에 작게 표시합니다. */}
      <span className="block truncate px-10">{title}</span>
      <span
        aria-label={`클릭 ${count}회`}
        className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-medium tabular-nums text-cafe-roast/70 dark:text-cafe-mocha"
      >
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
