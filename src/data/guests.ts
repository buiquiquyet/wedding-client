export type Guest = {
  slug: string;
  name: string;
};

// Mỗi khách mời có một URL riêng: /kvxa/:slug
// Thêm khách mới bằng cách thêm một object vào danh sách này.
export const guests: Guest[] = [
  { slug: "ban-quyet-va-nguoi-thuong", name: "Bạn Quyết và người thương" },
  { slug: "gia-dinh-anh-minh", name: "Gia đình anh Minh" },
  { slug: "chi-lan", name: "Chị Lan" },
];

export function getGuestName(slug?: string) {
  if (!slug) return "Quý khách";
  const guest = guests.find((item) => item.slug === slug);
  if (guest) return guest.name;

  // Fallback cho slug chưa có trong danh sách, ví dụ /kvxa/ban-cua-co-dau
  return decodeURIComponent(slug)
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase("vi-VN") + word.slice(1))
    .join(" ");
}

export function createGuestLink(slug: string) {
  return `${window.location.origin}/vantuyenthudiuwedding/${slug}`;
}
