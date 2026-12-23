/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Năm thiết bị nối vào thiết bị trung tâm (số cổng theo SW-01)", table: "Trạng thái sau bước này" };
var SIM_TITLES = { nodes: "Thiết bị nối vào SW-01 (cổng và đuôi MAC)", table: "Bảng MAC của SW-01 sau bước này (cổng, số giây kể từ frame cuối)" };
var SIM_NODES = [
  { label: "PC-05", sub: "Fa0/5, MAC ...:05" },
  { label: "PC-06", sub: "Fa0/6, MAC ...:06" },
  { label: "PC-07", sub: "Fa0/7, MAC ...:07" },
  { label: "PC-08", sub: "Fa0/8, sau dời Fa0/15" },
  { label: "PRN-01", sub: "Fa0/12, MAC ...:50" }
];
var SIM_DATA = {
  learn: {
    name: "Học từ bảng trống sau khi khởi động lại",
    frames: [
      { cur: -1, done: [], rows: [["Thời điểm", "t = 0 giây, SW-01 vừa khởi động lại"], ["Bảng MAC", "trống"]], msg: "Bảng MAC không được giữ khi khởi động lại, nên SW-01 bắt đầu với bảng trống." },
      { cur: 0, done: [], rows: [["Frame (t = 0)", "PC-05 gửi PRN-01, vào Fa0/5"], ["aa00.0000.0005", "Fa0/5, 0 giây (thêm)"]], msg: "MAC nguồn aa00.0000.0005 chưa có nên switch thêm dòng mới với cổng vào Fa0/5. MAC đích của PRN-01 không được học." },
      { cur: 4, done: [0], rows: [["Frame (t = 1)", "PRN-01 trả lời PC-05, vào Fa0/12"], ["aa00.0000.0005", "Fa0/5, 1 giây"], ["aa00.0000.0050", "Fa0/12, 0 giây (thêm)"]], msg: "PRN-01 gửi frame trả lời. Lúc này switch mới học được PRN-01 ở Fa0/12." },
      { cur: 1, done: [0, 4], rows: [["Frame (t = 4)", "PC-06 gửi PRN-01, vào Fa0/6"], ["aa00.0000.0005", "Fa0/5, 4 giây"], ["aa00.0000.0050", "Fa0/12, 3 giây"], ["aa00.0000.0006", "Fa0/6, 0 giây (thêm)"]], msg: "Thêm dòng thứ ba cho PC-06. Mỗi dòng có đồng hồ riêng, tính từ frame cuối của MAC đó." },
      { cur: 0, done: [1, 4], rows: [["Frame (t = 6)", "PC-05 gửi PC-06, vào Fa0/5"], ["aa00.0000.0005", "Fa0/5, 0 giây (đếm lại)"], ["aa00.0000.0050", "Fa0/12, 5 giây"], ["aa00.0000.0006", "Fa0/6, 2 giây"]], msg: "MAC nguồn của PC-05 đã có, cùng cổng Fa0/5: switch giữ dòng và đếm lại thời gian lưu từ 0." }
    ]
  },
  move: {
    name: "PC-08 đổi sang cổng Fa0/15",
    frames: [
      { cur: -1, done: [], rows: [["aa00.0000.0008", "Fa0/8, 40 giây"], ["aa00.0000.0050", "Fa0/12, 10 giây"]], msg: "Bảng đang ghi PC-08 ở Fa0/8 từ frame gửi cách đây 40 giây." },
      { cur: 3, done: [], fail: [3], rows: [["Sự việc", "PC-08 rút cáp khỏi Fa0/8, cắm vào Fa0/15"], ["aa00.0000.0008", "Fa0/8, 45 giây (chưa đổi)"], ["aa00.0000.0050", "Fa0/12, 15 giây"]], msg: "Cắm cáp sang cổng khác không tự sửa bảng: PC-08 chưa gửi frame nào từ Fa0/15 nên dòng vẫn ghi Fa0/8." },
      { cur: 3, done: [], rows: [["Frame", "PC-08 gửi PRN-01, vào Fa0/15"], ["aa00.0000.0008", "Fa0/15, 0 giây (cập nhật)"], ["aa00.0000.0050", "Fa0/12, 20 giây"]], msg: "MAC nguồn aa00.0000.0008 đã có nhưng ở cổng khác. Switch cập nhật cổng thành Fa0/15: một MAC chỉ nằm ở một cổng." },
      { cur: 4, done: [], ok: [3], rows: [["Frame", "PRN-01 trả lời PC-08, vào Fa0/12"], ["MAC đích aa00.0000.0008", "tra bảng: Fa0/15"], ["aa00.0000.0008", "Fa0/15, 1 giây"], ["aa00.0000.0050", "Fa0/12, 0 giây (đếm lại)"]], msg: "Frame gửi cho PC-08 giờ ra đúng Fa0/15, không còn đi ra Fa0/8 trống." }
    ]
  },
  aging: {
    name: "Xóa dòng khi hết 300 giây",
    frames: [
      { cur: -1, done: [], rows: [["Thời điểm", "t = 0 giây"], ["aa00.0000.0005", "Fa0/5, 0 giây"], ["aa00.0000.0007", "Fa0/7, 0 giây"]], msg: "PC-05 và PC-07 vừa gửi frame. Aging time của SW-01 là 300 giây. Sau đó PC-07 không dùng mạng nữa." },
      { cur: 0, done: [], rows: [["Frame (t = 120)", "PC-05 gửi PRN-01"], ["aa00.0000.0005", "Fa0/5, 0 giây (đếm lại)"], ["aa00.0000.0007", "Fa0/7, 120 giây"]], msg: "PC-05 gửi thêm frame nên đồng hồ của nó về 0. PC-07 im lặng, đồng hồ tiếp tục tăng." },
      { cur: -1, done: [0], fail: [2], rows: [["Thời điểm", "t = 300 giây"], ["aa00.0000.0005", "Fa0/5, 180 giây"], ["aa00.0000.0007", "đã xóa (đủ 300 giây)"]], msg: "Dòng của PC-07 đủ 300 giây không có frame nên bị xóa. Cáp và máy PC-07 không hỏng." },
      { cur: 0, done: [], rows: [["Frame (t = 400)", "PC-05 gửi PRN-01"], ["aa00.0000.0005", "Fa0/5, 0 giây (đếm lại)"]], msg: "PC-05 gửi frame trước khi đủ 300 giây (mới 280 giây), nên dòng của nó vẫn còn và được đếm lại." },
      { cur: 2, done: [0], ok: [2], rows: [["Frame (t = 410)", "PC-07 mở trang đặt tour, vào Fa0/7"], ["aa00.0000.0005", "Fa0/5, 10 giây"], ["aa00.0000.0007", "Fa0/7, 0 giây (thêm lại)"]], msg: "PC-07 gửi frame mới, switch học lại dòng của nó ở Fa0/7 như một dòng mới." }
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
