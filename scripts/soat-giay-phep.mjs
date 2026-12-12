#!/usr/bin/env node
// Soát giấy phép và tài sản cấm trong các tệp git đang theo dõi.
// Cách dùng:
//   node scripts/soat-giay-phep.mjs            chế độ chặn: có vi phạm thì thoát mã 1
//   node scripts/soat-giay-phep.mjs --bao-cao  chỉ liệt kê, luôn thoát mã 0 (dùng khi kiểm kê)
//   node scripts/soat-giay-phep.mjs --json     in kết quả dạng JSON
// Ngoại lệ: mỗi dòng trong .soat-giay-phep-bo-qua là một tiền tố đường dẫn được bỏ qua.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';

const args = new Set(process.argv.slice(2));
const baoCao = args.has('--bao-cao');
const json = args.has('--json');

const LUAT = [
  { ten: 'goi-do-hoa-goc', mau: /@pillage-first\/graphics/, moTa: 'Gói đồ hoạ gốc bị cấm trong fork' },
  { ten: 'script-inject-graphics', mau: /inject-graphics/, moTa: 'Script chèn đồ hoạ gốc' },
  { ten: 'ten-travian', mau: /\btravian\b/i, moTa: 'Tên thương hiệu Travian' },
  { ten: 'ten-natar', mau: /\bnatars?\b/i, moTa: 'Phe Natars của Travian' },
];

// Tệp được phép nhắc các tên trên (giấy phép, tài liệu quy trình, chính script này).
const BO_QUA_MAC_DINH = [
  'LICENSE',
  'NOTICE',
  'AGENTS.md',
  '.agents/',
  '.github/ISSUE_TEMPLATE/',
  '.github/pull_request_template.md',
  'scripts/soat-giay-phep.mjs',
  'assets/NGUON-TAI-SAN.md',
  'docs/adr/',
];

const DUOI_NHI_PHAN = /\.(png|jpe?g|gif|webp|avif|ico|mp3|ogg|wav|woff2?|ttf|otf|wasm|zip|gz|db|sqlite)$/i;
const DUOI_TAI_SAN = /\.(png|jpe?g|gif|webp|avif|svg|ico|mp3|ogg|wav|woff2?|ttf|otf)$/i;
const TOI_DA_BYTE = 2_000_000;

const boQua = [...BO_QUA_MAC_DINH];
if (existsSync('.soat-giay-phep-bo-qua')) {
  for (const dong of readFileSync('.soat-giay-phep-bo-qua', 'utf8').split(/\r?\n/)) {
    const d = dong.trim();
    if (d && !d.startsWith('#')) boQua.push(d);
  }
}
const biBoQua = (p) => boQua.some((t) => p === t || p.startsWith(t));

const tep = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
  .split('\0')
  .filter(Boolean);

const viPham = [];
const taiSan = [];

for (const p of tep) {
  if (DUOI_TAI_SAN.test(p)) taiSan.push(p);
  if (biBoQua(p)) continue;
  // Tên tệp cũng tính.
  for (const l of LUAT) if (l.mau.test(p)) viPham.push({ luat: l.ten, tep: p, dong: 0, trich: '(tên tệp)' });
  if (DUOI_NHI_PHAN.test(p)) continue;
  let st;
  try { st = statSync(p); } catch { continue; }
  if (!st.isFile() || st.size > TOI_DA_BYTE) continue;
  const noiDung = readFileSync(p, 'utf8');
  const dong = noiDung.split(/\r?\n/);
  dong.forEach((d, i) => {
    for (const l of LUAT) {
      if (l.mau.test(d)) viPham.push({ luat: l.ten, tep: p, dong: i + 1, trich: d.trim().slice(0, 160) });
    }
  });
}

// Tài sản chưa ghi nguồn.
let chuaGhiNguon = [];
if (existsSync('assets/NGUON-TAI-SAN.md')) {
  const nguon = readFileSync('assets/NGUON-TAI-SAN.md', 'utf8');
  chuaGhiNguon = taiSan.filter((p) => !nguon.includes(p.split('/').pop()));
}

if (json) {
  console.log(JSON.stringify({ viPham, tongTaiSan: taiSan.length, chuaGhiNguon }, null, 2));
} else {
  const theoLuat = new Map();
  for (const v of viPham) theoLuat.set(v.luat, (theoLuat.get(v.luat) ?? 0) + 1);
  console.log(`Soát giấy phép: ${tep.length} tệp, ${viPham.length} vi phạm, ${taiSan.length} tệp tài sản, ${chuaGhiNguon.length} tài sản chưa ghi nguồn.`);
  for (const l of LUAT) console.log(`  ${l.ten}: ${theoLuat.get(l.ten) ?? 0} (${l.moTa})`);
  for (const v of viPham.slice(0, 200)) console.log(`  ${v.tep}:${v.dong}  [${v.luat}]  ${v.trich}`);
  if (viPham.length > 200) console.log(`  ... và ${viPham.length - 200} vi phạm khác (dùng --json để xem hết)`);
  if (chuaGhiNguon.length) {
    console.log('Tài sản chưa ghi vào assets/NGUON-TAI-SAN.md (cảnh báo, chưa chặn):');
    for (const p of chuaGhiNguon.slice(0, 100)) console.log(`  ${p}`);
  }
}

if (!baoCao && viPham.length > 0) process.exit(1);
