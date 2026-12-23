/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Sáu byte của một địa chỉ MAC (mỗi byte là 2 chữ số hệ 16, tức 8 bit)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Byte 1", sub: "OUI" },
  { label: "Byte 2", sub: "OUI" },
  { label: "Byte 3", sub: "OUI" },
  { label: "Byte 4", sub: "hãng gán" },
  { label: "Byte 5", sub: "hãng gán" },
  { label: "Byte 6", sub: "hãng gán" }
];
var SIM_DATA = {
  pc01: {
    name: "PC-01: đọc MAC từ ipconfig /all",
    frames: [
      { cur: -1, done: [], rows: [["Lệnh", "ipconfig /all trên PC-01 (minh họa)"], ["Dòng cần đọc", "Physical Address: AA-00-00-00-00-01"]], msg: "Minh chạy ipconfig /all trên PC-01 và tìm dòng Physical Address, tức địa chỉ MAC của card mạng." },
      { cur: -1, done: [0, 1, 2, 3, 4, 5], rows: [["Chuỗi đọc được", "AA-00-00-00-00-01"], ["Số chữ số hệ 16", "12"], ["Số byte", "6 cặp chữ số = 6 byte"], ["Số bit", "12 x 4 = 48"]], msg: "Đếm được 12 chữ số hệ 16, chia thành 6 cặp. Mỗi chữ số là 4 bit nên địa chỉ dài 48 bit." },
      { cur: 0, done: [1, 2], rows: [["Byte 1 đến 3", "AA-00-00"], ["Byte 1 ở hệ 2", "AA = 1010 1010"], ["Vai trò", "OUI, 24 bit đầu"], ["Ghi chú", "địa chỉ dựng cho tài liệu, không ứng với hãng nào"]], msg: "Ba byte đầu AA-00-00 là phần OUI. Với một card thật, đây là mã IEEE cấp cho hãng sản xuất." },
      { cur: 3, done: [4, 5], rows: [["Byte 4 đến 6", "00-00-01"], ["Vai trò", "phần hãng gán, 24 bit sau"], ["Số địa chỉ có thể gán trong một OUI", "2^24 = 16 777 216"]], msg: "Ba byte sau 00-00-01 do hãng tự đánh số, mỗi card một số khác nhau." },
      { cur: -1, done: [], ok: [0, 1, 2, 3, 4, 5], rows: [["Ghi vào danh sách", "PC-01: AA:00:00:00:00:01"], ["Dạng gạch ngang", "AA-00-00-00-00-01, cùng một địa chỉ"], ["Kiểm tra", "đủ 12 chữ số, 48 bit"]], msg: "Minh ghi địa chỉ theo dạng dấu hai chấm. Đổi dấu gạch ngang thành dấu hai chấm không làm đổi địa chỉ." }
    ]
  },
  cisco: {
    name: "Card Cisco: OUI 00:00:0C",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ ví dụ", "00:00:0C:12:34:56"], ["Câu hỏi", "card này do hãng nào làm?"]], msg: "Một card mạng có địa chỉ 00:00:0C:12:34:56 (ví dụ). Minh cần biết hãng sản xuất." },
      { cur: 2, done: [0, 1], rows: [["OUI", "00:00:0C"], ["Byte 3 ở hệ 2", "0C = 0000 1100"], ["Tra danh sách OUI của IEEE", "00:00:0C là một OUI của Cisco"]], msg: "Ba byte đầu 00:00:0C là OUI. Tra danh sách OUI thấy đây là một OUI của Cisco." },
      { cur: 5, done: [3, 4], rows: [["Phần hãng gán", "12:34:56"], ["Ai đặt", "Cisco tự đánh số"]], msg: "Ba byte sau 12:34:56 do Cisco gán cho riêng card này." },
      { cur: -1, done: [0, 1, 2], ok: [5], rows: [["Card thứ hai", "00:00:0C:12:34:57"], ["OUI", "giống: 00:00:0C, cùng hãng Cisco"], ["Byte 6", "56 khác 57"], ["Kết luận", "hai địa chỉ khác nhau"]], msg: "Một card Cisco khác có chung OUI nhưng khác byte 6. Hai địa chỉ khác nhau, không phải trùng MAC." }
    ]
  },
  missing: {
    name: "Chép thiếu một chữ số của SRV-01",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ đúng của SRV-01", "AA:00:00:00:00:10"], ["Minh chép", "AA:00:00:00:0:10"]], msg: "Khi chép tay, Minh bỏ sót một chữ số 0 ở byte 5." },
      { cur: 4, done: [0, 1, 2, 3], fail: [4], rows: [["Byte 5 chép được", "0, chỉ 1 chữ số"], ["Tổng số chữ số", "11, cần 12"], ["Số bit", "44, cần 48"]], msg: "Byte 5 chỉ còn một chữ số. Tổng cộng 11 chữ số, không đủ 48 bit nên đây không phải địa chỉ MAC hợp lệ." },
      { cur: -1, done: [0, 1, 2, 3, 5], fail: [4], rows: [["Đối chiếu với bảng MAC của SW-01", "không thấy AA:00:00:00:0:10"], ["Hậu quả", "SRV-01 bị báo là thiết bị lạ"]], msg: "Khi đối chiếu, chuỗi chép sai không khớp dòng nào nên máy chủ thật bị báo nhầm là thiết bị lạ." },
      { cur: -1, done: [], ok: [0, 1, 2, 3, 4, 5], rows: [["Sửa lại", "AA:00:00:00:00:10"], ["Kiểm tra", "6 cặp, 12 chữ số, 48 bit"], ["Đối chiếu bảng MAC", "khớp, cổng 10"]], msg: "Minh chép lại từ ipconfig /all trên SRV-01 và đếm đủ 6 cặp chữ số trước khi lưu." }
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
