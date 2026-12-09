export interface PhongRow {
  nhan: string;
  thuong: number;
  cuoiTuan: number;
}

export interface Phong {
  slug: string;
  ten: string;
  phu: string;
  img: string;
  alt: string;
  tienIch: string[];
  rows: PhongRow[];
  luuTru: string;
  video: string[];
}

export function formatGia(so: number): string {
  return so.toLocaleString('vi-VN') + 'đ';
}
