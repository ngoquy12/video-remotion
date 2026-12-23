/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các bước chia khối 192.168.10.0/23", table: "Kết quả sau bước này" };
var SIM_NODES = [
  { label: "Khối ban đầu", sub: "192.168.10.0/23" },
  { label: "Bit mượn", sub: "k bit host" },
  { label: "Prefix mới", sub: "23 + k" },
  { label: "Số mạng con", sub: "2^k" },
  { label: "Danh sách", sub: "mạng, broadcast" }
];
var SIM_DATA = {
  "k1": {
    "name": "Mượn 1 bit: hai mạng /24",
    "frames": [
      {
        "cur": 0,
        "done": [],
        "rows": [
          [
            "Khối",
            "192.168.10.0/23"
          ],
          [
            "Phần host",
            "9 bit"
          ],
          [
            "Số host của cả khối",
            "2^9 - 2 = 510"
          ]
        ],
        "msg": "Khối 192.168.10.0/23 có 23 bit mạng và 9 bit host. Chị Hạnh muốn chia khối này thành nhiều mạng con."
      },
      {
        "cur": 1,
        "done": [
          0
        ],
        "rows": [
          [
            "Số bit mượn",
            "k = 1"
          ],
          [
            "Bit mượn",
            "bit 24"
          ],
          [
            "Phần host còn lại",
            "9 - 1 = 8 bit"
          ]
        ],
        "msg": "Mượn 1 bit đầu của phần host đưa sang phần mạng. Mỗi bit mượn làm phần host ngắn đi 1 bit."
      },
      {
        "cur": 2,
        "done": [
          0,
          1
        ],
        "rows": [
          [
            "Prefix mới",
            "23 + 1 = /24"
          ],
          [
            "Subnet mask",
            "255.255.255.0"
          ]
        ],
        "msg": "Prefix tăng thêm đúng số bit mượn, thành /24."
      },
      {
        "cur": 3,
        "done": [
          0,
          1,
          2
        ],
        "rows": [
          [
            "Số mạng con",
            "2^1 = 2"
          ],
          [
            "Các tổ hợp bit mượn",
            "0, 1"
          ],
          [
            "Số host mỗi mạng con",
            "2^8 - 2 = 254"
          ]
        ],
        "msg": "Mỗi tổ hợp của 1 bit mượn cho một mạng con, nên có 2 mạng con."
      },
      {
        "cur": -1,
        "done": [
          0,
          1,
          2,
          3
        ],
        "ok": [
          4
        ],
        "rows": [
          [
            "0: 192.168.10.0/24",
            "mạng 192.168.10.0, broadcast 192.168.10.255"
          ],
          [
            "1: 192.168.11.0/24",
            "mạng 192.168.11.0, broadcast 192.168.11.255"
          ]
        ],
        "msg": "Địa chỉ mạng có phần host toàn 0, broadcast có phần host toàn 1. Broadcast của mỗi mạng con bằng địa chỉ mạng con kế tiếp trừ 1."
      }
    ]
  },
  "k2": {
    "name": "Mượn 2 bit: bốn mạng /25",
    "frames": [
      {
        "cur": 0,
        "done": [],
        "rows": [
          [
            "Khối",
            "192.168.10.0/23"
          ],
          [
            "Phần host",
            "9 bit"
          ],
          [
            "Số host của cả khối",
            "2^9 - 2 = 510"
          ]
        ],
        "msg": "Khối 192.168.10.0/23 có 23 bit mạng và 9 bit host. Chị Hạnh muốn chia khối này thành nhiều mạng con."
      },
      {
        "cur": 1,
        "done": [
          0
        ],
        "rows": [
          [
            "Số bit mượn",
            "k = 2"
          ],
          [
            "Bit mượn",
            "bit 24, bit 25"
          ],
          [
            "Phần host còn lại",
            "9 - 2 = 7 bit"
          ]
        ],
        "msg": "Mượn 2 bit đầu của phần host đưa sang phần mạng. Mỗi bit mượn làm phần host ngắn đi 1 bit."
      },
      {
        "cur": 2,
        "done": [
          0,
          1
        ],
        "rows": [
          [
            "Prefix mới",
            "23 + 2 = /25"
          ],
          [
            "Subnet mask",
            "255.255.255.128"
          ]
        ],
        "msg": "Prefix tăng thêm đúng số bit mượn, thành /25."
      },
      {
        "cur": 3,
        "done": [
          0,
          1,
          2
        ],
        "rows": [
          [
            "Số mạng con",
            "2^2 = 4"
          ],
          [
            "Các tổ hợp bit mượn",
            "00, 01, 10, 11"
          ],
          [
            "Số host mỗi mạng con",
            "2^7 - 2 = 126"
          ]
        ],
        "msg": "Mỗi tổ hợp của 2 bit mượn cho một mạng con, nên có 4 mạng con."
      },
      {
        "cur": -1,
        "done": [
          0,
          1,
          2,
          3
        ],
        "ok": [
          4
        ],
        "rows": [
          [
            "00: 192.168.10.0/25",
            "mạng 192.168.10.0, broadcast 192.168.10.127"
          ],
          [
            "01: 192.168.10.128/25",
            "mạng 192.168.10.128, broadcast 192.168.10.255"
          ],
          [
            "10: 192.168.11.0/25",
            "mạng 192.168.11.0, broadcast 192.168.11.127"
          ],
          [
            "11: 192.168.11.128/25",
            "mạng 192.168.11.128, broadcast 192.168.11.255"
          ]
        ],
        "msg": "Địa chỉ mạng có phần host toàn 0, broadcast có phần host toàn 1. Broadcast của mỗi mạng con bằng địa chỉ mạng con kế tiếp trừ 1."
      }
    ]
  },
  "k3": {
    "name": "Mượn 3 bit: tám mạng /26",
    "frames": [
      {
        "cur": 0,
        "done": [],
        "rows": [
          [
            "Khối",
            "192.168.10.0/23"
          ],
          [
            "Phần host",
            "9 bit"
          ],
          [
            "Số host của cả khối",
            "2^9 - 2 = 510"
          ]
        ],
        "msg": "Khối 192.168.10.0/23 có 23 bit mạng và 9 bit host. Chị Hạnh muốn chia khối này thành nhiều mạng con."
      },
      {
        "cur": 1,
        "done": [
          0
        ],
        "rows": [
          [
            "Số bit mượn",
            "k = 3"
          ],
          [
            "Bit mượn",
            "bit 24, bit 25, bit 26"
          ],
          [
            "Phần host còn lại",
            "9 - 3 = 6 bit"
          ]
        ],
        "msg": "Mượn 3 bit đầu của phần host đưa sang phần mạng. Mỗi bit mượn làm phần host ngắn đi 1 bit."
      },
      {
        "cur": 2,
        "done": [
          0,
          1
        ],
        "rows": [
          [
            "Prefix mới",
            "23 + 3 = /26"
          ],
          [
            "Subnet mask",
            "255.255.255.192"
          ]
        ],
        "msg": "Prefix tăng thêm đúng số bit mượn, thành /26."
      },
      {
        "cur": 3,
        "done": [
          0,
          1,
          2
        ],
        "rows": [
          [
            "Số mạng con",
            "2^3 = 8"
          ],
          [
            "Các tổ hợp bit mượn",
            "000, 001, 010, 011, 100, 101, 110, 111"
          ],
          [
            "Số host mỗi mạng con",
            "2^6 - 2 = 62"
          ]
        ],
        "msg": "Mỗi tổ hợp của 3 bit mượn cho một mạng con, nên có 8 mạng con."
      },
      {
        "cur": 4,
        "done": [
          0,
          1,
          2,
          3
        ],
        "rows": [
          [
            "000: 192.168.10.0/26",
            "mạng 192.168.10.0, broadcast 192.168.10.63"
          ],
          [
            "001: 192.168.10.64/26",
            "mạng 192.168.10.64, broadcast 192.168.10.127"
          ],
          [
            "010: 192.168.10.128/26",
            "mạng 192.168.10.128, broadcast 192.168.10.191"
          ],
          [
            "011: 192.168.10.192/26",
            "mạng 192.168.10.192, broadcast 192.168.10.255"
          ]
        ],
        "msg": "Bốn mạng con đầu nằm trong 192.168.10.x. Địa chỉ mạng có phần host toàn 0, broadcast có phần host toàn 1."
      },
      {
        "cur": -1,
        "done": [
          0,
          1,
          2,
          3
        ],
        "ok": [
          4
        ],
        "rows": [
          [
            "100: 192.168.11.0/26",
            "mạng 192.168.11.0, broadcast 192.168.11.63"
          ],
          [
            "101: 192.168.11.64/26",
            "mạng 192.168.11.64, broadcast 192.168.11.127"
          ],
          [
            "110: 192.168.11.128/26",
            "mạng 192.168.11.128, broadcast 192.168.11.191"
          ],
          [
            "111: 192.168.11.192/26",
            "mạng 192.168.11.192, broadcast 192.168.11.255"
          ]
        ],
        "msg": "Bốn mạng con sau nằm trong 192.168.11.x. Mỗi mạng /26 có 62 host, vừa đủ cho phòng 50 người với 12 địa chỉ thừa."
      }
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
