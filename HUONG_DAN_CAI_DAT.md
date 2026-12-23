# Cài đặt Remotion (làm một lần)

1. Mở Terminal: bấm Cmd + Space, gõ "Terminal", Enter.
2. Kiểm tra Node.js: `node -v`. Cần v18 trở lên. Nếu báo "command not found": `brew install node`, hoặc tải bản LTS ở https://nodejs.org rồi mở lại Terminal.
3. `cd ~/Desktop/KS26_video_remotion`
4. `npm install` (khoảng 1–3 phút).
5. Dựng thử: `npm run test-render`. Lần đầu Remotion tải thêm trình duyệt dựng hình (khoảng 100 MB). Thành công khi có tệp `out/test.mp4` dài 3 giây.
6. Xem trước trong trình duyệt (tùy chọn): `npm run studio`.

Nếu có lỗi, chụp màn hình Terminal gửi lại.
