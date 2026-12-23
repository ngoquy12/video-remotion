/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = {"nodes": "Năm vị trí của dãy bit (trọng số 2ⁿ ghi bên dưới)", "table": "Trạng thái sau bước này"};
var SIM_NODES = [
  {"label": "Vị trí 4", "sub": "2⁴ = 16"},
  {"label": "Vị trí 3", "sub": "2³ = 8"},
  {"label": "Vị trí 2", "sub": "2² = 4"},
  {"label": "Vị trí 1", "sub": "2¹ = 2"},
  {"label": "Vị trí 0", "sub": "2⁰ = 1"}
];
var SIM_DATA = {
  tour: {
    name: "01000₂: số tour trên trang đặt tour",
    frames: [
      {"cur": -1, "done": [], "rows": [["Dãy bit", "01000₂"], ["Cách làm", "xét từ vị trí 0 bên phải sang trái"], ["Tổng đang cộng", "0"]], "msg": "Trang đặt tour của Sao Biển đang có một số tour, Minh nhận số này ở dạng 01000₂. Viết vị trí 4, 3, 2, 1, 0 phía trên từng bit, vị trí 0 ở bên phải."},
      {"cur": 4, "done": [], "ok": [], "rows": [["Vị trí đang xét", "0, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "0"]], "msg": "Vị trí 0 có bit 0 nên không cộng gì. Tổng vẫn là 0."},
      {"cur": 3, "done": [4], "ok": [], "rows": [["Vị trí đang xét", "1, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "0"]], "msg": "Vị trí 1 có bit 0 nên không cộng gì. Tổng vẫn là 0."},
      {"cur": 2, "done": [4, 3], "ok": [], "rows": [["Vị trí đang xét", "2, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "0"]], "msg": "Vị trí 2 có bit 0 nên không cộng gì. Tổng vẫn là 0."},
      {"cur": 1, "done": [4, 3, 2], "ok": [], "rows": [["Vị trí đang xét", "3, bit 1"], ["Việc làm", "cộng 2³ = 8"], ["Tổng đang cộng", "8"]], "msg": "Vị trí 3 có bit 1 nên cộng trọng số 2³ = 8. Tổng lúc này là 8."},
      {"cur": -1, "done": [4, 3, 2, 0], "ok": [1], "rows": [["Vị trí đang xét", "4, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "8"], ["Kết quả", "01000₂ = 8 = 8"]], "msg": "Vị trí 4 có bit 0 nên không cộng gì. Tổng vẫn là 8. Đã xét hết 5 vị trí: 01000₂ = 8."}
    ]
  },
  nv: {
    name: "01100₂: số nhân viên của Sao Biển",
    frames: [
      {"cur": -1, "done": [], "rows": [["Dãy bit", "01100₂"], ["Cách làm", "xét từ vị trí 0 bên phải sang trái"], ["Tổng đang cộng", "0"]], "msg": "Văn phòng Sao Biển có một số nhân viên, ghi ở dạng 01100₂. Viết vị trí 4, 3, 2, 1, 0 phía trên từng bit, vị trí 0 ở bên phải."},
      {"cur": 4, "done": [], "ok": [], "rows": [["Vị trí đang xét", "0, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "0"]], "msg": "Vị trí 0 có bit 0 nên không cộng gì. Tổng vẫn là 0."},
      {"cur": 3, "done": [4], "ok": [], "rows": [["Vị trí đang xét", "1, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "0"]], "msg": "Vị trí 1 có bit 0 nên không cộng gì. Tổng vẫn là 0."},
      {"cur": 2, "done": [4, 3], "ok": [], "rows": [["Vị trí đang xét", "2, bit 1"], ["Việc làm", "cộng 2² = 4"], ["Tổng đang cộng", "4"]], "msg": "Vị trí 2 có bit 1 nên cộng trọng số 2² = 4. Tổng lúc này là 4."},
      {"cur": 1, "done": [4, 3], "ok": [2], "rows": [["Vị trí đang xét", "3, bit 1"], ["Việc làm", "cộng 2³ = 8"], ["Tổng đang cộng", "12"]], "msg": "Vị trí 3 có bit 1 nên cộng trọng số 2³ = 8. Tổng lúc này là 12."},
      {"cur": -1, "done": [4, 3, 0], "ok": [2, 1], "rows": [["Vị trí đang xét", "4, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "12"], ["Kết quả", "01100₂ = 8 + 4 = 12"]], "msg": "Vị trí 4 có bit 0 nên không cộng gì. Tổng vẫn là 12. Đã xét hết 5 vị trí: 01100₂ = 12."}
    ]
  },
  pc: {
    name: "10101₂: số cuối địa chỉ của PC-01",
    frames: [
      {"cur": -1, "done": [], "rows": [["Dãy bit", "10101₂"], ["Cách làm", "xét từ vị trí 0 bên phải sang trái"], ["Tổng đang cộng", "0"]], "msg": "Số cuối trong địa chỉ của PC-01 được ghi ở dạng 10101₂. Viết vị trí 4, 3, 2, 1, 0 phía trên từng bit, vị trí 0 ở bên phải."},
      {"cur": 4, "done": [], "ok": [], "rows": [["Vị trí đang xét", "0, bit 1"], ["Việc làm", "cộng 2⁰ = 1"], ["Tổng đang cộng", "1"]], "msg": "Vị trí 0 có bit 1 nên cộng trọng số 2⁰ = 1. Tổng lúc này là 1."},
      {"cur": 3, "done": [], "ok": [4], "rows": [["Vị trí đang xét", "1, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "1"]], "msg": "Vị trí 1 có bit 0 nên không cộng gì. Tổng vẫn là 1."},
      {"cur": 2, "done": [3], "ok": [4], "rows": [["Vị trí đang xét", "2, bit 1"], ["Việc làm", "cộng 2² = 4"], ["Tổng đang cộng", "5"]], "msg": "Vị trí 2 có bit 1 nên cộng trọng số 2² = 4. Tổng lúc này là 5."},
      {"cur": 1, "done": [3], "ok": [4, 2], "rows": [["Vị trí đang xét", "3, bit 0"], ["Việc làm", "bit 0, cộng 0"], ["Tổng đang cộng", "5"]], "msg": "Vị trí 3 có bit 0 nên không cộng gì. Tổng vẫn là 5."},
      {"cur": -1, "done": [3, 1], "ok": [4, 2, 0], "rows": [["Vị trí đang xét", "4, bit 1"], ["Việc làm", "cộng 2⁴ = 16"], ["Tổng đang cộng", "21"], ["Kết quả", "10101₂ = 16 + 4 + 1 = 21"]], "msg": "Vị trí 4 có bit 1 nên cộng trọng số 2⁴ = 16. Tổng lúc này là 21. Đã xét hết 5 vị trí: 10101₂ = 21."}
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
