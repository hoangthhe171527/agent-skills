// Fixture kiem-token: màu trong file logo là tài sản thương hiệu → không báo (thử thật 27/11: 9 báo nhầm).
const PRIMARY_BLUE = "#0159DB";
const ORBIT_BLUE = "#2DABFF";
export function BrandMark() {
  return <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill={PRIMARY_BLUE} stroke={ORBIT_BLUE} /></svg>;
}
