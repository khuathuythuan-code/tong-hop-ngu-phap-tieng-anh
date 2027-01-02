# Giao diện và hành vi đã chốt

## Bộ nhiều trang

Mỗi chuyên đề là một trang riêng thì dựng trang chủ bằng script, **không giữ giao diện trang chủ khác kiểu** với các trang trong (người dùng đã chê bản cũ "lạc quẻ"):

`python "<skill>/scripts/dung-bo.py" "<thư mục nguồn>" "<thư mục đích>" [tên trang ...] [--ghi-de]`

Thư mục nguồn có `bo.json` và `<tên trang>/noi-dung.json`, y như `examples/ngu-phap-25`. Lệnh dựng các trang, chép file dùng chung rồi dựng trang chủ; ghi tên trang thì chỉ dựng những trang đó. Có trang lỗi thì không ghi gì. Cần riêng trang chủ thì gọi `trang-chu.py bo.json "<thư mục>"`.

`bo.json`: `{"tieu_de", "h1", "nguon", "theo_doi", "trang": [{"file", "so", "ten", "tim"}]}` (`tim` là từ khóa tìm thêm). Tranh, màu, khóa tiến độ và số câu đọc thẳng từ trang con.

- Ít chữ: tên bộ, số câu đã thuộc, ô "Tìm bài", các thẻ có tranh. Không thêm đoạn giới thiệu, nhãn, số phần, tên file nguồn.
- Mỗi thẻ một tranh khác nhau. Thiếu tranh thì vẽ thêm vào thư viện.
- Xem cả ở 360 px lẫn khung máy tính rộng trên 1000 px.

## Chế độ Kiểm tra (có sẵn ở mọi trang)

Mỗi phần và "Cả bài" có nút **Kiểm tra** cạnh nút làm bài: mọi câu trên một trang cuộn, làm câu nào trước cũng được, nộp mới chấm. Người dùng đã chốt:
- Nộp xong chỉ báo câu nào sai và học sinh đã chọn gì, **không hiện đáp án đúng**. Làm lại câu sai mà vẫn sai thì vẫn chưa hiện. Đúng hết mới hiện đáp án.
- Có nút **Lí thuyết** trong lúc kiểm tra. Nút **Nộp bài** không ghim ở đáy, cuộn hết câu cuối mới thấy.
- Hoàn thành thì có danh sách câu phải làm lại nhiều nhất, giảm dần, bấm vào xem câu và các lần đã chọn.

## Những điều người dùng đã chốt

- Chỉ hỏi chiều Anh sang Việt với từ vựng, không có chỗ chọn chiều.
- Giữ giao diện có tranh. Bản tối giản đã làm thử và người dùng cho quay lại.
- Chữ "Unit N" thật to. Nút hướng dẫn nằm cạnh nút loa ở cả trang chủ lẫn trang unit.
- "Cả unit" luôn ở cuối, cả trên đường đi lẫn hàng thẻ của danh sách.
- Câu hỏi phải giúp học sinh hiểu và dùng được, không điền máy móc theo mẫu (xem "Phương pháp soạn câu ngữ pháp").
- Lúc hiện đáp án phải hiện cả nghĩa tiếng Việt của câu, kể cả khi trả lời đúng.
- Hướng dẫn chỉ tự hiện một lần trên mỗi máy, dùng chung cho mọi trang làm từ mẫu. Muốn xem lại thì bấm nút dấu hỏi.
- Mỗi phần có nút làm lại câu sai riêng. Trang unit không có thêm nút ôn chung màu vàng.
- Hướng dẫn: bước danh sách tô sáng cả khung, không nhắc nghe loa. Trang từ vựng: khi quên thì giả vờ dò lên xuống rồi tìm thấy. Trang câu hỏi: mở lại lí thuyết để đọc.
- Làm lại một phần, cả bài hoặc kiểm tra lại là tính từ 0: số câu sai và đã thuộc của lần trước không hiện nữa. Bài cũ vẫn còn ở trang giáo viên.
- Trong lúc kiểm tra, mỗi lần thoát ra được tính là một lần rời bài; vào lại làm tiếp được, câu đã chọn còn nguyên.
- "Học lại từ đầu" xóa cả sao và bài đang dở trên máy học sinh. Làm lại một phần thì giữ số sao cao nhất.
- Người dùng không thích giao diện "lạc quẻ" và chữ thừa: trang mới phải cùng kiểu với các trang đã có, bỏ nhãn và câu giới thiệu không cần.
