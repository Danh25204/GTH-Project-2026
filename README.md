# 🌿 Green Tech Hub (GTH)

> Technology for a Greener Future

## Mô tả
Green Tech Hub là nền tảng kết nối các giải pháp công nghệ bảo vệ môi trường.

## Cấu trúc Dự án
- `index.html` — Landing Page chính
- `css/style.css` — Custom styles
- `js/main.js` — Form validation & interactivity
- `.gitignore` — Git ignore rules

## Công nghệ Sử dụng
- HTML5 + CSS3
- Bootstrap 5 (CDN)
- Vanilla JavaScript (ES6+)

## Tính năng
- ✅ Hero Section với animation (floating leaves, gradient background)
- ✅ Solutions Section (3 giải pháp xanh với hover effects)
- ✅ Contact Form với validation đầy đủ
- ✅ Responsive Design (Mobile-first)
- ✅ Form hỗ trợ tiếng Việt (UTF-8)
- ✅ Smooth scroll & navbar scroll effect
- ✅ Intersection Observer card animations
- ✅ Social media icons (GitHub, LinkedIn, Twitter)

## Git Workflow

```bash
# Khởi tạo
git init
git checkout -b feature/landing-page

# Commit theo chuẩn Jira
git commit -m "GTH-1: initial project structure and hero section"
git commit -m "GTH-2: add solutions section with 3 green tech cards"
git commit -m "GTH-3: implement contact form with email validation"
git commit -m "GTH-1: add footer and social media icons"
```

## Jira Issues

| Key       | Type  | Title                                        | Status |
|-----------|-------|----------------------------------------------|--------|
| GTH-1     | Story | Xem các giải pháp công nghệ xanh             | Done   |
| GTH-2     | Story | Để lại thông tin liên hệ                     | Done   |
| GTH-3     | Story | Quản lý mã nguồn theo nhánh                  | Done   |
| GTH-BUG-1 | Bug   | Form không nhận ký tự tiếng Việt             | Fixed  |

## Bug Fix Notes

**GTH-BUG-1 — Form không nhận ký tự tiếng Việt**
- Root cause: HTML `pattern` attribute with ASCII-only regex blocked Vietnamese Unicode input.
- Fix: Removed `pattern` attribute from all text inputs. All validation is handled exclusively in JavaScript (`js/main.js`) using Unicode-compatible logic. No character restrictions applied.
- The `<meta charset="UTF-8">` declaration ensures full UTF-8 support at the document level.

## Hướng dẫn Chạy
Mở file `index.html` trực tiếp trong trình duyệt hoặc dùng Live Server (VS Code extension).

```bash
# Với Live Server (VS Code)
# Right-click index.html → "Open with Live Server"

# Hoặc dùng Python simple server
python -m http.server 8080
# Truy cập: http://localhost:8080
```

## Màu sắc & Design System

| Token             | Màu       | Hex       |
|-------------------|-----------|-----------|
| `--primary`       | Xanh lá   | `#1a5c38` |
| `--primary-dark`  | Xanh đậm  | `#0d3b26` |
| `--primary-light` | Xanh nhạt | `#2d8653` |
| `--accent`        | Accent    | `#4caf50` |
| `--accent-light`  | Nhạt hơn  | `#81c784` |
| `--text-light`    | Chữ sáng  | `#f1f8e9` |
