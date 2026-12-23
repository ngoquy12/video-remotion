/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các bước rút gọn một địa chỉ IPv6", table: "Địa chỉ sau bước này" };
var SIM_NODES = [
  { label: "Đầy đủ", sub: "8 nhóm, 32 chữ số" },
  { label: "Quy tắc 1", sub: "bỏ số 0 đầu nhóm" },
  { label: "Tìm dãy 0", sub: "dãy nhóm 0 liên tiếp" },
  { label: "Quy tắc 2", sub: "thay một dãy bằng ::" },
  { label: "Kết quả", sub: "kiểm tra bằng khôi phục" }
];
var SIM_DATA = {
  lecture: {
    name: "Ví dụ bài giảng: 2001:ABCD:0001:...",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "2001:ABCD:0001:0000:0010:0000:0000:0001"], ["Độ dài", "8 nhóm × 16 bit = 128 bit"]], msg: "Ví dụ luyện cách viết lấy từ bài giảng. Địa chỉ đang ở dạng đầy đủ, 39 ký tự." },
      { cur: 0, done: [], rows: [["Nhóm 1 đến 4", "2001 ABCD 0001 0000"], ["Nhóm 5 đến 8", "0010 0000 0000 0001"]], msg: "Tách địa chỉ thành 8 nhóm, mỗi nhóm 4 chữ số hệ 16." },
      { cur: 1, done: [0], rows: [["0001", "1"], ["0010", "10 (số 0 cuối giữ nguyên)"], ["0000", "0"], ["Địa chỉ", "2001:ABCD:1:0:10:0:0:1"]], msg: "Quy tắc 1: bỏ các số 0 bên trái của từng nhóm. Nhóm toàn 0 còn một chữ số 0." },
      { cur: 2, done: [0, 1], rows: [["Dãy thứ nhất", "nhóm 4, dài 1 nhóm"], ["Dãy thứ hai", "nhóm 6 đến 7, dài 2 nhóm"], ["Chọn", "dãy thứ hai, vì dài hơn"]], msg: "Có hai dãy nhóm 0. Cách viết chuẩn rút gọn dãy dài nhất." },
      { cur: 3, done: [0, 1, 2], rows: [["Thay nhóm 6 đến 7", "::"], ["Nhóm 4", "giữ 0, vì chỉ một nhóm đứng riêng"], ["Địa chỉ", "2001:abcd:1:0:10::1"]], msg: "Quy tắc 2: thay dãy dài nhất bằng ::, chỉ một lần. Chữ số hệ 16 viết thường theo cách viết chuẩn." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Kết quả", "2001:abcd:1:0:10::1"], ["Khôi phục", "trái :: có 5 nhóm, phải 1 nhóm, :: = 8 - 6 = 2 nhóm 0"], ["Khớp Python .compressed", "có"]], msg: "Khôi phục ngược ra đúng địa chỉ ban đầu, nên cách rút gọn đúng." }
    ]
  },
  saobien: {
    name: "Sao Biển: 2001:0db8:0010:...:0001",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ", "2001:0db8:0010:0000:0000:0000:0000:0001"], ["Dải", "2001:db8:10::/64 (dành cho tài liệu)"]], msg: "Địa chỉ đầu tiên của dải nhà mạng cấp cho Sao Biển, ở dạng đầy đủ." },
      { cur: 1, done: [0], rows: [["0db8", "db8"], ["0010", "10"], ["0001", "1"], ["Địa chỉ", "2001:db8:10:0:0:0:0:1"]], msg: "Quy tắc 1: bỏ số 0 bên trái. Nhóm 0010 thành 10, không thành 1." },
      { cur: 2, done: [0, 1], rows: [["Dãy nhóm 0", "nhóm 4 đến 7, dài 4 nhóm"], ["Số dãy", "1"]], msg: "Chỉ có một dãy nhóm 0, dài 4 nhóm." },
      { cur: 3, done: [0, 1, 2], rows: [["Thay nhóm 4 đến 7", "::"], ["Địa chỉ", "2001:db8:10::1"]], msg: "Quy tắc 2: thay cả dãy bằng ::. Địa chỉ còn 14 ký tự." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Kết quả", "2001:db8:10::1"], ["Khôi phục", "trái :: có 3 nhóm, phải 1 nhóm, :: = 4 nhóm 0"]], msg: "Khôi phục ra đủ 8 nhóm, khớp địa chỉ ban đầu." }
    ]
  },
  tie: {
    name: "Hai dãy 0 dài bằng nhau",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ", "2001:ABCD:0000:0000:0010:0000:0000:0001"]], msg: "Dãy 1 trong bài giảng, ở dạng đầy đủ." },
      { cur: 1, done: [0], rows: [["Địa chỉ", "2001:ABCD:0:0:10:0:0:1"]], msg: "Quy tắc 1: bỏ số 0 bên trái của từng nhóm." },
      { cur: 2, done: [0, 1], rows: [["Dãy thứ nhất", "nhóm 3 đến 4, dài 2 nhóm"], ["Dãy thứ hai", "nhóm 6 đến 7, dài 2 nhóm"], ["Chọn", "dãy thứ nhất, vì bằng nhau thì lấy dãy trước"]], msg: "Hai dãy dài bằng nhau. Cách viết chuẩn rút gọn dãy đứng trước." },
      { cur: 3, done: [0, 1, 2], rows: [["Thay nhóm 3 đến 4", "::"], ["Nhóm 6 đến 7", "giữ 0:0"], ["Địa chỉ", "2001:abcd::10:0:0:1"]], msg: "Dãy còn lại phải giữ dạng 0:0, vì :: đã dùng một lần." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Kết quả", "2001:abcd::10:0:0:1"], ["Khôi phục", "trái :: có 2 nhóm, phải 4 nhóm, :: = 2 nhóm 0"]], msg: "Khôi phục ra đúng địa chỉ ban đầu." }
    ]
  },
  twice: {
    name: "Lỗi: dùng :: hai lần",
    frames: [
      { cur: 0, done: [], rows: [["Dãy 1", "2001:ABCD:0:0:10:0:0:1"], ["Dãy 2", "2001:ABCD:0:10:0:0:0:1"]], msg: "Hai địa chỉ khác nhau trong bài giảng, đã qua quy tắc 1." },
      { cur: 3, done: [0], fail: [3], rows: [["Dãy 1 viết thành", "2001:ABCD::10::1"], ["Dãy 2 viết thành", "2001:ABCD::10::1"]], msg: "Nếu thay mọi dãy nhóm 0 bằng ::, hai địa chỉ khác nhau cho ra cùng một chuỗi." },
      { cur: 4, done: [0, 3], fail: [4], rows: [["Ngoài ::", "4 nhóm"], ["Hai chỗ :: phải chia", "4 nhóm 0"], ["Cách chia", "2 + 2, 1 + 3 hoặc 3 + 1"]], msg: "Khi khôi phục không biết mỗi chỗ :: thay mấy nhóm, nên thiết bị và Python đều từ chối chuỗi này." },
      { cur: -1, done: [0, 3], ok: [4], rows: [["Dãy 1 viết đúng", "2001:abcd::10:0:0:1"], ["Dãy 2 viết đúng", "2001:abcd:0:10::1"]], msg: "Cách sửa: chỉ dùng :: cho một dãy, dãy dài nhất; bằng nhau thì dãy trước." }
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
