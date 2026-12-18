# Mầm bay qua Unit · Sửa đáp án trùng và màn thấp

## Cách chạy

1. Giải nén mam-game.zip và giữ nguyên thư mục **game/**.
2. Đưa thư mục **game/** vào kho GitHub Pages chứa ảnh. Đường dẫn mở sẽ có dạng `https://nvlocutc2-jpg.github.io/smith-loc-learning-anh/game/index.html`. Bản này dùng HTTP(S) để tải JSON theo Unit.
3. Chọn lớp và mở Unit 1. Để kiểm tra trạm khác ngay, mở **Giáo viên → Mở tất cả để thử**. Chọn **Khóa cấp khi kiểm tra** nếu cần tắt thích nghi trong Unit test hoặc tổng kết. Đây là công tắc của bản độc lập, không đòi hỏi đăng nhập.
4. Khi tích hợp Apps Script, thay hai hàm async `loadProgress()` và `saveProgress(data)` ở `engine.js`. Bản hiện tại dùng khóa `mam_progress_v1` trên thiết bị.

## Dung lượng chưa nén

- HTML + CSS + JS tải lần đầu: **68.260 byte**.
- File dữ liệu Unit lớn nhất: **6.145 byte**.
- scene.js gồm cảnh, kho hình và logic vẽ: **16.671 byte**.
- Tổng thư mục game/, kể cả báo cáo: **190.927 byte**.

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
| engine.js | 6.943 |
| game.css | 13.460 |
| game.js | 21.399 |
| index.html | 4.358 |
| scene.js | 16.671 |
| units.js | 5.429 |
| BAO_CAO.md | 16.538 |

## Hai chỗ đã sửa

- So sánh tiếng Anh và nghĩa tiếng Việt sau chuẩn hóa Unicode NFC, đổi chữ thường, bỏ khoảng trắng và dấu câu. Giữ dấu thanh tiếng Việt. Mỗi nhóm đáp án chỉ có một mục cho mỗi từ tiếng Anh hoặc nghĩa tiếng Việt đã chuẩn hóa. Hình trùng cũng bị loại ở dạng Nghe chọn hình.
- Gõ từ và nghe rồi gõ chấp nhận từ tiếng Anh cùng nghĩa hoặc cùng URL ảnh từ cả 24 Unit. Ví dụ, câu gõ đáp án lifestyle chấp nhận “way of life” và ngược lại. Dạng xếp chữ vẫn kiểm tra từ được đưa vào bộ chữ cái.
- Khi đang chơi trên màn thấp, ẩn tiêu đề và thương hiệu, Canvas cao 145 px, tranh câu hỏi cao khoảng 105 px, câu nghe có 4 hình một hàng và lưới xếp chữ tối đa 9 cột. HUD và phản hồi nằm ngoài Canvas. Khi tập trung vào ô gõ trên điện thoại, khung cảnh nhường chỗ cho ô nhập và nút gửi.

## Vị trí đáy nút đáp án

Số dưới đây là giá trị lớn nhất đo được, tính từ mép trên viewport, làm tròn lên theo pixel CSS. Đo bằng Chromium 131 mô phỏng điện thoại, dùng font hệ thống và ảnh kiểm tra 256×256 để phép đo lặp lại được. Chọn các mục dài từ kho 573 từ để thử từng dạng. Cột gõ từ đo tới đáy nút gửi. Cột xếp chữ bao gồm nút điều khiển.

| Viewport | Nhìn hình | Chọn nghĩa | Nghe chọn hình | Điền câu | Gõ từ | Xếp chữ | Nghe rồi gõ |
|---|---:|---:|---:|---:|---:|---:|---:|
| 320×568 | 491 | 435 | 395 | 431 | 432 | 533 | 373 |
| 360×640 | 491 | 435 | 405 | 423 | 432 | 533 | 373 |
| 375×667 | 491 | 428 | 409 | 423 | 432 | 533 | 373 |
| 412×732 | 491 | 428 | 418 | 425 | 432 | 533 | 373 |

Khi thu viewport còn 270 px để mô phỏng bàn phím, đáy ô nhập và nút gửi của câu nhìn hình gõ từ ở 193 px trên cả bốn bề rộng. Đây là mô phỏng viewport, chưa thử bàn phím ảo Android/iOS thật.

## Toàn bộ cặp trùng trong 24 file dữ liệu

### Trùng từ tiếng Anh · 35 nhóm, 43 cặp

| Giá trị trùng | Mục A | Mục B |
|---|---|---|
| amazing | `G6U5W01` · amazing — tuyệt vời | `G9U5W09` · amazing — tuyệt vời, đáng kinh ngạc |
| art gallery | `G6U4W03` · art gallery — phòng trưng bày nghệ thuật | `U4W014` · art gallery — phòng trưng bày nghệ thuật |
| balanced diet | `G7U2W01` · balanced diet — chế độ ăn cân bằng | `G9U3W19` · balanced diet — chế độ ăn cân bằng |
| build dollhouses | `G7U1-05` · build dollhouses — làm nhà búp bê | `G8U1W03` · build dollhouses — làm nhà búp bê |
| classroom | `G6U1W01` · classroom — phòng học | `G7U6W02` · classroom — phòng học |
| communal house | `G8U4W07` · communal house — nhà sinh hoạt cộng đồng | `G9U4W20` · communal house — đình làng |
| compass | `G6U1W07` · compass — compa vẽ đường tròn | `G6U5W04` · compass — la bàn |
| convenient | `G6U4W17` · convenient — thuận tiện | `G8U6W20` · convenient — thuận tiện |
| convenient | `G6U4W17` · convenient — thuận tiện | `G9U2W15` · convenient — thuận tiện |
| convenient | `G8U6W20` · convenient — thuận tiện | `G9U2W15` · convenient — thuận tiện |
| creative | `G6U3W19` · creative — sáng tạo | `G7U1-14` · creative — sáng tạo |
| crowded | `G6U4W11` · crowded — đông đúc | `G9U2W12` · crowded — đông đúc |
| custom | `G8U5W00` · custom — phong tục | `G9U4W17` · custom — phong tục |
| do exercise | `G6U1W19` · do exercise — tập thể dục | `G7U2W02` · do exercise — tập thể dục |
| do judo | `G7U1-11` · do judo — tập võ judo | `G8U1W07` · do judo — tập judo |
| family reunion | `G6U6W07` · family reunion — bữa sum họp gia đình | `G8U5W06` · family reunion — dịp sum họp gia đình |
| get enough sleep | `G7U2W04` · get enough sleep — ngủ đủ giấc | `G9U3W18` · get enough sleep — ngủ đủ giấc |
| go cycling | `G7U2W03` · go cycling — đi xe đạp | `G8U1W11` · go cycling — đi xe đạp |
| handicraft | `G8U4W13` · handicraft — đồ thủ công | `G9U1W03` · handicraft — đồ thủ công |
| hang out | `G8U1W05` · hang out — đi chơi | `G9U2W18` · hang out — đi chơi, tụ tập |
| independent | `G8U6W21` · independent — tự lập hoặc độc lập | `G9U6W07` · independent — độc lập |
| kumquat tree | `G6U6W02` · kumquat tree — cây quất | `G8U5W12` · kumquat tree — cây quất |
| lifestyle | `G8U6W00` · lifestyle — lối sống | `G9U6W01` · lifestyle — lối sống |
| online learning | `G8U6W15` · online learning — học trực tuyến | `G9U6W23` · online learning — học trực tuyến |
| pass down | `G8U6W12` · pass down — truyền lại qua các thế hệ | `G9U1W15` · pass down — truyền lại |
| peaceful | `G6U4W12` · peaceful — thanh bình | `G8U2W20` · peaceful — yên bình |
| peach blossom | `G6U6W00` · peach blossom — hoa đào | `G8U5W13` · peach blossom — hoa đào |
| playground | `G6U1W14` · playground — sân chơi | `G7U6W07` · playground — sân chơi |
| playground | `G6U1W14` · playground — sân chơi | `G9U1W22` · playground — sân chơi |
| playground | `G7U6W07` · playground — sân chơi | `G9U1W22` · playground — sân chơi |
| preserve | `G8U6W11` · preserve — gìn giữ | `G9U1W14` · preserve — gìn giữ |
| preserve | `G8U6W11` · preserve — gìn giữ | `G9U4W13` · preserve — bảo tồn |
| preserve | `G9U1W14` · preserve — gìn giữ | `G9U4W13` · preserve — bảo tồn |
| pressure | `G8U3W05` · pressure — áp lực | `G9U3W12` · pressure — áp lực |
| school club | `G7U3W25` · school club — câu lạc bộ trường | `G7U6W15` · school club — câu lạc bộ trường |
| school club | `G7U3W25` · school club — câu lạc bộ trường | `G8U3W01` · school club — câu lạc bộ trường |
| school club | `G7U6W15` · school club — câu lạc bộ trường | `G8U3W01` · school club — câu lạc bộ trường |
| screen time | `G7U2W26` · screen time — thời gian dùng thiết bị có màn hình | `G9U3W23` · screen time — thời gian sử dụng màn hình |
| sticky rice | `G7U5W04` · sticky rice — xôi hoặc gạo nếp | `G8U4W18` · sticky rice — xôi hoặc gạo nếp |
| take a break | `G7U2W24` · take a break — nghỉ một lát | `G9U3W22` · take a break — nghỉ giải lao |
| teacher | `G6U1W17` · teacher — giáo viên | `G7U6W09` · teacher — giáo viên |
| volunteer | `G7U3W01` · volunteer — tình nguyện viên | `G9U1W25` · volunteer — tình nguyện viên |
| worship | `G8U5W08` · worship — thờ cúng | `G9U4W12` · worship — thờ cúng |

### Trùng nghĩa tiếng Việt · 28 nhóm, 36 cặp

| Giá trị trùng | Mục A | Mục B |
|---|---|---|
| áp lực | `G8U3W05` · pressure — áp lực | `G9U3W12` · pressure — áp lực |
| biểu diễn | `U4W022` · perform — biểu diễn | `G9U5W06` · give a performance — biểu diễn |
| câu lạc bộ trường | `G7U3W25` · school club — câu lạc bộ trường | `G7U6W15` · school club — câu lạc bộ trường |
| câu lạc bộ trường | `G7U3W25` · school club — câu lạc bộ trường | `G8U3W01` · school club — câu lạc bộ trường |
| câu lạc bộ trường | `G7U6W15` · school club — câu lạc bộ trường | `G8U3W01` · school club — câu lạc bộ trường |
| cây quất | `G6U6W02` · kumquat tree — cây quất | `G8U5W12` · kumquat tree — cây quất |
| chế độ ăn cân bằng | `G7U2W01` · balanced diet — chế độ ăn cân bằng | `G9U3W19` · balanced diet — chế độ ăn cân bằng |
| đi xe đạp | `G7U2W03` · go cycling — đi xe đạp | `G8U1W11` · go cycling — đi xe đạp |
| đồ thủ công | `G8U4W13` · handicraft — đồ thủ công | `G9U1W03` · handicraft — đồ thủ công |
| đông đúc | `G6U4W11` · crowded — đông đúc | `G9U2W12` · crowded — đông đúc |
| giáo viên | `G6U1W17` · teacher — giáo viên | `G7U6W09` · teacher — giáo viên |
| gìn giữ | `G8U6W11` · preserve — gìn giữ | `G9U1W14` · preserve — gìn giữ |
| hoa đào | `G6U6W00` · peach blossom — hoa đào | `G8U5W13` · peach blossom — hoa đào |
| học trực tuyến | `G8U6W15` · online learning — học trực tuyến | `G9U6W23` · online learning — học trực tuyến |
| kem chống nắng | `G6U5W17` · suncream — kem chống nắng | `G7U2W25` · sunscreen — kem chống nắng |
| làm nhà búp bê | `G7U1-05` · build dollhouses — làm nhà búp bê | `G8U1W03` · build dollhouses — làm nhà búp bê |
| lối sống | `G8U6W00` · lifestyle — lối sống | `G9U6W01` · lifestyle — lối sống |
| lối sống | `G8U6W00` · lifestyle — lối sống | `G9U6W22` · way of life — lối sống |
| lối sống | `G9U6W01` · lifestyle — lối sống | `G9U6W22` · way of life — lối sống |
| ngủ đủ giấc | `G7U2W04` · get enough sleep — ngủ đủ giấc | `G9U3W18` · get enough sleep — ngủ đủ giấc |
| nhộn nhịp | `G6U4W15` · busy — nhộn nhịp | `G9U2W13` · bustling — nhộn nhịp |
| phòng học | `G6U1W01` · classroom — phòng học | `G7U6W02` · classroom — phòng học |
| phòng trưng bày nghệ thuật | `G6U4W03` · art gallery — phòng trưng bày nghệ thuật | `U4W014` · art gallery — phòng trưng bày nghệ thuật |
| phong tục | `G8U5W00` · custom — phong tục | `G9U4W17` · custom — phong tục |
| sáng tạo | `G6U3W19` · creative — sáng tạo | `G7U1-14` · creative — sáng tạo |
| sân chơi | `G6U1W14` · playground — sân chơi | `G7U6W07` · playground — sân chơi |
| sân chơi | `G6U1W14` · playground — sân chơi | `G9U1W22` · playground — sân chơi |
| sân chơi | `G7U6W07` · playground — sân chơi | `G9U1W22` · playground — sân chơi |
| tập thể dục | `G6U1W19` · do exercise — tập thể dục | `G7U2W02` · do exercise — tập thể dục |
| tham gia | `G6U5W07` · join in — tham gia | `G7U3W22` · take part in — tham gia |
| thờ cúng | `G8U5W08` · worship — thờ cúng | `G9U4W12` · worship — thờ cúng |
| thuận tiện | `G6U4W17` · convenient — thuận tiện | `G8U6W20` · convenient — thuận tiện |
| thuận tiện | `G6U4W17` · convenient — thuận tiện | `G9U2W15` · convenient — thuận tiện |
| thuận tiện | `G8U6W20` · convenient — thuận tiện | `G9U2W15` · convenient — thuận tiện |
| tình nguyện viên | `G7U3W01` · volunteer — tình nguyện viên | `G9U1W25` · volunteer — tình nguyện viên |
| xôi hoặc gạo nếp | `G7U5W04` · sticky rice — xôi hoặc gạo nếp | `G8U4W18` · sticky rice — xôi hoặc gạo nếp |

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

## Kiểm tra bản sửa

- Soát 4.584 bộ đáp án từ 573 mục qua 4 dạng, dùng cả kho Unit và kho trộn toàn bộ. Xác nhận nhiễu không trùng tiếng Anh hoặc nghĩa tiếng Việt, kiểm tra thêm chữ hoa, khoảng trắng, dấu câu và các từ gõ được chấp nhận.
- Đo bảy dạng câu trên bốn viewport, kiểm tra HUD tách khỏi Canvas, mô phỏng viewport thu nhỏ khi gõ. Chưa đo trên thiết bị thật.
- Đối chiếu 24 JSON byte-for-byte với bản trước, rà cú pháp JavaScript và kiểm tra gói ZIP. Tiến độ vẫn dùng cùng khóa mam_progress_v1. Chưa tải bản sửa lên GitHub Pages.
