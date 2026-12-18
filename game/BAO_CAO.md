# Mầm bay qua Unit · Bản độc lập

## Cách chạy

1. Giải nén mam-game.zip và giữ nguyên thư mục **game/**.
2. Đưa thư mục **game/** vào kho GitHub Pages chứa ảnh. Đường dẫn mở sẽ có dạng `https://nvlocutc2-jpg.github.io/smith-loc-learning-anh/game/index.html`. Bản này dùng HTTP(S) để tải JSON theo Unit.
3. Chọn lớp và mở Unit 1. Để kiểm tra trạm khác ngay, mở **Giáo viên → Mở tất cả để thử**. Chọn **Khóa cấp khi kiểm tra** nếu cần tắt thích nghi trong Unit test hoặc tổng kết. Đây là công tắc của bản độc lập, không đòi hỏi đăng nhập.
4. Khi tích hợp Apps Script, thay hai hàm async `loadProgress()` và `saveProgress(data)` ở `engine.js`. Bản hiện tại dùng khóa `mam_progress_v1` trên thiết bị.

## Dung lượng chưa nén

- HTML + CSS + JS tải lần đầu: **64.412 byte**.
- File Unit lớn nhất: **6.145 byte**.
- Object tham số cảnh lớn nhất: **199 byte** khi mã hóa JSON gọn.
- Toàn bộ scene.js gồm cả thư viện hình, bộ nhớ đệm và logic vẽ: **16.614 byte**.
- Tổng trong game/ tính cả báo cáo: **176.372 byte**. Font và ảnh được tải riêng.

| Tệp | Byte |
|---|---:|
| data/g6u1.json | 4.433 |
| data/g6u2.json | 4.388 |
| data/g6u3.json | 4.131 |
| data/g6u4.json | 4.407 |
| data/g6u5.json | 4.150 |
| data/g6u6.json | 4.496 |
| data/g7u1.json | 2.661 |
| data/g7u2.json | 4.285 |
| data/g7u3.json | 4.463 |
| data/g7u4.json | 5.056 |
| data/g7u5.json | 4.151 |
| data/g7u6.json | 4.423 |
| data/g8u1.json | 3.495 |
| data/g8u2.json | 3.364 |
| data/g8u3.json | 3.527 |
| data/g8u4.json | 3.485 |
| data/g8u5.json | 3.426 |
| data/g8u6.json | 3.535 |
| data/g9u1.json | 6.145 |
| data/g9u2.json | 5.768 |
| data/g9u3.json | 5.969 |
| data/g9u4.json | 5.794 |
| data/g9u5.json | 4.642 |
| data/g9u6.json | 5.935 |
| engine.js | 6.132 |
| game.css | 11.531 |
| game.js | 20.348 |
| index.html | 4.358 |
| scene.js | 16.614 |
| units.js | 5.429 |
| BAO_CAO.md | 5.831 |

## 24 Unit

| Unit | Tên Unit | Cảnh | Số từ | Có câu ví dụ | Dùng được để điền |
|---|---|---|---:|---:|---:|
| 6-1 | My New School | Sân trường đón nắng | 24 | 24 | 24 |
| 6-2 | My Home | Xóm nhà mái cam | 24 | 24 | 24 |
| 6-3 | My Friends | Công viên tình bạn | 24 | 24 | 24 |
| 6-4 | My Neighbourhood | Khu phố bên kênh | 22 | 22 | 22 |
| 6-5 | Natural Wonders of Viet Nam | Vịnh kỳ quan | 22 | 22 | 21 |
| 6-6 | Our Tet Holiday | Đường mai đón Tết | 24 | 21 | 21 |
| 7-1 | Hobbies | Hội chơi cuối tuần | 15 | 15 | 8 |
| 7-2 | Healthy Living | Vườn sức khỏe | 27 | 0 | 0 |
| 7-3 | Community Service | Ngày xanh khu phố | 27 | 0 | 0 |
| 7-4 | Music and Arts | Sân khấu mái ngói | 27 | 27 | 26 |
| 7-5 | Food and Drink | Chợ ngon ven sông | 27 | 0 | 0 |
| 7-6 | A Visit to a School | Thư viện trên đồi | 27 | 0 | 0 |
| 8-1 | Leisure Time | Đồi thả diều | 22 | 0 | 0 |
| 8-2 | Life in the Countryside | Miền quê ruộng bậc thang | 22 | 0 | 0 |
| 8-3 | Teenagers | Phố gặp gỡ tuổi teen | 22 | 0 | 0 |
| 8-4 | Ethnic Groups of Viet Nam | Bản làng giữa núi | 22 | 0 | 0 |
| 8-5 | Our Customs and Traditions | Hội đèn truyền thống | 22 | 0 | 0 |
| 8-6 | Lifestyles | Nhịp sống bên hồ | 22 | 0 | 0 |
| 9-1 | Local community | Làng nghề | 26 | 26 | 26 |
| 9-2 | City life | Phố đêm | 26 | 26 | 26 |
| 9-3 | Healthy living for teens | Đường xanh năng động | 26 | 26 | 26 |
| 9-4 | Remembering the past | Dấu xưa dưới đèn | 26 | 26 | 26 |
| 9-5 | Our Experiences | Đại dương | 21 | 21 | 15 |
| 9-6 | Vietnamese lifestyles: then and now | Từ bếp xưa đến phố mới | 26 | 26 | 26 |

Cả 573 mã khớp danh sách và manifest đính kèm. Cột câu ví dụ và loại từ giữ theo mã web V6.8.7. Từ không có ví dụ hoặc ví dụ không chứa nguyên cụm từ dùng dạng câu khác. Với dữ liệu thiếu nhãn loại từ hoặc thiếu đủ từ cùng loại, bộ tạo câu bổ sung lựa chọn từ kho từ hiện tại. Cấp 4–5 ưu tiên thêm từ có dạng chữ gần nhau. Cấp 1 vẫn có thưởng gió xuôi trong 5 giây, thời gian trả lời không giới hạn.

Bài tổng kết tính 15 câu. Mốc 1–3 sao áp theo ≥70%, ≥90% và 100%, tương ứng 11, 14 và 15 câu đúng. Mỗi lượt Unit test cấp 3 trở lên có hai vị trí ôn Unit cũ khi lớp đã có Unit trước đó. Cấp khóa do giáo viên chọn được giữ cả lượt kiểm tra. Nút thử thách lại mở sau khi qua Unit, nâng một cấp tới trần cấp 5.

## Đã tự kiểm tra

- Mô phỏng hoàn chỉnh một Unit test ở mỗi cấp 1–5, ghi nhận các dạng câu của từng cấp, cộng điểm và mở trạm kế tiếp. Mô phỏng một lượt tổng kết đủ 15 câu.
- Mô phỏng Luyện tập kết thúc khi chạm đất, Unit test tiếp tục khi chạm đất, sai ba câu hạ cấp và trả lời đúng phục hồi cấp, khóa cấp khi bật tùy chọn giáo viên, hết 20 giây tính sai.
- Giả lập ảnh lỗi để xác nhận câu chuyển sang chọn chữ, thử localStorage hỏng, kiểm tra giới hạn DPR 2/1, tắt hạt khi nhẹ, dừng vòng vẽ khi ẩn tab và khi về bản đồ/kết quả.
- Kiểm tra cú pháp JS, giới hạn tệp và bố cục DOM. HUD và phản hồi nằm ngoài Canvas, với hàng nút tự xuống dòng trên màn hình hẹp. Chưa đo FPS trên điện thoại thật, chưa kiểm tra trực tiếp Chrome Android 70 hoặc Safari iOS 12.

Chưa tải bản này lên kho GitHub Pages và chưa kết nối Apps Script.
