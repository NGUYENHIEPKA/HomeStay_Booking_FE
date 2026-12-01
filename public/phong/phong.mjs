// Dữ liệu 5 loại phòng cho trang chủ (thẻ) và trang /phong/<slug>.
// Nguồn chuẩn: ~/congty/kho/phong/LOAI-PHONG.md (anh Khiêm gửi 22:49–22:58 13/11/2026). Giá được kiểm với BANG trong tools/build-gia-z1.mjs.
// Ảnh: source/phong/<slug>/anh-N-<cỡ>.webp (tạo bằng tools/chuan-bi-anh-phong.py từ kho/phong/<slug>/, bỏ nha-go/anh-12.jpg).
// rows: [nhãn, giá đêm CN–T6, giá đêm T7/lễ] mỗi người/đêm, đã gồm combo.
export const COMBO = 'BBQ tối, ăn sáng và thức uống tự chọn có ở home vào buổi sáng';
export const PHONG = [
  { slug: 'view-3-mat-kinh', key: 'VIEW', ten: 'Phòng view 3 mặt kính', phu: 'Giường sát kính, mở rèm là ngắm mây · WC bên ngoài phòng',
    img: 'view-3-mat-kinh.webp', alt: 'Bé ngồi trên giường nhìn biển mây qua vách kính phòng view 3 mặt kính',
    tienIch: ['Ba mặt là kính, giường sát kính: sáng mở rèm là ngắm mây ngay tại giường', 'Nhà vệ sinh bên ngoài phòng'],
    rows: [['Mỗi người', 800000, 900000]], luuTru: '900.000đ/phòng',
    video: ['video-2', 'video-3', 'video-4'] },
  { slug: 'nha-go-tren-cay', key: 'TREEHOUSE', ten: 'Nhà gỗ trên cây', phu: 'Nhà gỗ dựng trên cây, riêng tư, mát · WC bên ngoài',
    img: 'nha-go-tren-cay.webp', alt: 'Nhà gỗ trên cây có cầu thang và ban công gỗ',
    tienIch: ['Căn nhà gỗ dựng trên cây, có ban công gỗ', 'Nhà vệ sinh bên ngoài'],
    rows: [['Mỗi người', 700000, 800000]], luuTru: '800.000đ/căn', video: [] },
  { slug: 'nha-go', key: 'WOOD', ten: 'Nhà gỗ', phu: 'Nhà gỗ chữ A, ban công 2 ghế nhìn ra đồi · WC bên ngoài',
    img: 'nha-go-chu-a.webp', alt: 'Nhà gỗ chữ A giữa vườn cây',
    tienIch: ['Nhà gỗ chữ A dưới đất, ban công có 2 ghế nhìn ra đồi', 'Nhà vệ sinh bên ngoài'],
    rows: [['Mỗi người', 700000, 800000]], luuTru: '800.000đ/căn', video: [] },
  { slug: 'phong-don', key: 'SINGLE', ten: 'Phòng đơn', phu: '2 ban công, WC riêng, máy lạnh, rất riêng tư',
    img: 'phong-don-z.webp', alt: 'Phòng đơn có giường lớn, vách kính và ban công',
    tienIch: ['2 ban công', 'Nhà vệ sinh riêng', 'Máy lạnh', 'Rất riêng tư'],
    rows: [['Mỗi người', 900000, 1000000]], luuTru: '1.000.000đ/căn', video: ['video-1', 'video-2'] },
  { slug: 'bungalow', key: 'BUNGALOW', ten: 'Bungalow nguyên căn', phu: '2 – 8 người · 2 phòng ngủ, 1 WC, 1 nhà tắm, máy lạnh · cứ 4 người tặng 1 lẩu gà hoặc lẩu Thái',
    img: 'bungalow.webp', alt: 'Khách ngồi trên nệm trong bungalow gỗ ngắm bình minh trên biển mây',
    tienIch: ['Sức chứa 2 – 8 người, thuê nguyên căn', '2 phòng ngủ, 1 nhà vệ sinh, 1 nhà tắm', '1 máy lạnh', 'Cứ 4 người home tặng 1 lẩu gà hoặc lẩu Thái'],
    rows: [['2 – 3 người', 900000, 1000000], ['4 – 5 người', 800000, 900000], ['6 người trở lên', 700000, 800000]], luuTru: '1.500.000đ/căn',
    video: ['video-1', 'video-2'] },
];
