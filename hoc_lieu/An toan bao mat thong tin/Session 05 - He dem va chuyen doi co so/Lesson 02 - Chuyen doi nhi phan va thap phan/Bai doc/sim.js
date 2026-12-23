/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = {"nodes": "Số ban đầu và từng lần tính (ướm số: một phép trừ; chia 2: một phép chia)", "table": "Trạng thái sau bước này"};
var SIM_NODES = [
  {"label": "Số ban đầu", "sub": "số hệ 10"},
  {"label": "Lần 1", "sub": ""},
  {"label": "Lần 2", "sub": ""},
  {"label": "Lần 3", "sub": ""},
  {"label": "Lần 4", "sub": ""},
  {"label": "Lần 5", "sub": ""}
];
var SIM_DATA = {
  uom10501: {
    name: "Ướm số: 10501",
    frames: [
      {"cur": 0, "done": [], "rows": [["Số cần đổi", "10501"], ["Bước 1", "chọn 2ⁿ lớn nhất không vượt quá số đang xét"], ["Lũy thừa đã dùng", "chưa có"]], "msg": "Số 10501 là ví dụ của tài liệu gốc. Bắt đầu cách ướm số với 10501."},
      {"cur": 1, "done": [0], "ok": [], "rows": [["Số đang xét", "10501"], ["Lũy thừa chọn", "2¹³ = 8192; 2¹⁴ = 16384 vượt quá 10501"], ["Phép trừ", "10501 - 8192 = 2309"], ["Lũy thừa đã dùng", "2¹³"]], "msg": "Lần 1: lũy thừa lớn nhất không vượt quá 10501 là 8192. Trừ đi, còn lại 2309."},
      {"cur": 2, "done": [0, 1], "ok": [], "rows": [["Số đang xét", "2309"], ["Lũy thừa chọn", "2¹¹ = 2048; 2¹² = 4096 vượt quá 2309"], ["Phép trừ", "2309 - 2048 = 261"], ["Lũy thừa đã dùng", "2¹³, 2¹¹"]], "msg": "Lần 2: lũy thừa lớn nhất không vượt quá 2309 là 2048. Trừ đi, còn lại 261."},
      {"cur": 3, "done": [0, 1, 2], "ok": [], "rows": [["Số đang xét", "261"], ["Lũy thừa chọn", "2⁸ = 256; 2⁹ = 512 vượt quá 261"], ["Phép trừ", "261 - 256 = 5"], ["Lũy thừa đã dùng", "2¹³, 2¹¹, 2⁸"]], "msg": "Lần 3: lũy thừa lớn nhất không vượt quá 261 là 256. Trừ đi, còn lại 5."},
      {"cur": 4, "done": [0, 1, 2, 3], "ok": [], "rows": [["Số đang xét", "5"], ["Lũy thừa chọn", "2² = 4; 2³ = 8 vượt quá 5"], ["Phép trừ", "5 - 4 = 1"], ["Lũy thừa đã dùng", "2¹³, 2¹¹, 2⁸, 2²"]], "msg": "Lần 4: lũy thừa lớn nhất không vượt quá 5 là 4. Trừ đi, còn lại 1."},
      {"cur": -1, "done": [0, 1, 2, 3, 4], "ok": [0, 1, 2, 3, 4, 5], "rows": [["Số đang xét", "1"], ["Lũy thừa chọn", "2⁰ = 1; 2¹ = 2 vượt quá 1"], ["Phép trừ", "1 - 1 = 0"], ["Lũy thừa đã dùng", "2¹³, 2¹¹, 2⁸, 2², 2⁰"], ["Bước 3: ghi kết quả", "bit 1 ở vị trí 13, 11, 8, 2, 0; còn lại bit 0: 10 1001 0000 0101₂"]], "msg": "Lần 5: lũy thừa lớn nhất không vượt quá 1 là 1. Trừ đi, còn lại 0. Phần còn lại bằng 0 nên dừng sau 5 phép trừ. Ghi bit 1 ở các vị trí đã dùng, bit 0 ở các vị trí khác: 10501 = 10 1001 0000 0101₂."}
    ]
  },
  uom168: {
    name: "Ướm số: 168 trong 192.168.10.x",
    frames: [
      {"cur": 0, "done": [], "rows": [["Số cần đổi", "168"], ["Bước 1", "chọn 2ⁿ lớn nhất không vượt quá số đang xét"], ["Lũy thừa đã dùng", "chưa có"]], "msg": "168 là số thứ hai trong địa chỉ 192.168.10.x của văn phòng Sao Biển. Bắt đầu cách ướm số với 168."},
      {"cur": 1, "done": [0], "ok": [], "rows": [["Số đang xét", "168"], ["Lũy thừa chọn", "2⁷ = 128; 2⁸ = 256 vượt quá 168"], ["Phép trừ", "168 - 128 = 40"], ["Lũy thừa đã dùng", "2⁷"]], "msg": "Lần 1: lũy thừa lớn nhất không vượt quá 168 là 128. Trừ đi, còn lại 40."},
      {"cur": 2, "done": [0, 1], "ok": [], "rows": [["Số đang xét", "40"], ["Lũy thừa chọn", "2⁵ = 32; 2⁶ = 64 vượt quá 40"], ["Phép trừ", "40 - 32 = 8"], ["Lũy thừa đã dùng", "2⁷, 2⁵"]], "msg": "Lần 2: lũy thừa lớn nhất không vượt quá 40 là 32. Trừ đi, còn lại 8."},
      {"cur": -1, "done": [0, 1, 2], "ok": [0, 1, 2, 3], "rows": [["Số đang xét", "8"], ["Lũy thừa chọn", "2³ = 8; 2⁴ = 16 vượt quá 8"], ["Phép trừ", "8 - 8 = 0"], ["Lũy thừa đã dùng", "2⁷, 2⁵, 2³"], ["Bước 3: ghi kết quả", "bit 1 ở vị trí 7, 5, 3; còn lại bit 0: 1010 1000₂"]], "msg": "Lần 3: lũy thừa lớn nhất không vượt quá 8 là 8. Trừ đi, còn lại 0. Phần còn lại bằng 0 nên dừng sau 3 phép trừ. Ghi bit 1 ở các vị trí đã dùng, bit 0 ở các vị trí khác: 168 = 1010 1000₂."}
    ]
  },
  chia21: {
    name: "Chia 2 lấy dư: 21 của PC-01",
    frames: [
      {"cur": 0, "done": [], "rows": [["Số cần đổi", "21"], ["Cách làm", "chia 2, ghi số dư, lấy thương chia tiếp tới khi thương bằng 0"], ["Các số dư", "chưa có"]], "msg": "21 là số cuối trong địa chỉ 192.168.10.21 của PC-01. Bắt đầu cách chia 2 lấy dư với 21."},
      {"cur": 1, "done": [0], "ok": [], "rows": [["Phép chia", "21 : 2 = 10 dư 1"], ["Bit vừa có", "vị trí 0"], ["Các số dư theo thứ tự chia", "1"]], "msg": "Lần 1: 21 chia 2 được 10, dư 1. Số dư này là bit ở vị trí 0."},
      {"cur": 2, "done": [0, 1], "ok": [], "rows": [["Phép chia", "10 : 2 = 5 dư 0"], ["Bit vừa có", "vị trí 1"], ["Các số dư theo thứ tự chia", "1, 0"]], "msg": "Lần 2: 10 chia 2 được 5, dư 0. Số dư này là bit ở vị trí 1."},
      {"cur": 3, "done": [0, 1, 2], "ok": [], "rows": [["Phép chia", "5 : 2 = 2 dư 1"], ["Bit vừa có", "vị trí 2"], ["Các số dư theo thứ tự chia", "1, 0, 1"]], "msg": "Lần 3: 5 chia 2 được 2, dư 1. Số dư này là bit ở vị trí 2."},
      {"cur": 4, "done": [0, 1, 2, 3], "ok": [], "rows": [["Phép chia", "2 : 2 = 1 dư 0"], ["Bit vừa có", "vị trí 3"], ["Các số dư theo thứ tự chia", "1, 0, 1, 0"]], "msg": "Lần 4: 2 chia 2 được 1, dư 0. Số dư này là bit ở vị trí 3."},
      {"cur": -1, "done": [0, 1, 2, 3, 4], "ok": [0, 1, 2, 3, 4, 5], "rows": [["Phép chia", "1 : 2 = 0 dư 1"], ["Bit vừa có", "vị trí 4"], ["Các số dư theo thứ tự chia", "1, 0, 1, 0, 1"], ["Đọc dư từ dưới lên", "1 0101₂"]], "msg": "Lần 5: 1 chia 2 được 0, dư 1. Số dư này là bit ở vị trí 4. Thương bằng 0 nên dừng sau 5 phép chia. Đọc các số dư từ lần cuối lên lần đầu: 21 = 1 0101₂."}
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
