/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các việc của bước 1 trong VLSM", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Danh sách", sub: "số host cần" },
  { label: "Tìm k", sub: "2^k - 2 đủ host" },
  { label: "Prefix", sub: "32 - k" },
  { label: "Sắp xếp", sub: "lớn đến nhỏ" },
  { label: "Cộng 2^k", sub: "số địa chỉ" },
  { label: "So với khối", sub: "vừa hay vượt" }
];
var SIM_DATA = {
  src: {
    name: "Tài liệu gốc: 192.168.0.0/22",
    frames: [
      { cur: 0, done: [], rows: [["Khối", "192.168.0.0/22 (1024 địa chỉ)"], ["Yêu cầu", "L1 500, L2 200, L3 100, L4 15, L5 2"]], msg: "Năm mạng L1 đến L5 cần địa chỉ trong khối 192.168.0.0/22." },
      { cur: 1, done: [0], rows: [["L1 500", "k = 9 (510)"], ["L2 200", "k = 8 (254)"], ["L3 100", "k = 7 (126)"], ["L4 15", "k = 5 (30)"], ["L5 2", "k = 2 (2)"]], msg: "Với mỗi yêu cầu, tìm k nhỏ nhất sao cho 2^k - 2 không nhỏ hơn số host. Ví dụ L4 cần 15: 14 chưa đủ, 30 đủ nên k = 5." },
      { cur: 2, done: [0, 1], rows: [["L1", "/23"], ["L2", "/24"], ["L3", "/25"], ["L4", "/27"], ["L5", "/30"]], msg: "Prefix bằng 32 - k: L1 là 32 - 9 = /23, L5 là 32 - 2 = /30." },
      { cur: 3, done: [0, 1, 2], rows: [["Thứ tự", "L1 /23, L2 /24, L3 /25, L4 /27, L5 /30"], ["Thay đổi", "không, danh sách đã từ lớn đến nhỏ"]], msg: "Xếp theo prefix tăng dần. Danh sách của tài liệu gốc đã đúng thứ tự." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Cộng số địa chỉ", "512 + 256 + 128 + 32 + 4"], ["Tổng", "932"]], msg: "Cộng số địa chỉ 2^k của từng mạng con, không cộng số host cần." },
      { cur: -1, done: [0, 1, 2, 3, 4], ok: [5], rows: [["Tổng", "932"], ["Khối /22", "1024"], ["Kết luận", "vừa, dư 92 địa chỉ"]], msg: "932 không vượt 1024: khối vừa. Có thể chuyển sang bước 2 để cấp địa chỉ cụ thể." }
    ]
  },
  sb: {
    name: "Sao Biển: 10.20.0.0/22",
    frames: [
      { cur: 0, done: [], rows: [["Khối", "10.20.0.0/22 (1024 địa chỉ)"], ["Yêu cầu theo thứ tự nhận", "WAN 2, HN-SRV 20, DN-WIFI 60, HN-NV 400, DN-NV 120"]], msg: "Danh sách Minh nhận từ chị Hạnh, chưa sắp xếp." },
      { cur: 1, done: [0], rows: [["WAN 2", "k = 2 (2)"], ["HN-SRV 20", "k = 5 (30)"], ["DN-WIFI 60", "k = 6 (62)"], ["HN-NV 400", "k = 9 (510)"], ["DN-NV 120", "k = 7 (126)"]], msg: "Tìm k cho từng mạng trên dãy 2^k - 2." },
      { cur: 2, done: [0, 1], rows: [["WAN", "/30"], ["HN-SRV", "/27"], ["DN-WIFI", "/26"], ["HN-NV", "/23"], ["DN-NV", "/25"]], msg: "Prefix bằng 32 - k cho từng mạng." },
      { cur: 3, done: [0, 1, 2], rows: [["Thứ tự mới", "HN-NV /23, DN-NV /25, DN-WIFI /26, HN-SRV /27, WAN /30"], ["Thay đổi", "WAN từ đầu danh sách xuống cuối"]], msg: "Xếp theo prefix tăng dần: HN-NV lên đầu, đường nối WAN xuống cuối." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Cộng số địa chỉ", "512 + 128 + 64 + 32 + 4"], ["Tổng", "740"]], msg: "Cộng số địa chỉ của năm mạng con." },
      { cur: -1, done: [0, 1, 2, 3, 4], ok: [5], rows: [["Tổng", "740"], ["Khối /22", "1024"], ["Kết luận", "vừa, dư 284 địa chỉ dự phòng"]], msg: "740 không vượt 1024: kế hoạch của Sao Biển vừa khối, còn 284 địa chỉ dự phòng." }
    ]
  },
  big: {
    name: "Sao Biển nếu HN-NV tăng lên 600 máy",
    frames: [
      { cur: 0, done: [], rows: [["Khối", "10.20.0.0/22 (1024 địa chỉ)"], ["Yêu cầu", "WAN 2, HN-SRV 20, DN-WIFI 60, HN-NV 600, DN-NV 120"]], msg: "Giả sử nhân viên Hà Nội tăng lên 600 máy, các mạng khác giữ nguyên." },
      { cur: 1, done: [0], rows: [["HN-NV 600", "k = 10 (1022), vì 510 nhỏ hơn 600"], ["Các mạng khác", "k giữ nguyên: 2, 5, 6, 7"]], msg: "510 nhỏ hơn 600 nên HN-NV cần k = 10." },
      { cur: 2, done: [0, 1], rows: [["HN-NV", "/22"], ["DN-NV, DN-WIFI, HN-SRV, WAN", "/25, /26, /27, /30"]], msg: "HN-NV cần /22, bằng cả khối được cấp." },
      { cur: 3, done: [0, 1, 2], rows: [["Thứ tự", "HN-NV /22, DN-NV /25, DN-WIFI /26, HN-SRV /27, WAN /30"]], msg: "Xếp theo prefix tăng dần, HN-NV vẫn đứng đầu." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Cộng số địa chỉ", "1024 + 128 + 64 + 32 + 4"], ["Tổng", "1252"]], msg: "Cộng số địa chỉ của năm mạng con." },
      { cur: -1, done: [0, 1, 2, 3, 4], fail: [5], rows: [["Tổng", "1252"], ["Khối /22", "1024"], ["Kết luận", "vượt 228 địa chỉ, không vừa"]], msg: "1252 vượt 1024: chưa được sang bước 2. Phải giảm nhu cầu hoặc xin khối lớn hơn, ví dụ một khối /21." }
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
