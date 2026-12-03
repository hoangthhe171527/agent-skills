// uiux-web: giả lập trạng thái dữ liệu bằng chặn request API qua CDP (Fetch domain) — để chụp đủ "tải · trống · lỗi ·
// không quyền" (11 §4b) trên app đang chạy mà không sửa code. Thử thật 27/11: không có cách này thì rà soát trang thật
// luôn kết thúc ở "CHỤP LẠI" vì thiếu ảnh trạng thái.
//   tai         giữ mọi response API (trang đứng ở khung xương / spinner) — chụp sau ~1,5 s
//   trong       trả 200 + body rỗng (mặc định {"data":[],"meta":{"total":0}} — đổi bằng --rong-json)
//   loi         trả 500 + {"message":"Lỗi máy chủ (giả lập)"}
//   khong-quyen trả 403 + {"message":"Bạn không có quyền (giả lập)"}
// Chỉ chặn request khớp mẫu --api (mặc định "*/api/*"); request đăng nhập / làm mới token (khớp /auth|login|token|refresh|me/)
// được cho qua để phiên không bị đá ra.
export const TRANG_THAI = ['tai', 'trong', 'loi', 'khong-quyen'];

export async function giaLap(browser, page, { trangThai, api = '*/api/*', rongJson = '{"data":[],"meta":{"total":0}}', choQua = /\/(auth|login|logout|token|refresh|me|session|csrf|identity\/me|tenants?\/current)\b/i } = {}) {
  if (!trangThai) return;
  await page.send('Fetch.enable', { patterns: [{ urlPattern: api, requestStage: 'Request' }] });
  const held = [];
  page.giaLapHeld = held;
  browser.on(page.sessionId, 'Fetch.requestPaused', async (e) => {
    const { requestId, request } = e;
    const tiep = () => page.send('Fetch.continueRequest', { requestId }).catch(() => {});
    if (choQua.test(request.url) || request.method === 'OPTIONS') return tiep();
    const tra = (status, body) => page.send('Fetch.fulfillRequest', {
      requestId, responseCode: status,
      responseHeaders: [{ name: 'Content-Type', value: 'application/json; charset=utf-8' }, { name: 'Access-Control-Allow-Origin', value: '*' }],
      body: Buffer.from(body, 'utf8').toString('base64'),
    }).catch(() => {});
    if (trangThai === 'tai') { held.push(requestId); return; } // giữ, không trả
    if (request.method !== 'GET') return tiep();
    if (trangThai === 'trong') return tra(200, rongJson);
    if (trangThai === 'loi') return tra(500, JSON.stringify({ message: 'Lỗi máy chủ (giả lập)' }));
    if (trangThai === 'khong-quyen') return tra(403, JSON.stringify({ message: 'Bạn không có quyền (giả lập)' }));
    return tiep();
  });
}
