/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Máy khách, máy chủ DNS nội bộ và ba cấp máy chủ DNS bên ngoài", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Máy khách", sub: "PC-01 hoặc PC-02" },
  { label: "SRV-01", sub: "DNS nội bộ, 10.20.2.200" },
  { label: "Máy chủ gốc", sub: "cấp ." },
  { label: "Máy chủ TLD", sub: "cấp example" },
  { label: "Máy chủ có thẩm quyền", sub: "saobien.example" }
];
var SIM_DATA = {
  empty: {
    name: "www.saobien.example, bộ nhớ đệm trống",
    frames: [
      { cur: -1, done: [], rows: [["Tên cần phân giải", "www.saobien.example."], ["Bộ đệm PC-01", "trống"], ["Bộ đệm SRV-01", "trống"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "8:00, chị Lan gõ www.saobien.example trên PC-01. Bộ nhớ đệm của PC-01 và SRV-01 đều trống. Quá trình là minh họa vì .example là tên dành cho tài liệu." },
      { cur: 1, done: [0], rows: [["Câu hỏi", "bản ghi A của www.saobien.example."], ["Gửi tới", "10.20.2.200, UDP port 53"], ["PC-01 chờ", "kết quả cuối"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "PC-01 không thấy tên trong bộ đệm của mình nên hỏi máy chủ DNS được cấp là SRV-01. SRV-01 cũng chưa có kết quả nên tự đi hỏi từng cấp." },
      { cur: 2, done: [0, 1], rows: [["SRV-01 hỏi", "máy chủ gốc"], ["Trả lời", "hỏi tiếp máy chủ TLD example"], ["Câu hỏi SRV-01 gửi ra ngoài", "1"]], msg: "Máy chủ gốc không giữ bản ghi của www.saobien.example. Nó chỉ biết máy chủ phụ trách TLD example và trả lời: hỏi tiếp ở đó." },
      { cur: 3, done: [0, 1, 2], rows: [["SRV-01 hỏi", "máy chủ TLD example"], ["Trả lời", "hỏi tiếp máy chủ có thẩm quyền của saobien.example"], ["Câu hỏi SRV-01 gửi ra ngoài", "2"]], msg: "Máy chủ TLD biết máy chủ có thẩm quyền của từng tên miền bên dưới example, nên chỉ cho SRV-01 tới máy chủ của saobien.example." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["SRV-01 hỏi", "máy chủ có thẩm quyền của saobien.example"], ["Trả lời", "bản ghi A: 198.51.100.40, TTL 3600 giây"], ["Câu hỏi SRV-01 gửi ra ngoài", "3"]], msg: "Máy chủ có thẩm quyền giữ bản ghi chính thức nên trả về địa chỉ 198.51.100.40 kèm TTL 3600 giây." },
      { cur: -1, done: [1, 2, 3, 4], ok: [0], rows: [["PC-01 nhận", "198.51.100.40"], ["Bộ đệm SRV-01", "www.saobien.example. là 198.51.100.40, còn 3600 giây"], ["Bộ đệm PC-01", "www.saobien.example. là 198.51.100.40"], ["Câu hỏi SRV-01 gửi ra ngoài", "3"]], msg: "SRV-01 trả kết quả cho PC-01. Cả hai lưu vào bộ nhớ đệm. Tổng cộng SRV-01 gửi 3 câu hỏi ra ngoài." }
    ]
  },
  cached: {
    name: "www.saobien.example, SRV-01 đã có trong bộ đệm",
    frames: [
      { cur: -1, done: [], rows: [["Tên cần phân giải", "www.saobien.example."], ["Bộ đệm PC-02", "trống"], ["Bộ đệm SRV-01", "198.51.100.40, còn 3300 giây"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "8:05, Minh mở cùng tên trên PC-02. SRV-01 đã lưu kết quả từ lần hỏi lúc 8:00 của PC-01." },
      { cur: 1, done: [0], rows: [["Câu hỏi", "bản ghi A của www.saobien.example."], ["Gửi tới", "10.20.2.200, UDP port 53"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "Bộ đệm riêng của PC-02 trống nên PC-02 vẫn hỏi SRV-01 một câu." },
      { cur: 1, done: [0], rows: [["SRV-01 tra bộ đệm", "có, còn 3300 giây"], ["Hỏi máy chủ gốc", "không cần"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "SRV-01 xem bộ nhớ đệm trước khi hỏi máy chủ gốc. Kết quả còn trong TTL nên được dùng ngay, bỏ qua các bước hỏi gốc, TLD và máy chủ có thẩm quyền." },
      { cur: -1, done: [1], ok: [0], rows: [["PC-02 nhận", "198.51.100.40"], ["Dòng nslookup sẽ in", "Non-authoritative answer"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "PC-02 nhận 198.51.100.40 mà ba máy chủ bên ngoài không phải trả lời gì. Kết quả do resolver chuyển lại nên không có thẩm quyền, nhưng vẫn đúng." }
    ]
  },
  internal: {
    name: "tour.saobien.example, tên nội bộ",
    frames: [
      { cur: -1, done: [], rows: [["Tên cần phân giải", "tour.saobien.example."], ["Bản ghi trên SRV-01", "A, 10.20.2.200"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "Chị Lan mở trang đặt tour. Tên này chỉ có trên DNS nội bộ của SRV-01." },
      { cur: 1, done: [0], rows: [["Câu hỏi", "bản ghi A của tour.saobien.example."], ["Gửi tới", "10.20.2.200, UDP port 53"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "PC-01 hỏi máy chủ DNS được cấp qua DHCP là SRV-01." },
      { cur: 1, done: [0], rows: [["SRV-01 tìm thấy", "bản ghi của chính nó"], ["Kiểu trả lời", "có thẩm quyền"], ["Câu hỏi SRV-01 gửi ra ngoài", "0"]], msg: "SRV-01 giữ chính bản ghi này nên trả lời có thẩm quyền, không hỏi máy chủ gốc." },
      { cur: -1, done: [1], ok: [0], rows: [["PC-01 nhận", "10.20.2.200"], ["Nếu PC-01 dùng DNS nhà mạng 203.0.113.53", "không phân giải được, nhà mạng không có tên nội bộ"]], msg: "PC-01 nhận 10.20.2.200 và mở trang đặt tour. Máy nào được cấp DNS của nhà mạng thay vì SRV-01 sẽ không tìm thấy tên này." }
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
