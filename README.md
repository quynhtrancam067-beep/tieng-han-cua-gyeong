# tiếng Hàn của 경

Ứng dụng học tiếng Hàn cá nhân. Người học tự tải ảnh tài liệu; AI chỉ trích xuất và làm việc dựa trên nội dung đã tải lên, không tạo giáo trình/từ vựng có sẵn.

## Tính năng
- Tải ảnh JPG/PNG/WEBP (tối đa 4 MB) lên, dùng OpenAI Vision để trích xuất chữ và các từ/cụm từ tiếng Hàn xuất hiện trong tài liệu.
- Thư viện bài học, thẻ ghi nhớ, đánh dấu đã nhớ/chưa nhớ.
- Lịch ôn tập lặp lại ngắt quãng cơ bản.
- AI mini hỏi đáp và hội thoại theo ngữ cảnh tài liệu của người học.
- Đọc tiếng Hàn bằng SpeechSynthesis của trình duyệt; nhận diện giọng nói tiếng Hàn bằng Web Speech API (tùy trình duyệt).

## Yêu cầu
- Node.js 20.9+
- Tài khoản OpenAI API có thanh toán/credit phù hợp.
- Tài khoản Supabase.

## Chạy trên máy
1. Giải nén mã nguồn, mở terminal tại thư mục dự án.
2. Chạy `npm install`.
3. Sao chép `.env.example` thành `.env.local`.
4. Điền `OPENAI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` và (nếu dùng client Supabase ở phần mở rộng) `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Nếu muốn khóa website bằng mật khẩu, đặt `APP_PASSWORD` thành mật khẩu dài, khó đoán. Nếu để trống, website không có màn hình khóa.
6. Trong Supabase SQL Editor, chạy toàn bộ `supabase/schema.sql`.
7. Tạo Storage bucket tên `lesson-images` và đặt Public. Chỉ dùng bucket public cho tài liệu không nhạy cảm; nếu tài liệu riêng tư, cần chuyển sang bucket private và signed URLs trước khi triển khai công khai.
8. Chạy `npm run dev`, mở `http://localhost:3000`.

## Triển khai lên Vercel
1. Đưa thư mục này lên GitHub.
2. Import repository vào Vercel.
3. Thêm các biến môi trường như trong `.env.example` ở Project Settings → Environment Variables.
4. Deploy. Sau đó mở URL Vercel để sử dụng.

## Lưu ý quan trọng trước khi dùng công khai
- Đây là starter dành cho một người dùng, có tùy chọn khóa bằng `APP_PASSWORD`. Không có phân quyền đa người dùng; không dùng làm dịch vụ công cộng cho nhiều tài khoản nếu chưa bổ sung Supabase Auth, RLS và user_id cho bảng.
- `SUPABASE_SERVICE_ROLE_KEY` và `OPENAI_API_KEY` chỉ được đặt ở server, tuyệt đối không thêm tiền tố `NEXT_PUBLIC_`, không commit `.env.local` lên GitHub.
- Ảnh được lưu trong bucket public theo cấu hình hướng dẫn. Không tải lên giấy tờ cá nhân hoặc nội dung nhạy cảm.
- Web Speech API phụ thuộc trình duyệt và thiết bị. Chrome desktop/Android thường hỗ trợ tốt hơn; kết quả nhận diện giọng nói không phải hệ thống chấm điểm phát âm chuyên sâu.
- Phân tích PDF chưa được hỗ trợ trực tiếp trong bản này; hãy chụp/tách trang PDF thành ảnh rồi tải ảnh lên.
- OpenAI API tính phí riêng theo mức sử dụng. Không bao gồm trong tài khoản ChatGPT.

## Cấu trúc
- `app/` giao diện và API routes
- `lib/` cấu hình OpenAI, Supabase và kiểu dữ liệu
- `supabase/schema.sql` cấu trúc cơ sở dữ liệu
- `.env.example` danh sách biến môi trường cần thiết
