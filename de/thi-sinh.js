/* Ô họ tên, lớp dùng chung cho mọi trang Làm bài: lời nhắc, nhớ tên của lần trước, sửa cách viết cho thống nhất để cô theo dõi được sự tiến bộ. */
window.THI_SINH=(function(){
  var KHOA='thi-sinh';
  function doc(){try{return JSON.parse(localStorage.getItem(KHOA)||'null')}catch(e){return null}}
  function gon(x){return x.normalize('NFC').replace(/\s+/g,' ').trim()}
  function ten(x){return gon(x).toLowerCase().replace(/(^|\s)\S/g,function(c){return c.toUpperCase()})}
  function lop(x){return x.normalize('NFC').toUpperCase().replace(/LỚP|LOP/g,'').replace(/[^0-9A-ZÀ-Ỹ]/g,'')}
  function tao(t,x){var e=document.createElement(t);e.textContent=x;return e}
  function nhac(o,x){var s=tao('span',x);s.style.cssText='display:block;font-weight:400;font-size:.88rem;color:#4b5a60;margin-top:3px';o.after(s)}
  /* gọi ngay sau khi dựng biểu mẫu, trước khi trang gắn việc "Bắt đầu làm bài" */
  function gan(f){
    var t=f.elements.ten,l=f.elements.lop,cu=doc();
    t.placeholder='Nguyễn Văn An';l.placeholder='12A1';
    nhac(t,'Ghi đủ họ tên, có dấu. Lần nào cũng ghi giống nhau để cô theo dõi được sự tiến bộ của em.');
    nhac(l,'Ghi như trường đặt, ví dụ 12A1. Trong lớp có bạn trùng cả họ tên thì em ghi thêm số thứ tự sau tên, ví dụ: Nguyễn Văn An 15.');
    if(cu){t.value=cu.ten;l.value=cu.lop;var p=tao('p','Máy nhớ tên lần trước: '+cu.ten+', lớp '+cu.lop+'. '),b=tao('button','Không phải em, nhập lại');b.type='button';
      b.style.cssText='font:inherit;font-weight:600;color:#245B8F;background:#fff;border:1.5px solid #245B8F;border-radius:8px;padding:4px 12px;min-height:38px;cursor:pointer';
      b.addEventListener('click',function(){quen();t.value=l.value='';p.remove();t.focus()});p.append(b);f.querySelector('h2').after(p)}
    t.addEventListener('input',function(){t.setCustomValidity('')});l.addEventListener('input',function(){l.setCustomValidity('')});
    f.addEventListener('submit',function(e){
      t.value=ten(t.value);l.value=lop(l.value);
      var x=t.value.split(' ').length<2?[t,'Em ghi đủ cả họ và tên nhé.']:!l.value?[l,'Em ghi lớp nhé, ví dụ 12A1.']:null;
      if(x){e.preventDefault();e.stopImmediatePropagation();x[0].setCustomValidity(x[1]);x[0].reportValidity();return}
      try{localStorage.setItem(KHOA,JSON.stringify({ten:t.value,lop:l.value}))}catch(err){}},true)}
  function quen(){try{localStorage.removeItem(KHOA)}catch(e){}}
  /* sau khi bài đã gửi xong: làm lại, hoặc nhường máy cho bạn khác */
  function lamLai(cha,khoaBai){
    if(cha.querySelector('.lam-lai'))return;var d=tao('p','');d.className='lam-lai';d.style.cssText='display:flex;flex-wrap:wrap;gap:8px';
    [['Làm lại đề này',0],['Bạn khác làm trên máy này',1]].forEach(function(x){var b=tao('button',x[0]);b.type='button';
      b.style.cssText='font:inherit;font-weight:600;color:#245B8F;background:#fff;border:1.5px solid #245B8F;border-radius:10px;padding:8px 16px;min-height:44px;cursor:pointer';
      b.addEventListener('click',function(){if(!b.dataset.hoi){b.dataset.hoi=1;b.textContent='Kết quả đang xem sẽ đóng lại. Bấm lần nữa';setTimeout(function(){delete b.dataset.hoi;b.textContent=x[0]},5000);return}
        try{localStorage.removeItem(khoaBai)}catch(e){}if(x[1])quen();scrollTo(0,0);location.reload()});d.append(b)});
    cha.append(d)}
  return {gan:gan,lamLai:lamLai};
})();
