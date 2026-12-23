/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Tệp báo giá 4.000 byte từ PC-01 (A) tới PC-DN-01 (B), SEQ khởi đầu 200, MSS 1460 byte; giả định B xác nhận từng segment", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "A: PC-01", sub: "Hà Nội, bên gửi" },
  { label: "Segment 1", sub: "SEQ 200, 1460 byte" },
  { label: "Segment 2", sub: "SEQ 1660, 1460 byte" },
  { label: "Segment 3", sub: "SEQ 3120, 1080 byte" },
  { label: "B: PC-DN-01", sub: "Đà Nẵng, bên nhận" }
];
var SIM_DATA = {
  stable: {
    name: "Mạng ổn định: không mất segment",
    frames: [
      { cur: 0, done: [], rows: [["Tệp", "4.000 byte, byte 200 đến 4199"], ["Chia theo MSS", "1460 + 1460 + 1080"], ["Window của B", "4380 byte, đủ cho 3 segment"]], msg: "A chia tệp thành ba segment theo MSS 1460 byte. Window của B là 4380 byte nên A gửi được cả ba trước khi phải chờ xác nhận." },
      { cur: 1, done: [0], ok: [1], rows: [["Segment 1", "SEQ 200, byte 200 đến 1659, tới nơi"], ["B trả", "ACK = 200 + 1460 = 1660"]], msg: "Segment 1 tới B. B trả ACK = 1660: đã nhận đủ tới byte 1659, chờ byte 1660." },
      { cur: 2, done: [0], ok: [1, 2], rows: [["Segment 2", "SEQ 1660, byte 1660 đến 3119, tới nơi"], ["B trả", "ACK = 1660 + 1460 = 3120"]], msg: "Segment 2 tới B. B trả ACK = 3120." },
      { cur: 3, done: [0], ok: [1, 2, 3], rows: [["Segment 3", "SEQ 3120, byte 3120 đến 4199, tới nơi"], ["B trả", "ACK = 3120 + 1080 = 4200"]], msg: "Segment 3 tới B. B trả ACK = 4200." },
      { cur: -1, done: [0], ok: [1, 2, 3, 4], rows: [["ACK cuối", "4200 = 200 + 4.000"], ["Tệp ở Đà Nẵng", "đủ 4.000 byte"], ["Segment gửi lại", "không có"]], msg: "ACK cuối bằng 4200, đúng bằng SEQ khởi đầu cộng 4.000 byte: B đã nhận đủ tệp." }
    ]
  },
  lost3: {
    name: "Mất segment 3, A gửi lại",
    frames: [
      { cur: -1, done: [0], ok: [1, 2], rows: [["Segment 1", "tới nơi, B trả ACK = 1660"], ["Segment 2", "tới nơi, B trả ACK = 3120"]], msg: "Segment 1 và 2 tới nơi bình thường. ACK mới nhất A nhận được là 3120." },
      { cur: -1, done: [0], ok: [1, 2], fail: [3], rows: [["Segment 3", "SEQ 3120, mất trên đường"], ["ACK mới nhất ở A", "3120"], ["Byte 3120 đến 4199", "chưa được xác nhận"]], msg: "Segment 3 mất. B không nhận được gì nên không trả ACK = 4200; A vẫn chỉ biết B chờ byte 3120." },
      { cur: 0, done: [], ok: [1, 2], fail: [3], rows: [["A chờ", "hết thời gian chờ, chưa có ACK = 4200"], ["Quyết định", "gửi lại từ byte 3120"]], msg: "Hết thời gian chờ mà không có xác nhận cho byte 3120 đến 4199, A quyết định gửi lại segment 3." },
      { cur: 3, done: [0], ok: [1, 2, 3], rows: [["Segment 3 gửi lại", "SEQ 3120, 1080 byte, tới nơi"], ["B trả", "ACK = 4200"]], msg: "Segment 3 gửi lại với đúng SEQ 3120. B nhận và trả ACK = 4200." },
      { cur: -1, done: [0], ok: [1, 2, 3, 4], rows: [["Tệp ở Đà Nẵng", "đủ 4.000 byte"], ["Cái giá", "chậm hơn vì phải chờ rồi gửi lại"]], msg: "Tệp tới đủ, đổi lại thời gian gửi lâu hơn. Đây là khác biệt với UDP: TCP gửi lại, UDP không." }
    ]
  },
  lost2: {
    name: "Mất segment 2 ở giữa",
    frames: [
      { cur: 1, done: [0], ok: [1], rows: [["Segment 1", "SEQ 200, tới nơi"], ["B trả", "ACK = 1660"]], msg: "Segment 1 tới B, B trả ACK = 1660." },
      { cur: -1, done: [0], ok: [1], fail: [2], rows: [["Segment 2", "SEQ 1660, mất trên đường"], ["Byte 1660 đến 3119", "B chưa có"]], msg: "Segment 2 mất. B chưa có byte 1660 đến 3119." },
      { cur: 3, done: [0], ok: [1, 3], fail: [2], rows: [["Segment 3", "SEQ 3120, tới nơi"], ["B trả", "ACK = 1660, không phải 4200"], ["Segment 3 ở B", "giữ tạm chờ phần thiếu (giả định của mô phỏng)"]], msg: "Segment 3 tới nhưng B vẫn thiếu byte 1660. ACK là byte tiếp theo đang chờ, nên B vẫn trả ACK = 1660." },
      { cur: 2, done: [0], ok: [1, 2, 3], rows: [["ACK mới nhất ở A", "vẫn là 1660"], ["A chờ", "hết thời gian chờ, byte từ 1660 chưa được xác nhận"], ["A gửi lại", "segment SEQ 1660, 1460 byte, tới nơi"]], msg: "ACK vẫn dừng ở 1660 nên A biết phần từ byte 1660 chưa tới. Hết thời gian chờ, A gửi lại segment SEQ 1660." },
      { cur: -1, done: [0], ok: [1, 2, 3, 4], rows: [["B có đủ", "byte 200 đến 4199"], ["B trả", "ACK = 4200"], ["Tệp ở Đà Nẵng", "đủ 4.000 byte"]], msg: "Có segment 2, B ghép với segment 3 đang giữ và trả ACK = 4200. Tệp đủ, đúng thứ tự." }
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
