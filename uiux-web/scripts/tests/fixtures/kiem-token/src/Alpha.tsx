// Fixture kiem-token chu-alpha (06 §4): dòng 4, 5 phải bị bắt; các dòng còn lại KHÔNG.
export function Alpha() {
  return (<div>
      <p className="text-sm text-muted-foreground/80">chu-alpha: alpha trên token chữ</p>
      <span className="text-sm opacity-70">chu-alpha: opacity trên phần tử có chữ</span>
      <p className="text-sm/6 text-muted-foreground">text-sm/6 là cỡ / line-height, không phải alpha</p>
      <button className="text-sm disabled:opacity-50 disabled:text-foreground/50">vô hiệu được miễn</button>
      <div className="bg-primary/10 text-foreground">alpha trên nền, không trên chữ</div>
      <svg className="opacity-0 group-hover:opacity-100" />
      <div className="opacity-60">không có class text-: không đoán được là chữ</div>
    </div>
  );
}
