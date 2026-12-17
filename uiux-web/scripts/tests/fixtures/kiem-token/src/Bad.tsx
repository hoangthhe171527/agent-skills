// Fixture kiem-token: MỖI dòng có đúng một phát hiện (số dòng ghi trong expected.json).
export function Bad() {
  return (
    <div>
      <p style={{ color: "#1d5fd1" }}>mau-tho (hex trong style)</p>
      <p className="bg-[#ffffff]">tw-mau-tuy-y</p>
      <p className="text-[13px]">tw-co-tuy-y</p>
      <h2 className="text-[clamp(1.125rem,1.45vw,1.375rem)]">tw-co-tuy-y dạng hàm</h2>
      <div className="z-[60]">tw-z-tuy-y</div>
      <span className="text-rose-600">tw-mau-bang</span>
      <div className="transition-all">transition-all</div>
      <button className="rounded outline-none">outline-none trơn</button>
      <Button variant="primary">Xoá đơn</Button>
    </div>
  );
}
