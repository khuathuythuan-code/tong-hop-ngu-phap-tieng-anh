# Soạn nội dung

Đọc file này trước khi viết hoặc sửa `noi-dung.json`.

## Định dạng nội dung

| Trường | Ý nghĩa |
|---|---|
| `tieu_de`, `h1`, `mo_ta` | tên tab, tiêu đề lớn ở trang chủ (ngắn, dưới 25 ký tự), mô tả |
| `khoa` | khóa lưu tiến độ. Phải khác mọi trang khác của người dùng, vì các trang GitHub Pages dùng chung bộ nhớ. Sửa trang cũ thì giữ nguyên khóa; soạn lại bộ câu hoặc chia lại phần thì đổi khóa (`_v2`, `_v3`) và báo là tiến độ cũ về 0 |
| `don_vi` | "từ" cho từ vựng, "câu" cho câu hỏi |
| `goi_unit` | mặc định "Unit"; có thể là "Bài", "Chương" |
| `tieng` | giọng đọc, mặc định "en-US"; để "" nếu môn không cần đọc (nút loa ở câu hỏi sẽ ẩn) |
| `dang` | thêm dạng câu mới: `{"ma": "Dòng chỉ dẫn hiện trên câu hỏi"}` |
| `cum_giong` | nhóm từ vựng gần nghĩa, không cho xuất hiện cùng nhau trong 4 đáp án |
| `units[]` | `n` (số), `ten`, `phu` (dòng phụ), `tranh`, `mau`, `lt` (lí thuyết chung của cả unit, không bắt buộc), `phan[]`. Chỉ có 1 unit thì trang vào thẳng danh sách phần, không qua trang chủ |
| `theo_doi` | `true` thì hỏi tên và gửi bài làm cho giáo viên, xem mục "Theo dõi học sinh" |
| `phan[]` | `ten` (dưới 20 ký tự để không xuống dòng), `lt` (lí thuyết riêng của phần), `cau[]` **20 đến 30 câu** (bài tổng hợp 1 phần: 30 đến 40). `thu_tu: true` thì giữ nguyên thứ tự câu, dùng khi xếp từ dễ đến khó. Từ 2 phần trở lên, "Cả unit" được thêm tự động ở cuối |
| `ve` | `{"href","ten"}`: nút về trang chủ của bộ nhiều trang, ví dụ `./index.html`. Không có thì bỏ |

Các dạng câu:

- **Từ vựng:** `{"en","vi"}`. Không cần đáp án sai, trang tự lấy nghĩa của từ khác cùng unit.
- Mọi dạng câu hỏi phải có `nghia`: nghĩa tiếng Việt của **cả câu**. Trang hiện nghĩa này lúc báo đáp án (đúng lẫn sai). Script báo lỗi nếu thiếu, trừ khi `tieng` là "".
- **`nb` nhận biết:** `q` có đúng một chỗ trống `______` (hai chỗ trống thì dùng `hoi`, đáp án viết "at / on"), kèm `dung`, `sai` (3), `giai`.
- **`vi` dịch sang tiếng Việt:** `q` là câu tiếng Anh, `dung`, `sai` là câu tiếng Việt.
- **`sx` sắp xếp:** `q` là các từ cách nhau bằng ` / `, mọi đáp án dùng đủ đúng các từ đó.
- **`hoi` câu hỏi thường:** `q`, `dung`, `sai`, `giai`. Thêm `en` là câu đầy đủ để hiện và đọc lúc báo đáp án nếu cần.

Dạng riêng bộ 25 chuyên đề đã dùng, chép vào `dang` khi cần (mã: dòng chỉ dẫn, dùng cho):

| Mã | Dòng chỉ dẫn | Dùng cho |
|---|---|---|
| `vl` | Chọn câu viết lại cùng nghĩa | viết lại câu, gián tiếp, điều kiện |
| `gy` | Dựng câu từ gợi ý | đề vào 10 |
| `tl` | Từ này là từ loại gì, từ gốc là gì? | cấu tạo từ |
| `ta` / `am` | Tìm từ có trọng âm khác / cách đọc khác | trọng âm, phát âm |
| `bb` | Biển báo này có nghĩa là gì? | biển báo |
| `xd` / `dc` | Sắp xếp thành đoạn văn / Chọn câu điền vào chỗ trống | đoạn văn |
| `td` / `ghep` | Hiểu tác dụng của từ / Ghép 2 câu thành 1 câu | mệnh đề quan hệ |
| `ct` | Đổi thành câu cảm thán đúng | what, how |

### Chọn dạng theo bài (người dùng đã chốt)

Được đổi số unit, số phần, dạng câu cho hợp với kiến thức. Kiến thức gọn thì gộp một bài tổng hợp, không chia nhỏ 5 đến 10 câu.

| Loại bài | Dạng |
|---|---|
| Mạo từ và các bài gọn tương tự | 1 phần tổng hợp, 30 đến 40 câu |
| Cấu tạo từ, đuôi từ loại | Phần 1: 30 câu hỏi từ này là từ loại gì, từ gốc là gì. Phần 2: 20 câu điền từ loại phù hợp vào câu |
| Cụm danh từ | 30 câu sắp xếp cụm danh từ, từ dễ đến khó (`thu_tu: true`) |
| Giới từ | 3 phần, mỗi phần 20 câu: thời gian, nơi chốn, trộn cả hai |
| Các thì, câu so sánh, bài nhiều mảng | Mỗi mảng một phần 20 đến 30 câu, thêm phần trộn nếu cần (Claude chọn, người dùng chưa chốt) |

Cách chia phần thật của bộ 25 chuyên đề (chuẩn để noi theo, mở `examples/ngu-phap-25/<trang>/noi-dung.json` để xem câu):

| Chuyên đề | Các phần (số câu) |
|---|---|
| Cấu tạo từ | Loại từ, từ gốc 30; Điền từ vào câu 20; Dạng đề vào 10 20 |
| Cụm danh từ | Sắp xếp cụm từ 30, từ dễ đến khó |
| Mạo từ; Động từ khuyết thiếu; Câu đơn, phức, ghép | Tổng hợp 35; 30; 30 |
| Lượng từ | Nhiều, ít, some, any 20; every, other, both 30 |
| Giới từ | Thời gian 20; Nơi chốn 20; Trộn cả hai 20 |
| Phát âm -s, -es, -ed; Phát âm; Trọng âm | 2 phần, mỗi phần 20 |
| Động từ bất quy tắc | V2 giống V3 20; V2 khác V3 20 |
| Các thì | Hiện tại 30; Quá khứ 30; Tương lai 30; Trộn 30; Dạng đề vào 10 20 |
| Kết hợp thì | Tương lai, quá khứ 20; while, until, HTHT 20 |
| Câu so sánh | 4 mảng, mỗi mảng 20; Dạng đề vào 10 20 |
| Câu điều kiện, câu ước | Loại 0, 1, unless 20; Loại 2, 3, câu ước 30; Dạng đề vào 10 20 |
| Câu gián tiếp | Câu kể, mệnh lệnh 20; Câu hỏi 20; Đổi ngược câu kể 20; Đổi ngược câu hỏi 20 |
| Liên từ | Nối câu, vì, mặc dù 30; Quá, đủ, mục đích 20; Dạng đề vào 10 20 |
| Các công thức khác | 20, 20, 20, 20, 30 |
| Mệnh đề quan hệ | Hiểu và điền từ 20; Ghép câu, sửa lỗi 20; Dạng đề vào 10 20 |
| to V, V-ing; Cụm động từ; Giao tiếp; Viết lại câu; Đoạn văn | 2 phần, mỗi phần 20 |
| Biển báo | Hiểu biển báo 20 |

Bài chưa có trong bảng: tự chọn dạng giúp học sinh luyện đúng kỹ năng của bài đó, và nói cho người dùng biết đã chọn gì.

### Phương pháp soạn câu ngữ pháp (cho bài học theo unit)

Người dùng đã bác bộ câu điền chỗ trống kiểu "What ___ your parents do?" và câu sắp xếp, vì học sinh chọn theo mẫu mà không cần hiểu.
Bài ngữ pháp theo unit thì soạn **từng bước, hiểu rồi dùng**, không dùng `nb` và `sx` trừ khi họ nhờ hoặc bảng trên nói dùng.
Ba nhóm câu dưới đây chia theo tỉ lệ; mỗi phần vẫn đủ 20 câu trở lên (ít câu thì gộp cả ba nhóm vào một phần):

1. **Hiểu nghĩa** (khoảng 1/3): `vi`, và các câu lấy từ `khi` (việc xảy ra khi nào), `dau` (từ chỉ thời gian, tần suất), `hieu` (câu dùng để làm gì; đáp án tiếng Việt).
2. **Chọn đúng, sửa lỗi** (khoảng 1/3): một nửa `dung` (`q` là nghĩa tiếng Việt, chọn câu tiếng Anh viết đúng; đáp án sai là lỗi học sinh hay mắc); một nửa `loi` (`q` là câu có đúng một từ sai, đáp án là các từ trong câu, mỗi từ chỉ có một lần; trang tự in đậm 4 từ đó trong câu; `en` là câu đã sửa).
3. **Hội thoại** (khoảng 1/3): `dap` (chọn câu đáp lại, `en` là cả lượt hỏi đáp); `noi` (`q` là tình huống bằng tiếng Việt, chọn câu nên nói).

`giai` là một câu ngắn nói **vì sao**, viết cho học sinh lớp 5 hiểu, nhắc đúng từ cần chú ý.
Với `loi`: thử đổi từng từ còn lại xem câu có thành đúng không. "What will you doing?" đổi *will* thành *are* cũng đúng, nên không đưa *will* vào đáp án. "She play" cũng vậy, không đưa *She* vào.

### Xuống dòng trong đề (`q`)

Đề không để chạy liền một khối. Dùng `\n` trong `q`, mỗi ý một dòng (mẫu tự căn trái, câu gốc chữ thường, câu cần làm chữ đậm):

- **Viết lại, gián tiếp, biến đổi:** câu gốc, rồi `\n→ câu có chỗ trống`.
- **Hội thoại:** mỗi lượt lời một dòng, bắt đầu bằng `– `.
- **Câu hỏi tiếng Việt về một câu tiếng Anh:** câu hỏi dòng trên, câu tiếng Anh dòng dưới. Viết "Câu sau là loại câu gì?" thay cho "Câu “...” là loại câu gì?".
- **Hai câu tiếng Anh** (nối câu, dấu hiệu rồi câu cần điền): mỗi câu một dòng. Một câu có dấu chấm ở giữa như "9 a.m." thì không tách.
- **Đoạn văn** có chỗ trống là cả một câu: chỗ trống một dòng riêng.
- Câu ngắn chỉ có một ý thì giữ một dòng.

### Lí thuyết (`lt`)

Viết **danh sách dòng**, mỗi ý một dòng. Cách trình bày theo tài liệu Word/Docs của người dùng (đã chốt). Ký hiệu ở đầu dòng quyết định cách hiện:

| Ký hiệu | Dùng cho | Hiện ra |
|---|---|---|
| `# ` | tên mục, kèm ý chính: `# 1. Hiện tại đơn (HTĐ): lặp lại` | chữ đậm, tô vàng |
| `~ ` | mục nhỏ: `~ Dấu hiệu`, `~ To be` | chữ đậm |
| `* ` | gạch đầu dòng, viết `từ: nghĩa` | `- always: luôn luôn` |
| `= ` | công thức | khung màu |
| `= KĐ: ` `= PĐ: ` `= NV: ` | khẳng định, phủ định, nghi vấn | nhãn thẳng cột |
| `= = ` | công thức tương đương với dòng trên | bắt đầu bằng dấu `=` |
| `> ` | ý nghĩa, khi nào dùng công thức ngay trên | `⇒ không có thật ở hiện tại` |
| `- ` | ví dụ, có thể thêm ` | nghĩa` | `→` chữ nghiêng, nghĩa ở dòng dưới |
| `! ` | lưu ý | khung vàng nhạt |
| `| ` | bảng, ô cách nhau ` | `, hàng đầu là tiêu đề, không để ô trống | bảng |

```json
"lt": ["# 1. Hiện tại đơn (HTĐ): lặp lại", "~ Dấu hiệu", "* **always**: luôn luôn", "* **every** + thời gian: mỗi",
 "= KĐ: He/she/it + **Vs/es**", "= PĐ: S + **don’t/doesn’t** + Vo", "= NV: **Do/Does** + S + Vo?",
 "- She plays tennis. | Cô ấy chơi quần vợt.", "! **know, like** không chia tiếp diễn."]
```

- **Kí hiệu quen dùng:** S, V, Vo, Vs/es, V-ing, V2/ed, V3/ed, N, Adj, Adv, O, sb, sth; HTĐ, HTTD, HTHT, QKĐ, QKTD, QKHT, TLĐ, TLG, TLTD, TLHT. Các từ thay được cho nhau trong **một** công thức viết liền bằng "/": `am/is/are`, `would/could/might`.
- **In đậm** (`**chữ**`) phần học sinh phải nhớ: trợ động từ, từ dấu hiệu, đuôi từ, giới từ, chữ quyết định đáp án. Không in đậm cả dòng, vì như vậy không còn gì nổi bật.
- **Xuống dòng:** mỗi công thức, mỗi từ dấu hiệu, mỗi đuôi từ một dòng. Câu có hai vế dài (câu điều kiện) thì mỗi vế một dòng. Hai công thức khác nhau không viết chung một dòng.
- Ví dụ biến đổi viết `- câu gốc → câu mới | nghĩa`: dài hơn 24 ký tự thì script tự tách câu gốc một dòng, `→ câu mới` dòng dưới. Ví dụ của lưu ý viết `! lưu ý. | ví dụ` để ví dụ xuống dòng riêng.
- Hai thứ dễ nhầm hoặc cần đối chiếu (V1, V2, V3; trực tiếp, gián tiếp; từ cũ, từ thay) thì dùng bảng.
- Chỉ ghi công thức, dấu hiệu, lưu ý thật cần và một hai ví dụ. Không giảng dài.
- Trang câu hỏi **không liệt kê câu hỏi và đáp án** trong khung lí thuyết. Chỉ trang từ vựng mới có danh sách từ. Mẫu đã làm sẵn việc này, đừng thêm lại.
- Mỗi phần câu hỏi phải có lí thuyết (ở phần hoặc ở unit), vì nút "Quên rồi?" mở khung này.

**Tranh có sẵn:** nui, bien, the-gioi, vu-tru, may-tinh, nghe-nghiep, gia-dinh, tet, trung-thu, the-thao, y-te, bon-mua, truyen, giao-thong, cay-cau, xep-hinh, trong, mi-cro, nga-ba, chia-khoa, tro-chuyen, bien-bao, but-vo, gia-sach.
Chủ đề không khớp thì vẽ tranh mới trong file `tranh.js` đặt cạnh `noi-dung.json` (cùng cấu trúc `assets/tranh.js`: dòng `// ten` rồi `sc(\`...\`)`). Tranh phẳng, ít chi tiết, phần chính ở nửa trên.
**Màu:** xanh-duong, do, tim, xanh-la, ngoc, cam, hong, cham. Bỏ trống thì tự xoay vòng.

## Soát câu hỏi

Học sinh bị chấm sai oan là lỗi nặng nhất. Với mỗi câu, thử đặt cả 3 đáp án sai vào và hỏi: có đúng ngữ pháp và hợp nghĩa không?

- Thiếu dấu hiệu thời gian: "What ___ your parents do in Nha Trang?" nhận cả *do* và *did*. Thêm "last summer" hoặc đổi đáp án sai.
- Câu sắp xếp có hai trật tự đều đúng: "I play sports regularly" và "I regularly play sports"; trạng ngữ đưa lên đầu câu. Thay bằng trật tự sai rõ ràng.
- Câu dịch: đáp án sai phải khác nghĩa thật (thì, chủ ngữ, sự vật), không chỉ khác cách diễn đạt.
- Từ vựng gần nghĩa: đưa vào `cum_giong`.

Khi phải sửa câu gốc của người dùng, báo số câu đã sửa và lý do kèm ví dụ.
