"use client";

type Props = {
  id: string;
  title: string;
  url: string;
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

export default function LinkCard({ id, title, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(id)}
      className="block w-full rounded-2xl border border-gray-200 bg-white px-6 py-4 text-center font-semibold shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-emerald-400"
    >
      {title}
    </a>
  );
}
