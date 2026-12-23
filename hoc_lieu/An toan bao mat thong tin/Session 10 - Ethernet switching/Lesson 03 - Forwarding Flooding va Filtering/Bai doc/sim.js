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
var SIM_TITLES = { nodes: "Sáu cổng của SW-01 trong mô phỏng (cổng uplink Gi0/1 nối sang SW-02)", table: "Bảng MAC và quyết định sau bước này" };
var SIM_NODES = [
  { label: "PC-05", sub: "Fa0/5, MAC ...:05" },
  { label: "PC-06", sub: "Fa0/6, MAC ...:06" },
  { label: "PC-07", sub: "Fa0/7, MAC ...:07" },
  { label: "PC-08", sub: "Fa0/8, MAC ...:08" },
  { label: "PRN-01", sub: "Fa0/12, MAC ...:50" },
  { label: "SW-02", sub: "Gi0/1, sau đó là PC-09, PC-11" }
];
var SIM_DATA = {
  known: {
    name: "Unicast đã biết: PC-05 in tài liệu",
    frames: [
      { cur: -1, done: [], rows: [["Bảng MAC có", "...:05 Fa0/5, ...:06 Fa0/6, ...:50 Fa0/12, ...:09 và ...:11 Gi0/1"], ["Frame sắp gửi", "nguồn AA:00:00:00:00:05, đích AA:00:00:00:00:50"]], msg: "PC-05 gửi lệnh in tới PRN-01. Bảng MAC của SW-01 đã có cả hai máy." },
      { cur: 0, done: [], rows: [["Cổng vào", "Fa0/5"], ["Học MAC nguồn", "AA:00:00:00:00:05 ở Fa0/5: đã có, làm mới"]], msg: "Frame đi vào Fa0/5. Việc đầu tiên: học MAC nguồn. Dòng của PC-05 đã có nên switch chỉ làm mới thời gian của dòng." },
      { cur: 4, done: [0], rows: [["Tra MAC đích", "AA:00:00:00:00:50 có trong bảng, ở Fa0/12"], ["So với cổng vào", "Fa0/12 khác Fa0/5"], ["Hành vi", "Forwarding"]], msg: "Switch tra MAC đích, thấy ở Fa0/12, khác cổng vào. Đây là forwarding." },
      { cur: -1, done: [0], ok: [4], rows: [["Cổng ra", "chỉ Fa0/12"], ["Máy nhận frame", "chỉ PRN-01"], ["PC-06, PC-07, PC-08, SW-02", "không nhận gì"]], msg: "Frame chỉ ra Fa0/12. PC-07 bật Wireshark cũng không thấy lệnh in này." }
    ]
  },
  unknown: {
    name: "Unicast chưa biết: PC-06 gửi PC-08",
    frames: [
      { cur: -1, done: [], rows: [["Bảng MAC có", "...:05, ...:06, ...:50, ...:09, ...:11"], ["Bảng MAC chưa có", "AA:00:00:00:00:08 (PC-08 chưa gửi frame nào)"]], msg: "PC-08 vừa bật lên, chưa gửi frame nào nên SW-01 chưa biết nó ở cổng nào." },
      { cur: 1, done: [], rows: [["Cổng vào", "Fa0/6"], ["Học MAC nguồn", "AA:00:00:00:00:06 ở Fa0/6: đã có, làm mới"], ["MAC đích", "AA:00:00:00:00:08"]], msg: "PC-06 gửi frame cho PC-08. Frame đi vào Fa0/6, switch làm mới dòng của PC-06." },
      { cur: -1, done: [1, 0, 2, 4, 5], ok: [3], rows: [["Tra MAC đích", "không có trong bảng"], ["Hành vi", "Flooding"], ["Cổng ra", "Fa0/5, Fa0/7, Fa0/8, Fa0/12, Gi0/1 (trừ Fa0/6)"], ["Card mạng PC-05, PC-07, PRN-01", "MAC đích không khớp, bỏ frame"]], msg: "Không thấy MAC đích nên switch gửi tràn ra mọi cổng trừ Fa0/6. Chỉ PC-08 nhận frame; card mạng các máy khác bỏ frame, nhưng Wireshark trên PC-07 vẫn ghi lại." },
      { cur: 3, done: [], rows: [["Frame trả lời", "nguồn AA:00:00:00:00:08, đích AA:00:00:00:00:06"], ["Học MAC nguồn", "AA:00:00:00:00:08 ở Fa0/8 (dòng mới)"], ["Tra MAC đích", "AA:00:00:00:00:06 ở Fa0/6"]], msg: "PC-08 trả lời. Lúc này switch mới học được PC-08 ở Fa0/8, nhờ MAC nguồn của frame trả lời." },
      { cur: -1, done: [3], ok: [1], rows: [["Hành vi", "Forwarding"], ["Cổng ra", "chỉ Fa0/6"], ["Frame sau từ PC-06 gửi PC-08", "chỉ ra Fa0/8"]], msg: "Frame trả lời chỉ ra Fa0/6. Từ giờ frame gửi PC-08 cũng chỉ ra Fa0/8, không còn gửi tràn." }
    ]
  },
  broadcast: {
    name: "Broadcast: PC-05 hỏi MAC của PRN-01",
    frames: [
      { cur: -1, done: [], rows: [["Việc PC-05 cần", "biết MAC của 192.168.10.50 (PRN-01)"], ["Frame sắp gửi", "ARP, đích FF:FF:FF:FF:FF:FF"]], msg: "PC-05 biết địa chỉ IP của PRN-01 nhưng chưa biết MAC, nên gửi một frame ARP dạng broadcast." },
      { cur: 0, done: [], rows: [["Cổng vào", "Fa0/5"], ["Học MAC nguồn", "AA:00:00:00:00:05 ở Fa0/5: làm mới"], ["MAC đích", "FF:FF:FF:FF:FF:FF"]], msg: "Frame đi vào Fa0/5. Switch vẫn học MAC nguồn như mọi frame khác." },
      { cur: -1, done: [0, 1, 2, 3, 5], ok: [4], rows: [["Tra bảng MAC", "không tra, đích là broadcast"], ["Hành vi", "Flooding"], ["Cổng ra", "Fa0/6, Fa0/7, Fa0/8, Fa0/12, Gi0/1 (trừ Fa0/5)"], ["Máy nhận và xử lý", "mọi máy, kể cả máy phía sau SW-02"]], msg: "Broadcast luôn được gửi tràn ra mọi cổng trừ cổng vào. Mọi máy đều nhận vì frame gửi cho tất cả; chỉ PRN-01 trả lời vì nó giữ địa chỉ 192.168.10.50." },
      { cur: 4, done: [], ok: [0], rows: [["Frame trả lời", "nguồn ...:50, đích ...:05 (unicast)"], ["Tra MAC đích", "AA:00:00:00:00:05 ở Fa0/5"], ["Hành vi", "Forwarding, chỉ ra Fa0/5"]], msg: "PRN-01 trả lời bằng frame unicast. Switch biết PC-05 ở Fa0/5 nên chỉ gửi ra một cổng." }
    ]
  },
  sameport: {
    name: "Đích cùng cổng vào: frame từ SW-02",
    frames: [
      { cur: -1, done: [], rows: [["Bảng MAC của SW-01", "...:09 Gi0/1, ...:11 Gi0/1, ...:50 Fa0/12"], ["Tình trạng SW-02", "vừa xóa dòng của PC-11 do Minh cắm lại cáp"]], msg: "PC-09 và PC-11 đều nằm sau SW-02, nên SW-01 ghi cả hai ở cổng uplink Gi0/1." },
      { cur: 5, done: [], rows: [["Frame", "nguồn AA:00:00:00:00:09, đích AA:00:00:00:00:11"], ["Cổng vào SW-01", "Gi0/1"], ["Học MAC nguồn", "AA:00:00:00:00:09 ở Gi0/1: làm mới"]], msg: "SW-02 chưa biết PC-11 nên gửi tràn frame của PC-09; một bản đi vào Gi0/1 của SW-01." },
      { cur: -1, done: [5], fail: [], rows: [["Tra MAC đích", "AA:00:00:00:00:11 ở Gi0/1"], ["So với cổng vào", "trùng Gi0/1"], ["Hành vi", "Filtering"], ["Cổng ra", "không cổng nào"]], msg: "Máy đích nằm ở chính phía frame đi vào và đã nhận frame từ SW-02. SW-01 bỏ frame, không gửi ra cổng nào." },
      { cur: 5, done: [], ok: [4], rows: [["Frame khác", "nguồn ...:09, đích ...:50 (PRN-01)"], ["Tra MAC đích", "AA:00:00:00:00:50 ở Fa0/12, khác Gi0/1"], ["Hành vi", "Forwarding, chỉ ra Fa0/12"]], msg: "So sánh: cùng cổng vào Gi0/1 nhưng đích là PRN-01 ở Fa0/12 thì switch forwarding. Cổng vào và MAC đích quyết định hành vi." }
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
