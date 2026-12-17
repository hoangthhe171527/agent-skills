// Fixture kiem-token: KHÔNG được có phát hiện nào (báo nhầm đã gặp khi thử thật omni-flow 27/11).
export function Ok() {
  return (
    <div className="w-[130px] min-w-[180px] max-h-[90vh] size-[30px]">
      <button className="rounded outline-none focus-visible:ring-2 focus-visible:ring-ring">có vòng focus</button>
      <div role="dialog" tabIndex={-1} className="fixed inset-0 z-50 grid bg-background outline-none">khung lớp phủ</div>
      <div className="z-50 w-72 rounded-md border bg-popover p-4 shadow-md outline-none data-[state=open]:animate-in">popover</div>
      <p className="text-[var(--fs-sm)] bg-[var(--surface)] shadow-[0_0_0_3px_var(--accent)]">giá trị là token</p>
      <p style={{ color: "hsl(var(--primary))" }}>hsl(var(--x)) hợp lệ</p>
      <div className="grid-cols-[minmax(0,1fr)_auto] aria-[invalid=true]:border-destructive">lưới + aria</div>
      {/* <p className="text-[13px]">trong chú thích JSX: bỏ qua</p> */}
      <Button variant="destructive">Xoá đơn</Button>
    </div>
  );
}
