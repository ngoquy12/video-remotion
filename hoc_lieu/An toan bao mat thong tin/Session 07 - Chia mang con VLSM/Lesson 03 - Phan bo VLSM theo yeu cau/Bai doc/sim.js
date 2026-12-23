/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Năm yêu cầu của Sao Biển trong khối 10.20.0.0/22, sắp từ lớn đến nhỏ", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "HN-NV", sub: "400 host, /23" },
  { label: "DN-NV", sub: "120 host, /25" },
  { label: "DN-WIFI", sub: "60 host, /26" },
  { label: "HN-SRV", sub: "20 host, /27" },
  { label: "WAN", sub: "2 host, /30" },
  { label: "Dự phòng", sub: "phần chưa cấp" }
];
var SIM_DATA = {
  lon: {
    name: "Cấp lớn trước, chia dần khối",
    frames: [
      { cur: -1, done: [], rows: [["Khối được cấp", "10.20.0.0/22, 1024 địa chỉ"], ["Đã cấp", "chưa có"], ["Phần còn trống", "10.20.0.0/22"]], msg: "Phòng IT tập đoàn cấp khối 10.20.0.0/22. Năm yêu cầu đã sắp từ lớn đến nhỏ; Minh cấp lần lượt từ HN-NV." },
      { cur: 0, done: [], ok: [0], rows: [["Khối đang chia", "10.20.0.0/22, thành 10.20.0.0/23 và 10.20.2.0/23"], ["Mạng vừa cấp", "HN-NV: 10.20.0.0/23"], ["Phần còn trống", "10.20.2.0/23"]], msg: "Chia đôi /22 thành hai /23. Nửa đầu 10.20.0.0/23 cấp cho HN-NV, nửa sau 10.20.2.0/23 để chia tiếp." },
      { cur: 1, done: [0], ok: [1], rows: [["Khối đang chia", "10.20.2.0/23, rồi nửa đầu 10.20.2.0/24"], ["Mạng vừa cấp", "DN-NV: 10.20.2.0/25"], ["Phần còn trống", "10.20.2.128/25, 10.20.3.0/24"]], msg: "Chia 10.20.2.0/23 thành hai /24, rồi chia 10.20.2.0/24 thành hai /25. Nửa đầu 10.20.2.0/25 cấp cho DN-NV." },
      { cur: 2, done: [0, 1], ok: [2], rows: [["Khối đang chia", "10.20.2.128/25"], ["Mạng vừa cấp", "DN-WIFI: 10.20.2.128/26"], ["Phần còn trống", "10.20.2.192/26, 10.20.3.0/24"]], msg: "Chia 10.20.2.128/25 thành hai /26. Nửa đầu 10.20.2.128/26 cấp cho DN-WIFI, bắt đầu đúng ở địa chỉ trống kế tiếp." },
      { cur: 3, done: [0, 1, 2], ok: [3], rows: [["Khối đang chia", "10.20.2.192/26"], ["Mạng vừa cấp", "HN-SRV: 10.20.2.192/27"], ["Phần còn trống", "10.20.2.224/27, 10.20.3.0/24"]], msg: "Chia 10.20.2.192/26 thành hai /27. Nửa đầu 10.20.2.192/27 cấp cho HN-SRV." },
      { cur: 4, done: [0, 1, 2, 3], ok: [4, 5], rows: [["Khối đang chia", "10.20.2.224/27, chia đôi ba lần tới /30"], ["Mạng vừa cấp", "WAN: 10.20.2.224/30"], ["Phần còn trống (dự phòng)", "10.20.2.228/30, 10.20.2.232/29, 10.20.2.240/28, 10.20.3.0/24"], ["Kiểm tra", "740 đã cấp + 284 dự phòng = 1024"]], msg: "Chia 10.20.2.224/27 thành /28, /29, rồi /30. Nửa đầu 10.20.2.224/30 cấp cho WAN. Bốn nửa sau còn lại là phần dự phòng, cộng đủ 1024 địa chỉ." }
    ]
  },
  nho: {
    name: "Cấp nhỏ trước: địa chỉ bị chồng",
    frames: [
      { cur: -1, done: [], rows: [["Khối được cấp", "10.20.0.0/22"], ["Thứ tự Minh dùng", "nhỏ trước: WAN, HN-SRV, ..."], ["Cách đặt", "mỗi mạng ở địa chỉ trống kế tiếp"]], msg: "Giả sử Minh cấp mạng nhỏ trước và đặt mỗi mạng ngay sau mạng vừa cấp, không kiểm tra ranh giới khối." },
      { cur: 4, done: [], ok: [4], rows: [["Mạng vừa cấp", "WAN: 10.20.0.0/30"], ["Dải địa chỉ", "10.20.0.0 – 10.20.0.3"], ["Địa chỉ trống kế tiếp", "10.20.0.4"]], msg: "WAN nhận 10.20.0.0/30, gồm 4 địa chỉ từ 10.20.0.0 đến 10.20.0.3. Mạng này đúng." },
      { cur: 3, done: [], fail: [3, 4], rows: [["Minh ghi", "HN-SRV: 10.20.0.4/27"], ["Mạng thật theo /27", "10.20.0.0/27, tức 10.20.0.0 – 10.20.0.31"], ["Kết quả", "chồng lên WAN 10.20.0.0/30"]], msg: "Mạng /27 có 32 địa chỉ, phải bắt đầu ở bội của 32. Với prefix /27, địa chỉ 10.20.0.4 thuộc mạng 10.20.0.0/27, chồng lên WAN." },
      { cur: 3, done: [4], ok: [3], rows: [["Nếu nhảy tới ranh giới", "HN-SRV: 10.20.0.32/27"], ["Lỗ trống xen giữa", "10.20.0.4 – 10.20.0.31"], ["Mạng /23 cho HN-NV", "không bắt đầu được ở 10.20.0.x hay 10.20.1.x"]], msg: "Nhảy tới 10.20.0.32/27 thì hết chồng nhưng để lại lỗ trống, và HN-NV /23 phải đi tận 10.20.2.0/23. Khối bị chia vụn." },
      { cur: -1, done: [3, 4], rows: [["Cách sửa", "sắp lại từ lớn đến nhỏ"], ["Cấp đầu tiên", "HN-NV: 10.20.0.0/23"], ["Lý do", "địa chỉ trống kế tiếp luôn nằm đúng ranh giới cho mạng nhỏ hơn"]], msg: "Cấp lớn trước thì mỗi mạng bắt đầu đúng ở địa chỉ trống kế tiếp, không chồng và không có lỗ xen giữa. Chọn tình huống đầu để xem đủ năm bước." }
    ]
  },
  cong: {
    name: "Gán địa chỉ cổng router và mask",
    frames: [
      { cur: 0, done: [], ok: [0], rows: [["Mạng", "HN-NV 10.20.0.0/23"], ["Mask", "255.255.254.0"], ["Cổng R-01 g0/1", "10.20.0.1, địa chỉ khả dụng đầu tiên"], ["Broadcast", "10.20.1.255"]], msg: "Cổng router nhận địa chỉ khả dụng đầu tiên. Với /23, octet ba của mask là 11111110 = 254." },
      { cur: 1, done: [0], ok: [1], rows: [["Mạng", "DN-NV 10.20.2.0/25"], ["Mask", "255.255.255.128"], ["Cổng R-02 g0/1", "10.20.2.1"], ["Broadcast", "10.20.2.127"]], msg: "DN-NV ở Đà Nẵng nên cổng nằm trên R-02. Mask /25 có octet bốn là 10000000 = 128." },
      { cur: 2, done: [0, 1], ok: [2], rows: [["Mạng", "DN-WIFI 10.20.2.128/26"], ["Mask", "255.255.255.192"], ["Cổng R-02 g0/2", "10.20.2.129"], ["Broadcast", "10.20.2.191"]], msg: "Địa chỉ mạng là 10.20.2.128 nên địa chỉ khả dụng đầu tiên là 10.20.2.129, không phải 10.20.2.1." },
      { cur: 3, done: [0, 1, 2], ok: [3], rows: [["Mạng", "HN-SRV 10.20.2.192/27"], ["Mask", "255.255.255.224"], ["Cổng R-01 g0/2", "10.20.2.193"], ["Broadcast", "10.20.2.223"]], msg: "HN-SRV ở Hà Nội, cổng g0/2 của R-01 nhận 10.20.2.193 với mask 255.255.255.224." },
      { cur: 4, done: [0, 1, 2, 3], ok: [4], rows: [["Mạng", "WAN 10.20.2.224/30"], ["Mask", "255.255.255.252"], ["R-01 g0/0 và R-02 g0/0", "10.20.2.225 và 10.20.2.226"], ["Broadcast", "10.20.2.227"]], msg: "Mạng /30 chỉ có hai địa chỉ khả dụng, vừa đủ cho hai đầu đường WAN giữa R-01 và R-02." }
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
