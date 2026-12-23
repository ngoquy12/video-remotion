/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "SRV-01 gửi tệp báo giá cho PC-01 (mỗi segment đầy 1460 byte)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "SRV-01", sub: "bên gửi, 10.20.2.200" },
  { label: "Đường mạng", sub: "qua SW-01 và R-01" },
  { label: "Bộ đệm PC-01", sub: "chứa tối đa 5840 byte" },
  { label: "Ứng dụng PC-01", sub: "đọc dữ liệu từ bộ đệm" }
];
var SIM_DATA = {
  normal: {
    name: "Ứng dụng đọc kịp: window giữ 5840",
    frames: [
      { cur: -1, done: [], rows: [["Kết nối TCP", "đã bắt tay ba bước"], ["Window PC-01 báo", "5840 byte"], ["Bộ đệm PC-01", "trống 5840 / 5840 byte"]], msg: "PC-01 và SRV-01 đã bắt tay ba bước. PC-01 báo window 5840 byte, tức SRV-01 được gửi 4 segment đầy trước khi chờ ACK." },
      { cur: 0, done: [], rows: [["SRV-01 gửi", "SEQ 8001, 9461, 10921, 12381"], ["Đã gửi, chưa được xác nhận", "5840 byte (4 segment)"], ["Được gửi thêm", "0 byte, phải chờ ACK"]], msg: "SRV-01 gửi liền 4 segment, mỗi segment 1460 byte. Tổng chưa được xác nhận đã bằng window nên SRV-01 dừng chờ ACK." },
      { cur: 2, done: [0, 1], rows: [["Bộ đệm PC-01", "nhận 4 segment, dùng 5840 / 5840 byte"], ["Byte tiếp theo đang chờ", "13841"]], msg: "Bốn segment qua đường mạng, vào bộ đệm của PC-01 đủ và đúng thứ tự." },
      { cur: 3, done: [0, 1, 2], rows: [["Ứng dụng đọc", "5840 byte"], ["Bộ đệm PC-01", "trống 5840 / 5840 byte"]], msg: "Ứng dụng trên PC-01 đọc kịp toàn bộ dữ liệu, bộ đệm trống trở lại." },
      { cur: -1, done: [1, 2, 3], ok: [0], rows: [["PC-01 trả", "ACK = 13841, window = 5840"], ["SRV-01 được gửi tiếp", "4 segment đầy, từ SEQ 13841"]], msg: "PC-01 trả ACK = 13841 kèm window 5840. SRV-01 tiếp tục gửi 4 segment. Bên nhận kịp đọc thì tốc độ gửi giữ nguyên." }
    ]
  },
  slow: {
    name: "Ứng dụng đọc chậm: window giảm về 0",
    frames: [
      { cur: 0, done: [], rows: [["Window PC-01 báo", "5840 byte"], ["SRV-01 gửi", "SEQ 8001, 9461, 10921, 12381"], ["Đã gửi, chưa được xác nhận", "5840 byte (4 segment)"]], msg: "Chị Lan mở thêm nhiều ứng dụng, PC-01 xử lý chậm. SRV-01 vẫn gửi 4 segment theo window 5840." },
      { cur: 2, done: [0, 1], rows: [["Ứng dụng đọc", "chỉ 2920 byte"], ["Bộ đệm PC-01", "còn giữ 2920, trống 2920 byte"], ["PC-01 trả", "ACK = 13841, window = 2920"]], msg: "Ứng dụng chỉ đọc được 2 segment, 2 segment còn nằm trong bộ đệm. PC-01 xác nhận đủ dữ liệu nhưng báo window chỉ còn 2920." },
      { cur: 0, done: [2], rows: [["SRV-01 gửi", "SEQ 13841, 15301"], ["Đã gửi, chưa được xác nhận", "2920 byte (2 segment)"]], msg: "SRV-01 tự chậm lại: chỉ gửi 2 segment rồi chờ, vì PC-01 chỉ còn chỗ cho 2920 byte." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["Bộ đệm PC-01", "đầy 5840 / 5840 byte"], ["PC-01 trả", "ACK = 16761, window = 0"], ["SRV-01", "dừng gửi"]], msg: "Ứng dụng chưa đọc thêm, bộ đệm đầy. PC-01 báo window 0 và SRV-01 dừng gửi. Kết nối vẫn còn, chỉ là đang chờ." },
      { cur: 3, done: [2], rows: [["Ứng dụng đọc", "4380 byte"], ["Bộ đệm PC-01", "còn giữ 1460, trống 4380 byte"], ["PC-01 báo", "window = 4380"]], msg: "Ứng dụng đọc tiếp 4380 byte, bộ đệm có chỗ trống. PC-01 báo window mới là 4380." },
      { cur: -1, done: [1, 2, 3], ok: [0], rows: [["SRV-01 được gửi tiếp", "3 segment đầy (4380 = 3 × 1460)"], ["Dữ liệu bị bỏ do tràn bộ đệm", "không có"]], msg: "SRV-01 gửi tiếp 3 segment. Nhờ window, SRV-01 không đẩy dữ liệu nhanh hơn PC-01 kịp nhận, nên không byte nào bị bỏ vì tràn bộ đệm." }
    ]
  },
  loss: {
    name: "Một segment mất do mạng nghẽn",
    frames: [
      { cur: 0, done: [], rows: [["Window PC-01 báo", "5840 byte"], ["SRV-01 gửi", "SEQ 8001 và SEQ 9461, mỗi segment 1460 byte"]], msg: "SRV-01 gửi hai segment đầu của tệp báo giá lúc mạng đang nghẽn." },
      { cur: -1, done: [0], fail: [1], rows: [["SEQ 8001", "tới PC-01"], ["SEQ 9461", "mất trên đường mạng"]], msg: "Segment SEQ 9461 bị mất ở đoạn mạng nghẽn, PC-01 không nhận được." },
      { cur: 2, done: [0, 1], rows: [["PC-01 nhận", "chỉ SEQ 8001"], ["PC-01 trả", "ACK = 9461, window = 5840"], ["Ý nghĩa", "đã đủ tới byte 9460, đang chờ byte 9461"]], msg: "PC-01 xác nhận ACK = 9461: nó vẫn đang chờ byte 9461, không xác nhận phần bị mất." },
      { cur: 0, done: [2], rows: [["SRV-01", "hết thời gian chờ, chưa có ACK cho SEQ 9461"], ["SRV-01 gửi lại", "SEQ 9461, 1460 byte"]], msg: "Hết thời gian chờ mà segment SEQ 9461 chưa được xác nhận, SRV-01 gửi lại đúng segment đó. Mất gói liên tục thì SRV-01 còn tự giảm lượng gửi vì coi là mạng nghẽn." },
      { cur: -1, done: [0, 1, 3], ok: [2], rows: [["PC-01 nhận", "SEQ 9461"], ["PC-01 trả", "ACK = 10921"], ["Tệp báo giá", "đủ từng byte, chậm hơn một chút"]], msg: "Lần gửi lại tới nơi, PC-01 trả ACK = 10921. Tệp tới đủ; chị Lan chỉ thấy tải chậm hơn, không thấy tệp thiếu." }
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
