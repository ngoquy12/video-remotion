/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "R-01 và ba tuyến trong bảng định tuyến (sau khi gán địa chỉ)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "R-01", sub: "đọc IP đích" },
  { label: "10.20.0.0/23", sub: "ra g0/1, HN-NV" },
  { label: "10.20.2.192/27", sub: "ra g0/2, HN-SRV" },
  { label: "10.20.2.224/30", sub: "ra g0/0, WAN" },
  { label: "Hủy gói", sub: "không tuyến nào khớp" }
];
var SIM_DATA = {
  srv: {
    name: "Gói tới 10.20.2.200 (máy chủ HN-SRV)",
    frames: [
      { cur: -1, done: [], rows: [["Bảng của R-01", "3 tuyến C"], ["Gói tin", "nguồn 10.20.0.10, đích 10.20.2.200"], ["Cổng vào", "g0/1"]], msg: "Máy 10.20.0.10 ở HN-NV gửi gói tới máy chủ 10.20.2.200. Gói đi vào R-01 ở cổng g0/1." },
      { cur: 0, done: [], rows: [["IP đích đọc được", "10.20.2.200"], ["Việc tiếp theo", "so với từng tuyến"]], msg: "R-01 bóc gói và đọc địa chỉ IP đích 10.20.2.200." },
      { cur: 1, done: [0], rows: [["Tuyến 10.20.0.0/23", "dải 10.20.0.0 đến 10.20.1.255"], ["10.20.2.200 nằm trong?", "không"]], msg: "Tuyến đầu tiên có dải 10.20.0.0 đến 10.20.1.255. IP đích không nằm trong dải này." },
      { cur: -1, done: [0, 1], ok: [2], rows: [["Tuyến 10.20.2.192/27", "dải 10.20.2.192 đến 10.20.2.223"], ["10.20.2.200 nằm trong?", "có"], ["Cổng ra", "g0/2"]], msg: "Tuyến 10.20.2.192/27 chứa 10.20.2.200. R-01 chuyển tiếp gói ra cổng g0/2, tới mạng HN-SRV." }
    ]
  },
  dn: {
    name: "Gói tới 10.20.2.10 (máy DN-NV ở Đà Nẵng)",
    frames: [
      { cur: -1, done: [], rows: [["Bảng của R-01", "3 tuyến C"], ["Gói tin", "nguồn 10.20.0.10, đích 10.20.2.10"], ["Cổng vào", "g0/1"]], msg: "Máy 10.20.0.10 gửi báo giá tới máy 10.20.2.10 ở DN-NV. Gói đi vào R-01 ở cổng g0/1." },
      { cur: 0, done: [], rows: [["IP đích đọc được", "10.20.2.10"], ["Việc tiếp theo", "so với từng tuyến"]], msg: "R-01 đọc địa chỉ IP đích 10.20.2.10." },
      { cur: 1, done: [0], rows: [["Tuyến 10.20.0.0/23", "dải 10.20.0.0 đến 10.20.1.255"], ["10.20.2.10 nằm trong?", "không"]], msg: "Octet thứ ba là 2, nằm ngoài dải 10.20.0.x đến 10.20.1.x của tuyến đầu." },
      { cur: 2, done: [0, 1], rows: [["Tuyến 10.20.2.192/27", "dải 10.20.2.192 đến 10.20.2.223"], ["10.20.2.10 nằm trong?", "không"]], msg: "Cùng bắt đầu bằng 10.20.2 nhưng 10.20.2.10 nhỏ hơn 10.20.2.192, nên không khớp." },
      { cur: 3, done: [0, 1, 2], rows: [["Tuyến 10.20.2.224/30", "dải 10.20.2.224 đến 10.20.2.227"], ["10.20.2.10 nằm trong?", "không"]], msg: "Tuyến cuối cùng chỉ có bốn địa chỉ từ .224 đến .227, cũng không chứa 10.20.2.10." },
      { cur: -1, done: [0, 1, 2, 3], fail: [4], rows: [["Tuyến khớp", "không có"], ["Kết quả", "hủy gói"], ["Máy gửi thấy", "không có phản hồi"]], msg: "Không tuyến nào khớp nên R-01 hủy gói. Đây là lý do báo giá không tới Đà Nẵng: bảng chưa có tuyến tới 10.20.2.0/25." }
    ]
  },
  wan: {
    name: "Gói tới 10.20.2.226 (cổng WAN của R-02)",
    frames: [
      { cur: -1, done: [], rows: [["Bảng của R-01", "3 tuyến C"], ["Gói tin", "nguồn 10.20.0.10, đích 10.20.2.226"], ["Cổng vào", "g0/1"]], msg: "Minh thử gửi gói từ máy 10.20.0.10 tới địa chỉ 10.20.2.226, cổng g0/0 của R-02 ở đầu kia đường WAN." },
      { cur: 0, done: [], rows: [["IP đích đọc được", "10.20.2.226"]], msg: "R-01 đọc địa chỉ IP đích 10.20.2.226." },
      { cur: 2, done: [0, 1], rows: [["10.20.0.0/23", "không chứa 10.20.2.226"], ["10.20.2.192/27", "không chứa, dải dừng ở .223"]], msg: "Hai tuyến đầu không khớp: 10.20.2.226 lớn hơn .223, vượt khỏi dải của HN-SRV." },
      { cur: -1, done: [0, 1, 2], ok: [3], rows: [["Tuyến 10.20.2.224/30", "dải 10.20.2.224 đến 10.20.2.227"], ["10.20.2.226 nằm trong?", "có"], ["Cổng ra", "g0/0"]], msg: "Tuyến 10.20.2.224/30 chứa 10.20.2.226 nên R-01 chuyển gói ra g0/0, sang đường WAN tới R-02." }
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
