/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các câu hỏi trước khi chọn môi trường truyền dẫn ở Sao Biển", table: "Ghi chép của Minh sau bước này" };
var SIM_NODES = [
  { label: "1. Hai đầu", sub: "nối cái gì với cái gì" },
  { label: "2. Di chuyển", sub: "thiết bị có cố định không" },
  { label: "3. Đường đi", sub: "khoảng cách, nhiễu, vật cản" },
  { label: "4. Lựa chọn", sub: "đồng, quang hay vô tuyến" },
  { label: "5. Thử lại", sub: "mở trang đặt tour" }
];
var SIM_DATA = {
  pc: {
    name: "PC-03 tới SW-01 trong cùng phòng",
    frames: [
      { cur: -1, done: [], rows: [["Đoạn kết nối", "PC-03 tới SW-01"], ["Môi trường", "chưa chọn"]], msg: "Minh cần nối PC-03 vào mạng văn phòng. Bấm Tiếp theo để đi qua từng câu hỏi." },
      { cur: 0, done: [], rows: [["Đoạn kết nối", "PC-03 tới cổng 3 của SW-01"], ["Môi trường", "chưa chọn"]], msg: "Câu hỏi 1: hai đầu là máy tính để bàn PC-03 và switch SW-01, đặt cùng một phòng." },
      { cur: 1, done: [0], rows: [["Đoạn kết nối", "PC-03 tới cổng 3 của SW-01"], ["Thiết bị di chuyển", "không, máy để bàn đặt cố định"], ["Môi trường", "chưa chọn"]], msg: "Câu hỏi 2: PC-03 đặt cố định trên bàn nên cắm dây được, chưa cần tới vô tuyến." },
      { cur: 2, done: [0, 1], rows: [["Thiết bị di chuyển", "không"], ["Khoảng cách", "ngắn, cùng phòng"], ["Nhiễu điện từ", "ít, không đi gần động cơ"], ["Môi trường", "chưa chọn"]], msg: "Câu hỏi 3: cáp đồng chịu ảnh hưởng bởi khoảng cách và nhiễu điện từ. Ở đoạn này cả hai đều thuận lợi." },
      { cur: 3, done: [0, 1, 2], rows: [["Khoảng cách", "ngắn, cùng phòng"], ["Nhiễu điện từ", "ít"], ["Môi trường", "cáp đồng: cáp xoắn đôi Ethernet"], ["Dạng tín hiệu", "tín hiệu điện"]], msg: "Câu hỏi 4: chọn cáp xoắn đôi Ethernet, loại cáp đồng truyền tín hiệu điện." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Môi trường", "cáp đồng: cáp xoắn đôi Ethernet"], ["Dạng tín hiệu", "tín hiệu điện"], ["Thử trên PC-03", "tour.saobien.example hiện đủ 8 tour"]], msg: "Thử lại: PC-03 mở được trang đặt tour. Đoạn ngắn, ít nhiễu thì cáp đồng là đủ." }
    ]
  },
  room: {
    name: "SW-01 tới phòng họp, đi sát phòng máy thang máy",
    frames: [
      { cur: -1, done: [], rows: [["Đoạn kết nối", "SW-01 tới phòng họp cuối tầng"], ["Môi trường", "chưa chọn"]], msg: "Phòng họp mới cần một đường nối về SW-01. Đường đi dây chạy sát phòng máy thang máy." },
      { cur: 0, done: [], rows: [["Đoạn kết nối", "SW-01 tới phòng họp cuối tầng"], ["Môi trường", "chưa chọn"]], msg: "Câu hỏi 1: hai đầu là SW-01 và thiết bị mạng đặt trong phòng họp." },
      { cur: 1, done: [0], rows: [["Đoạn kết nối", "SW-01 tới phòng họp cuối tầng"], ["Thiết bị di chuyển", "không, cả hai đầu cố định"], ["Môi trường", "chưa chọn"]], msg: "Câu hỏi 2: cả hai đầu đều cố định nên dùng cáp. Còn phải chọn cáp đồng hay cáp quang." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["Thiết bị di chuyển", "không"], ["Khoảng cách", "đoạn dài nhất văn phòng, từ đầu tới cuối tầng"], ["Nhiễu điện từ", "nhiều, sát động cơ thang máy"], ["Môi trường", "chưa chọn"]], msg: "Câu hỏi 3: cả hai điều ảnh hưởng tới cáp đồng đều bất lợi. Tín hiệu điện đi sát động cơ có thể bị sai lệch." },
      { cur: 3, done: [0, 1, 2], rows: [["Nhiễu điện từ", "nhiều, sát động cơ thang máy"], ["Môi trường", "cáp quang"], ["Dạng tín hiệu", "xung ánh sáng qua sợi quang"], ["Nguồn sáng", "LED hoặc laser, tùy công nghệ"]], msg: "Câu hỏi 4: chọn cáp quang. Tín hiệu là xung ánh sáng, không phải tín hiệu điện trong dây đồng." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Môi trường", "cáp quang"], ["Dạng tín hiệu", "xung ánh sáng"], ["Thử trong phòng họp", "tour.saobien.example hiện đủ 8 tour"]], msg: "Thử lại: máy trong phòng họp mở được trang đặt tour, kể cả lúc thang máy đang chạy." }
    ]
  },
  laptop: {
    name: "Laptop của chị Lan trong phòng họp vách kính",
    frames: [
      { cur: -1, done: [], rows: [["Đoạn kết nối", "laptop của chị Lan tới mạng văn phòng"], ["Môi trường", "chưa chọn"]], msg: "Chị Lan mang laptop vào phòng họp để giới thiệu tour cho khách." },
      { cur: 0, done: [], rows: [["Đoạn kết nối", "laptop tới AP-01"], ["Môi trường", "chưa chọn"]], msg: "Câu hỏi 1: hai đầu là laptop và access point AP-01 đặt ở khu làm việc." },
      { cur: 1, done: [0], rows: [["Đoạn kết nối", "laptop tới AP-01"], ["Thiết bị di chuyển", "có, chị Lan mang đi nhiều chỗ"], ["Môi trường", "vô tuyến: Wi-Fi"], ["Dạng tín hiệu", "sóng điện từ"]], msg: "Câu hỏi 2: laptop di chuyển nên không cắm dây cố định được. Minh chọn vô tuyến, cụ thể là Wi-Fi." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["Chuẩn, công suất, anten, băng tần", "của AP-01, không đổi"], ["Vật cản", "vách kính và cửa phòng họp"], ["Môi trường triển khai", "cuối tầng, xa AP-01"], ["Thử trong phòng họp", "trang tải dở rồi dừng"]], msg: "Câu hỏi 3: phạm vi Wi-Fi không có con số cố định. Vật cản và môi trường đã đổi so với bàn làm việc, và lần thử cho thấy sóng không đủ." },
      { cur: 3, done: [0, 1, 2], rows: [["Môi trường", "vẫn là vô tuyến: Wi-Fi"], ["Thay đổi", "thêm một access point trong phòng họp"], ["Vật cản", "không còn vách kính ở giữa"]], msg: "Câu hỏi 4: vẫn dùng Wi-Fi, nhưng đặt thêm một access point ngay trong phòng họp, nối về SW-01 bằng cáp." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Môi trường", "vô tuyến: Wi-Fi"], ["Vật cản", "không có"], ["Thử trong phòng họp", "tour.saobien.example hiện đủ 8 tour"]], msg: "Thử lại tại đúng phòng họp: laptop mở được trang đặt tour. Với vô tuyến, luôn thử ở vị trí sẽ dùng." }
    ]
  }
};

/* ===== Bộ máy mô phỏng dùng chung (không sửa khi làm lesson khác) ===== */
var simFrames = [];
var simIndex = 0;
var simTimer = null;

function simEsc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

function simRender() {
  var fr = simFrames[simIndex];
  var done = fr.done || [], fail = fr.fail || [], ok = fr.ok || [];
  var h = "";
  for (var i = 0; i < SIM_NODES.length; i++) {
    var cls = "sim-cell";
    if (fail.indexOf(i) >= 0) cls += " fail";
    else if (ok.indexOf(i) >= 0) cls += " found";
    else if (i === fr.cur) cls += " current";
    else if (done.indexOf(i) >= 0) cls += " visited";
    h += '<div class="' + cls + '">' + simEsc(SIM_NODES[i].label) + '<span class="sim-node-label">' + simEsc(SIM_NODES[i].sub || "") + "</span></div>";
  }
  document.getElementById("sim-nodes").innerHTML = h;
  var r = "";
  for (var k = 0; k < fr.rows.length; k++) {
    r += '<tr><td class="px-3 py-2 font-semibold text-slate-700 w-2/5">' + simEsc(fr.rows[k][0]) + '</td><td class="px-3 py-2 text-slate-800">' + simEsc(fr.rows[k][1]) + "</td></tr>";
  }
  document.getElementById("sim-rows").innerHTML = r;
  document.getElementById("sim-console").textContent = fr.msg;
  document.getElementById("sim-badge").textContent = "Bước " + simIndex + "/" + (simFrames.length - 1);
}

function simStep(delta) {
  var next = simIndex + delta;
  if (next < 0 || next >= simFrames.length) { simStop(); return; }
  simIndex = next;
  simRender();
  if (simIndex === simFrames.length - 1) simStop();
}

function simStop() {
  if (simTimer) { clearInterval(simTimer); simTimer = null; }
  var btn = document.getElementById("sim-btn-auto");
  if (btn) btn.innerHTML = '<i class="ph-bold ph-play"></i> Tự động chạy';
}

function simToggleAuto() {
  if (simTimer) { simStop(); return; }
  if (simIndex >= simFrames.length - 1) { simIndex = 0; simRender(); }
  var ms = parseInt(document.getElementById("sim-speed").value, 10);
  simTimer = setInterval(function () { simStep(1); }, ms);
  document.getElementById("sim-btn-auto").innerHTML = '<i class="ph-bold ph-pause"></i> Tạm dừng';
}

function simSetSpeed() { if (simTimer) { simStop(); simToggleAuto(); } }

var simReady = false;

function simInit() {
  if (simReady) return;
  var sel = document.getElementById("sim-op");
  var o = "";
  for (var key in SIM_DATA) o += '<option value="' + key + '">' + simEsc(SIM_DATA[key].name) + "</option>";
  sel.innerHTML = o;
  document.getElementById("sim-nodes-title").textContent = SIM_TITLES.nodes;
  document.getElementById("sim-table-title").textContent = SIM_TITLES.table;
  simReady = true;
}

/* Trang gọi simReset() khi tải xong (ks26_page.js). */
function simReset() {
  simInit();
  simStop();
  simFrames = SIM_DATA[document.getElementById("sim-op").value].frames;
  simIndex = 0;
  simRender();
}
