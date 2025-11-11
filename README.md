# UAE-only Verification Portal (Static)
Site tĩnh (GitHub Pages/Cloudflare Pages/Netlify). Bước triển khai nhanh:

## 1) Deploy site
- **GitHub Pages**: Tạo repo, upload các file, bật Pages (Branch: `main`, Folder: `/`).
- **Netlify**: Kéo-thả thư mục này vào app.netlify.com để deploy (free).
- **Cloudflare Pages**: Kết nối repo để build và deploy.

## 2) Bật chặn quốc gia (chỉ UAE)
**Cloudflare Free (khuyên dùng):**
- Thêm domain vào Cloudflare, trỏ DNS về hosting.
- Vào Security → WAF → Firewall Rules → Create.
- Expression: `not (ip.src.country in {"AE"})`
- Action: **Block** (chặn tất cả trừ UAE).

**Netlify Edge Function (thay thế Cloudflare):**
Tạo file `netlify/edge-functions/geo-allow-uae.ts`:
```ts
export const config = { path: "/*" };
export default async (req: Request, context: any) => {
  const cc = context.geo?.country?.code || "??";
  if (cc !== "AE") {
    return new Response("Access restricted to UAE only.", { status: 451 });
  }
  return context.next();
};
```
Kích hoạt trong `netlify.toml`:
```toml
[[edge_functions]]
path = "/*"
function = "geo-allow-uae"
```

## 3) Tuỳ chỉnh tên miền
- Tránh sử dụng tên chứa thương hiệu của bên thứ ba.
- Ưu tiên tên **trung tính** (vd: `verify-portal.ae`, `ordercheck.ae`, `auth-check.ae`).

> Đây chỉ là demo front-end. Để xác minh thật, cần backend kiểm tra ID.
