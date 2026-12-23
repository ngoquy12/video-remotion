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
var SIM_TITLES = { nodes: "Sáu thiết bị nối vào SW-01 (cổng và đuôi MAC)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-05", sub: "Fa0/5, MAC ...:05" },
  { label: "PC-06", sub: "Fa0/6, MAC ...:06" },
  { label: "PRN-01", sub: "Fa0/12, MAC ...:50" },
  { label: "SRV-01", sub: "Fa0/10, MAC ...:10" },
  { label: "R-01", sub: "Fa0/24, MAC ...:F1" },
  { label: "Switch phòng họp", sub: "Gi0/1, 1000 Mbps" }
];
var SIM_DATA = {
  print: {
    name: "PC-06 in tài liệu ở PRN-01",
    frames: [
      { cur: -1, done: [], rows: [["Bảng MAC: AA:00:00:00:00:50", "Fa0/12 (PRN-01)"], ["Bảng MAC: AA:00:00:00:00:10", "Fa0/10 (SRV-01)"], ["Bảng MAC: AA:00:00:00:00:F1", "Fa0/24 (R-01)"]], msg: "Bảng MAC của SW-01 đã có PRN-01, SRV-01 và R-01. PC-06 chưa gửi frame nào nên chưa có trong bảng." },
      { cur: 1, done: [], rows: [["Frame", "nguồn AA:00:00:00:00:06, đích AA:00:00:00:00:50"], ["Cổng vào", "Fa0/6"]], msg: "PC-06 gửi lệnh in tới PRN-01. Frame đi vào SW-01 qua cổng Fa0/6." },
      { cur: 1, done: [], rows: [["Việc đang làm", "học"], ["Bảng MAC: AA:00:00:00:00:06", "Fa0/6 (vừa học)"], ["Bảng MAC: AA:00:00:00:00:50", "Fa0/12"]], msg: "Học: switch ghi MAC nguồn AA:00:00:00:00:06 cùng cổng vào Fa0/6." },
      { cur: -1, done: [1], ok: [2], rows: [["Việc đang làm", "chuyển"], ["MAC đích AA:00:00:00:00:50", "có trong bảng, ở Fa0/12"], ["Cổng ra", "chỉ Fa0/12"], ["Qua R-01", "không"]], msg: "Chuyển: MAC đích của PRN-01 có trong bảng nên frame chỉ ra Fa0/12. Frame không đi qua R-01 vì hai thiết bị cùng LAN." }
    ]
  },
  web: {
    name: "PC-05 mở website ở mạng ngoài",
    frames: [
      { cur: -1, done: [], rows: [["Bảng MAC: AA:00:00:00:00:F1", "Fa0/24 (R-01)"], ["Trang cần mở", "www.saobien.example, ở mạng ngoài"]], msg: "PC-05 mở website công khai của công ty. Máy đích ở mạng khác nên frame phải tới router R-01 trước." },
      { cur: 0, done: [], rows: [["Frame", "nguồn AA:00:00:00:00:05, đích AA:00:00:00:00:F1"], ["Cổng vào", "Fa0/5"]], msg: "Frame đi vào cổng Fa0/5. MAC đích là MAC của R-01 vì đích cuối cùng nằm ở mạng khác." },
      { cur: 0, done: [], rows: [["Việc đang làm", "học"], ["Bảng MAC: AA:00:00:00:00:05", "Fa0/5 (vừa học)"], ["Bảng MAC: AA:00:00:00:00:F1", "Fa0/24"]], msg: "Học: switch ghi AA:00:00:00:00:05 ở cổng Fa0/5." },
      { cur: -1, done: [0], ok: [4], rows: [["Việc đang làm", "chuyển"], ["MAC đích AA:00:00:00:00:F1", "ở Fa0/24"], ["Cổng ra", "chỉ Fa0/24"], ["Bước tiếp theo", "R-01 đưa gói tin ra mạng ngoài"]], msg: "Chuyển: frame chỉ ra Fa0/24 tới R-01. Từ đây R-01 chuyển gói tin sang mạng ngoài; SW-01 không làm việc định tuyến." }
    ]
  },
  filter: {
    name: "Hai máy phòng họp gửi cho nhau",
    frames: [
      { cur: -1, done: [], rows: [["Bảng MAC: máy A phòng họp", "Gi0/1"], ["Bảng MAC: máy B phòng họp", "Gi0/1"]], msg: "Hai máy A và B cùng cắm vào switch phòng họp, nên trên SW-01 cả hai MAC đều nằm ở cổng Gi0/1." },
      { cur: 5, done: [], rows: [["Frame", "nguồn máy A, đích máy B"], ["Cổng vào SW-01", "Gi0/1"]], msg: "Switch phòng họp chưa biết B ở đâu nên gửi frame ra mọi cổng của nó, trong đó có đường lên SW-01. Frame đi vào SW-01 qua Gi0/1." },
      { cur: 5, done: [], rows: [["MAC đích (máy B)", "ở Gi0/1"], ["Cổng vào", "Gi0/1"], ["So sánh", "cổng ra trùng cổng vào"]], msg: "SW-01 tra MAC đích và thấy máy B nằm ở chính cổng frame vừa đi vào." },
      { cur: -1, done: [5], rows: [["Việc đang làm", "lọc"], ["Cổng ra", "không có"], ["PC-05, PC-06, PRN-01, SRV-01, R-01", "không nhận frame"]], msg: "Lọc: SW-01 không gửi frame đi đâu cả. Máy B đã nhận frame từ phía switch phòng họp, gửi ngược lại Gi0/1 là thừa." }
    ]
  },
  uplink: {
    name: "Đường nối phòng họp: Fa0/20 hay Gi0/1",
    frames: [
      { cur: -1, done: [], rows: [["Máy phòng họp cùng gửi", "4 máy, mỗi máy 100 Mbps"], ["Lưu lượng cần qua đường nối", "400 Mbps"]], msg: "Bốn máy phòng họp cùng gửi hết tốc độ sang phía SW-01. Mọi lưu lượng này đi qua một sợi cáp nối hai switch." },
      { cur: -1, done: [], fail: [5], rows: [["Đường nối", "Fa0/20, 100 Mbps"], ["Lưu lượng cần", "400 Mbps"], ["Kết quả", "thiếu 300 Mbps, nghẽn"]], msg: "Nếu đường nối cắm vào Fa0/20, cổng chỉ có 100 Mbps nên thành chỗ nghẽn cổ chai." },
      { cur: -1, done: [], ok: [5], rows: [["Đường nối", "Gi0/1, 1000 Mbps"], ["Lưu lượng cần", "400 Mbps"], ["Kết quả", "đủ"]], msg: "Cắm vào uplink Gi0/1 với 1000 Mbps thì đủ cho bốn máy cùng gửi. Cổng uplink dành cho đường gom nhiều máy như thế này." }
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
