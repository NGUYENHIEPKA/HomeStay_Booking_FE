import type { Phong, PhongRow } from "@/data/phong";

type BERoomType = {
  id: string;
  slug: string;
  ten: string;
  phu: string;
  img: string;
  alt: string;
  tien_ich: string[];
  rows: PhongRow[];
  luu_tru: string;
  video: string[];
};

export type BEUnitStatus = {
  id: string;
  name: string;
  base_price: number;
  available?: boolean;
  room_type_id?: string | null;
  room_type_slug?: string | null;
};

export function getBeConfig() {
  const baseUrl = (process.env.BE_API_URL || "http://localhost:5000").replace(/\/+$/, "");
  const apiKey = process.env.BE_API_KEY || "";
  return { baseUrl, apiKey };
}

export async function fetchBE(path: string, init?: RequestInit & { revalidate?: number }) {
  const { baseUrl, apiKey } = getBeConfig();
  if (!apiKey) {
    throw new Error("Missing BE_API_KEY");
  }

  const headers = new Headers(init?.headers);
  headers.set("x-api-key", apiKey);
  if (init?.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }

  const { revalidate, ...rest } = init ?? {};
  return fetch(`${baseUrl}${path}`, {
    ...rest,
    headers,
    ...(revalidate !== undefined ? { next: { revalidate } } : { cache: "no-store" }),
  });
}

export async function getRoomTypesFromBE(): Promise<Phong[]> {
  try {
    const res = await fetchBE("/api/public/availability");
    if (!res.ok) return [];
    const data = await res.json();
    const list: BERoomType[] = Array.isArray(data?.roomTypes) ? data.roomTypes : [];
    if (list.length === 0) return [];

    return list.map((rt) => ({
      slug: rt.slug,
      ten: rt.ten,
      phu: rt.phu || "",
      img: rt.img || "/trang-chu-img/view-3-mat-kinh.webp",
      alt: rt.alt || rt.ten,
      tienIch: Array.isArray(rt.tien_ich) ? rt.tien_ich : [],
      rows: Array.isArray(rt.rows) ? rt.rows : [],
      luuTru: rt.luu_tru || "",
      video: Array.isArray(rt.video) ? rt.video : [],
    }));
  } catch {
    return [];
  }
}
