/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Năm mạng của bài ôn trong khối 192.168.48.0/21, sắp từ lớn đến nhỏ", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "L1", sub: "500 host, /23" },
  { label: "L2", sub: "500 host, /23" },
  { label: "L3", sub: "200 host, /24" },
  { label: "L4", sub: "50 host, /26" },
  { label: "L5", sub: "2 host, /30" },
  { label: "Dự phòng", sub: "phần chưa cấp" }
];
var SIM_DATA = {
  dung: {
    name: "Cấp lớn trước, chia dần khối",
    frames: [
      { cur: -1, done: [], rows: [["Khối được cấp", "192.168.48.0/21, 2048 địa chỉ"], ["Tổng cần", "512 + 512 + 256 + 64 + 4 = 1348"], ["Phần còn trống", "192.168.48.0/21"]], msg: "Năm mạng đã có prefix và đã sắp từ lớn đến nhỏ. Tổng 1348 địa chỉ, vừa khối 2048 địa chỉ." },
      { cur: 1, done: [0], ok: [0, 1], rows: [["Khối đang chia", "/21 thành bốn /23 (mượn 2 bit của octet ba)"], ["Mạng vừa cấp", "L1: 192.168.48.0/23, L2: 192.168.50.0/23"], ["Phần còn trống", "192.168.52.0/23, 192.168.54.0/23"]], msg: "Hai bit mượn 00 và 01 cho octet ba 48 và 50: L1 và L2 nhận hai mạng /23 đầu. Hai mạng /23 sau còn trống." },
      { cur: 2, done: [0, 1], ok: [2], rows: [["Khối đang chia", "192.168.52.0/23 thành hai /24"], ["Mạng vừa cấp", "L3: 192.168.52.0/24"], ["Phần còn trống", "192.168.53.0/24, 192.168.54.0/23"]], msg: "Chia 192.168.52.0/23 làm đôi. Nửa đầu 192.168.52.0/24 cấp cho L3, nửa sau 192.168.53.0/24 chia tiếp." },
      { cur: 3, done: [0, 1, 2], ok: [3], rows: [["Khối đang chia", "192.168.53.0/24 thành bốn /26"], ["Mạng vừa cấp", "L4: 192.168.53.0/26"], ["Phần còn trống", "192.168.53.64/26, 192.168.53.128/26, 192.168.53.192/26, 192.168.54.0/23"]], msg: "Chia 192.168.53.0/24 thành bốn /26. L4 nhận mạng đầu 192.168.53.0/26, dải khả dụng .53.1 đến .53.62." },
      { cur: 4, done: [0, 1, 2, 3], ok: [4, 5], rows: [["Khối đang chia", "192.168.53.64/26, chia đôi bốn lần tới /30"], ["Mạng vừa cấp", "L5: 192.168.53.64/30, R1 .65 và R2 .66"], ["Phần dự phòng", "53.68/30, 53.72/29, 53.80/28, 53.96/27, 53.128/26, 53.192/26, 54.0/23"], ["Kiểm tra", "1348 đã cấp + 700 dự phòng = 2048"]], msg: "L5 nhận 192.168.53.64/30, đủ hai địa chỉ cho hai đầu đường nối R1 và R2. Bảy mạng còn lại là phần dự phòng, cộng đủ 2048." }
    ]
  },
  sai: {
    name: "Minh cấp L5 trước L4: địa chỉ bị chồng",
    frames: [
      { cur: -1, done: [0, 1, 2], rows: [["Đã cấp đúng", "L1 192.168.48.0/23, L2 192.168.50.0/23, L3 192.168.52.0/24"], ["Phần còn trống", "192.168.53.0/24, 192.168.54.0/23"], ["Thứ tự Minh dùng", "L5 trước, rồi L4"]], msg: "Ba mạng đầu đúng. Minh thấy L5 nhỏ nên cấp trước, mỗi mạng đặt ngay ở địa chỉ trống kế tiếp." },
      { cur: 4, done: [0, 1, 2], ok: [4], rows: [["Minh ghi", "L5: 192.168.53.0/30"], ["Dải địa chỉ", ".53.0 – .53.3"], ["Địa chỉ trống kế tiếp", "192.168.53.4"]], msg: "L5 nhận 192.168.53.0/30, gồm bốn địa chỉ .53.0 đến .53.3. Mạng này tự nó đúng." },
      { cur: 3, done: [0, 1, 2], fail: [3, 4], rows: [["Minh ghi", "L4: 192.168.53.4/26"], ["Mạng thật theo /26", "192.168.53.0/26, tức .53.0 – .53.63"], ["Kết quả", "chồng bốn địa chỉ của L5"]], msg: "Mạng /26 có 64 địa chỉ, phải bắt đầu ở bội của 64. Với prefix /26, địa chỉ .53.4 thuộc mạng 192.168.53.0/26, chồng lên L5." },
      { cur: -1, done: [0, 1, 2], ok: [3, 4], rows: [["Cách sửa", "cấp L4 trước: 192.168.53.0/26"], ["Sau đó", "L5: 192.168.53.64/30"], ["Lý do", "64 là bội của 4 nên L5 bắt đầu đúng ranh giới"]], msg: "Cấp lớn trước thì địa chỉ trống kế tiếp .53.64 vừa là bội của 64 vừa là bội của 4, không chồng và không để lỗ trống." }
    ]
  },
  duphong: {
    name: "Cộng đủ phần dự phòng",
    frames: [
      { cur: 5, done: [0, 1, 2, 3, 4], rows: [["Đã cấp", "1348 địa chỉ"], ["Minh ghi dự phòng", "192.168.53.128/26, 192.168.53.192/26"], ["Cộng dồn", "1348 + 128 = 1476"]], msg: "Minh chỉ ghi hai mạng /26 cuối của 192.168.53.0/24. Cộng lại mới được 1476, chưa đủ 2048." },
      { cur: -1, done: [0, 1, 2, 3, 4], fail: [5], rows: [["Bỏ sót sau bước cấp L5", "192.168.53.68/30, .72/29, .80/28, .96/27"], ["Số địa chỉ", "4 + 8 + 16 + 32 = 60"], ["Cộng dồn", "1476 + 60 = 1536"]], msg: "Bốn lần chia đôi 192.168.53.64/26 để L5 nhận /30 để lại bốn nửa sau: /30, /29, /28, /27." },
      { cur: -1, done: [0, 1, 2, 3, 4], fail: [5], rows: [["Bỏ sót sau bước chia /21", "192.168.54.0/23"], ["Số địa chỉ", "512"], ["Cộng dồn", "1536 + 512 = 2048"]], msg: "Bước đầu chia /21 thành bốn /23, mạng /23 thứ tư 192.168.54.0/23 chưa cấp cho ai. Đây là phần dự phòng lớn nhất." },
      { cur: -1, done: [0, 1, 2, 3, 4], ok: [5], rows: [["Dự phòng đủ", "7 mạng, 700 địa chỉ"], ["Kiểm tra", "1348 + 700 = 2048, bằng khối /21"], ["Gộp được", "53.128/26 và 53.192/26 thành 192.168.53.128/25"]], msg: "Đã cấp cộng dự phòng bằng đúng 2048: không thiếu, không chồng. Đây là phép kiểm tra cuối của mỗi bài phân bổ." }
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
