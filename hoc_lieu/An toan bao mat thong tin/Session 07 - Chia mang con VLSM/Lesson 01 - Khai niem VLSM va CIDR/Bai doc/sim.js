/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Sáu ô của dòng 2^k - 2 (số host tối đa), dò từ trái sang phải", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "6", sub: "k = 3, /29" },
  { label: "14", sub: "k = 4, /28" },
  { label: "30", sub: "k = 5, /27" },
  { label: "62", sub: "k = 6, /26" },
  { label: "126", sub: "k = 7, /25" },
  { label: "254", sub: "k = 8, /24" }
];
var SIM_DATA = {
  u10: {
    name: "10 người dùng (ví dụ của tài liệu gốc)",
    frames: [
      { cur: -1, done: [], rows: [["Số host cần", "10"], ["Quy tắc", "số nhỏ nhất trên dòng 2^k - 2 không nhỏ hơn 10"]], msg: "Một mạng có 10 người dùng. Dò dòng 2^k - 2 từ ô nhỏ nhất sang phải." },
      { cur: 0, done: [], fail: [0], rows: [["Đang thử", "6 (k = 3, /29)"], ["So sánh", "6 nhỏ hơn 10: chưa đủ"]], msg: "Ô 6 nhỏ hơn 10: mạng /29 chỉ gán được 6 host, thiếu 4. Sang ô tiếp theo." },
      { cur: 1, done: [], fail: [0], ok: [1], rows: [["Đang thử", "14 (k = 4, /28)"], ["So sánh", "14 không nhỏ hơn 10: chọn"]], msg: "Ô 14 không nhỏ hơn 10 và là ô đầu tiên đạt điều kiện, nên chọn ô này. Không cần dò tiếp." },
      { cur: -1, done: [], fail: [0], ok: [1], rows: [["Số bit host k", "4"], ["Số địa chỉ 2^4", "16"], ["Prefix 32 - 4", "/28"], ["Subnet mask", "255.255.255.240"], ["Địa chỉ thừa", "14 - 10 = 4 (lớp C /24 thừa 244)"]], msg: "Kết quả: /28, thừa 4 địa chỉ. Nếu cấp theo lớp C /24 thì thừa 244." }
    ]
  },
  u20: {
    name: "HN-SRV: 20 máy chủ",
    frames: [
      { cur: -1, done: [], rows: [["Số host cần", "20"], ["Quy tắc", "số nhỏ nhất trên dòng 2^k - 2 không nhỏ hơn 20"]], msg: "Mạng máy chủ Hà Nội HN-SRV có 20 máy chủ." },
      { cur: 0, done: [], fail: [0], rows: [["Đang thử", "6 (k = 3, /29)"], ["So sánh", "6 nhỏ hơn 20: chưa đủ"]], msg: "Ô 6 nhỏ hơn 20, sang ô tiếp theo." },
      { cur: 1, done: [], fail: [0, 1], rows: [["Đang thử", "14 (k = 4, /28)"], ["So sánh", "14 nhỏ hơn 20: chưa đủ"]], msg: "Ô 14 vẫn nhỏ hơn 20: mạng /28 thiếu 6 địa chỉ cho máy chủ." },
      { cur: 2, done: [], fail: [0, 1], ok: [2], rows: [["Đang thử", "30 (k = 5, /27)"], ["So sánh", "30 không nhỏ hơn 20: chọn"]], msg: "Ô 30 là ô đầu tiên không nhỏ hơn 20, chọn ô này." },
      { cur: -1, done: [], fail: [0, 1], ok: [2], rows: [["Số bit host k", "5"], ["Số địa chỉ 2^5", "32"], ["Prefix 32 - 5", "/27"], ["Subnet mask", "255.255.255.224"], ["Địa chỉ thừa", "30 - 20 = 10"]], msg: "Kết quả: HN-SRV dùng /27, còn 10 địa chỉ để thêm máy chủ sau này." }
    ]
  },
  u60: {
    name: "DN-WIFI: 60 thiết bị khách",
    frames: [
      { cur: -1, done: [], rows: [["Số host cần", "60"], ["Quy tắc", "số nhỏ nhất trên dòng 2^k - 2 không nhỏ hơn 60"]], msg: "Mạng Wi-Fi khách Đà Nẵng DN-WIFI cần 60 địa chỉ." },
      { cur: 1, done: [], fail: [0, 1], rows: [["Đã thử", "6 và 14"], ["So sánh", "cả hai nhỏ hơn 60: chưa đủ"]], msg: "Hai ô 6 và 14 đều nhỏ hơn 60, bỏ qua." },
      { cur: 2, done: [], fail: [0, 1, 2], rows: [["Đang thử", "30 (k = 5, /27)"], ["So sánh", "30 nhỏ hơn 60: chưa đủ"]], msg: "Ô 30 vẫn nhỏ hơn 60: một mạng /27 chỉ chứa được một nửa số thiết bị." },
      { cur: 3, done: [], fail: [0, 1, 2], ok: [3], rows: [["Đang thử", "62 (k = 6, /26)"], ["So sánh", "62 không nhỏ hơn 60: chọn"]], msg: "Ô 62 là ô đầu tiên không nhỏ hơn 60, chọn ô này." },
      { cur: -1, done: [], fail: [0, 1, 2], ok: [3], rows: [["Số bit host k", "6"], ["Số địa chỉ 2^6", "64"], ["Prefix 32 - 6", "/26"], ["Subnet mask", "255.255.255.192"], ["Địa chỉ thừa", "62 - 60 = 2"]], msg: "Kết quả: DN-WIFI dùng /26, chỉ thừa 2 địa chỉ." }
    ]
  },
  u16: {
    name: "16 thiết bị (dễ chọn nhầm /28)",
    frames: [
      { cur: -1, done: [], rows: [["Số host cần", "16"], ["Lưu ý", "2^4 = 16, nhưng dò trên dòng 2^k - 2"]], msg: "Một mạng cần 16 địa chỉ. Thấy 2^4 = 16 rất dễ chọn ngay /28; mô phỏng dò đúng trên dòng 2^k - 2." },
      { cur: 0, done: [], fail: [0], rows: [["Đang thử", "6 (k = 3, /29)"], ["So sánh", "6 nhỏ hơn 16: chưa đủ"]], msg: "Ô 6 nhỏ hơn 16, sang ô tiếp theo." },
      { cur: 1, done: [], fail: [0, 1], rows: [["Đang thử", "14 (k = 4, /28)"], ["So sánh", "14 nhỏ hơn 16: chưa đủ"], ["Lý do", "16 địa chỉ của /28 gồm cả địa chỉ mạng gốc và broadcast"]], msg: "Ô 14 nhỏ hơn 16. Mạng /28 có 16 địa chỉ nhưng chỉ 14 địa chỉ khả dụng, thiết bị thứ 15 và 16 không có địa chỉ." },
      { cur: 2, done: [], fail: [0, 1], ok: [2], rows: [["Đang thử", "30 (k = 5, /27)"], ["So sánh", "30 không nhỏ hơn 16: chọn"]], msg: "Ô 30 là ô đầu tiên không nhỏ hơn 16, chọn ô này." },
      { cur: -1, done: [], fail: [0, 1], ok: [2], rows: [["Số bit host k", "5"], ["Số địa chỉ 2^5", "32"], ["Prefix 32 - 5", "/27"], ["Subnet mask", "255.255.255.224"], ["Địa chỉ thừa", "30 - 16 = 14"]], msg: "Kết quả đúng: /27. Chọn /28 sẽ thiếu 2 địa chỉ." }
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
