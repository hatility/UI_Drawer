// 기기에 맞는 화면으로: 휴대폰 · 태블릿은 /m/, PC 는 /. 주소의 # 뒤는 두 화면이 똑같이 써서 보던 곳이 그대로 열려요.
// (CSP 때문에 페이지 안에 못 적고, 큰 묶음을 받기 전에 옮기려고 따로 둔 작은 파일이에요)
(function () {
  var m = /^\/m(\/|$)/.test(location.pathname), pick = null
  try { pick = sessionStorage.getItem('ui-drawer-screen') || localStorage.getItem('ui-drawer-screen') } catch (e) { /* 저장이 막힌 브라우저 */ }
  var touch = matchMedia('(pointer: coarse)').matches
  // PC 에서 /m 을 직접 적어 연 사람은 구경하러 온 것이라 이 탭에서는 그대로 둬요
  if (m && !touch && !pick && !/^#\/./.test(location.hash)) { pick = 'm'; try { sessionStorage.setItem('ui-drawer-screen', 'm') } catch (e) { /* 이번만 */ } }
  var want = pick ? pick === 'm' : touch
  if (want !== m || location.pathname === '/m') location.replace((want ? '/m/' : '/') + location.search + location.hash)
})()
