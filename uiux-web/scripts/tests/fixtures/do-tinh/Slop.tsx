// Fixture do-tinh (mã nguồn TSX): engine chỉ bắt mẫu slop dạng class (gradient-text, ai-color-palette);
// thẻ lồng thẻ, chữ 10px, outline-none, nhảy heading KHÔNG được bắt trên TSX — xem tests/README.
export function Slop() {
  return (
    <div className="rounded-xl border p-6 shadow-2xl">
      <div className="rounded-xl border p-6 shadow-2xl">
        <h1 className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">Doanh thu</h1>
        <h4 className="text-[10px]">nhảy heading + chữ 10px</h4>
      </div>
    </div>
  );
}
