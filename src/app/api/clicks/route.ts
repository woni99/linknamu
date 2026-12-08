import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const validIds = new Set(profile.links.map((link) => link.id));

const notConfigured = () =>
  NextResponse.json(
    { error: "MONGODB_URI가 설정되지 않아 클릭 수를 기록할 수 없습니다." },
    { status: 503 },
  );

/** 링크 클릭 1회 기록: body { linkId: string } */
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청 형식입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    if (!clicks) return notConfigured();

    await clicks.updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("클릭 수 기록 실패:", err);
    return NextResponse.json({ error: "클릭 수를 기록하지 못했습니다." }, { status: 500 });
  }
}

/** 링크별 클릭 수 조회: { [linkId]: count } */
export async function GET() {
  try {
    const clicks = await getClicksCollection();
    if (!clicks) return notConfigured();

    const docs = await clicks.find().toArray();
    const counts: Record<string, number> = Object.fromEntries(
      profile.links.map((link) => [link.id, 0]),
    );
    for (const doc of docs) {
      if (validIds.has(doc._id)) counts[doc._id] = doc.count;
    }
    return NextResponse.json(counts);
  } catch (err) {
    console.error("클릭 수 조회 실패:", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}
