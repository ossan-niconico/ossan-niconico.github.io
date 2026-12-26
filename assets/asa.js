// 今の時刻の印と、古い表示のままの時のお知らせ（日本時間）
{
  const n = new Date(Date.now() + 9 * 36e5), m = document.querySelector('main[data-hi]');
  if (m) {
    const s = Date.parse(m.dataset.hi + 'T06:00:00Z'), t = n.getTime(), w = n.getUTCDay();
    if (t >= s && t < s + 25 * 36e5) document.querySelector(`[data-h="${n.getUTCHours()}"]`)?.classList.add('ima');
    if (t > s + 27 * 36e5 && w > 0 && w < 6) document.querySelector('.furui').hidden = false;
  }
}
