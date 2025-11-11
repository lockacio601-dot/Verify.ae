// Basic stub for verification flow (client-side).
// Replace with server verification later.
document.getElementById('verifyBtn')?.addEventListener('click', () => {
  const v = (document.getElementById('orderId') || {}).value || '';
  const trimmed = v.trim();
  if (!trimmed) { alert('Vui lòng nhập ID mua hàng'); return; }
  // Redirect to a placeholder result page with query param.
  const u = new URL('/verify.html', window.location.origin);
  u.searchParams.set('id', trimmed);
  window.location.href = u.toString();
});