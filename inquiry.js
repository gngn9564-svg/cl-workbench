// 「문의」 구역에 입력칸을 만들고, 보내면 /api/inquiry 로 전달합니다. 두 페이지가 함께 씁니다.
(function () {
  const band = document.querySelector('#ask .band');
  if (!band) return;

  document.head.insertAdjacentHTML('beforeend', `<style>
    .inquiry{display:grid;gap:12px;max-width:520px;margin:20px auto 0;text-align:left}
    .inquiry label{display:grid;gap:4px;font-size:14px}
    .inquiry input,.inquiry select,.inquiry textarea{width:100%;font:inherit;font-size:16px;padding:10px 12px;border:1px solid #ccc;border-radius:6px;background:#fff;color:#222}
    .inquiry .agree{display:flex;gap:8px;align-items:flex-start}
    .inquiry .agree input{width:20px;height:20px;flex:none}
    .inquiry .privacy{margin:0;font-size:13px;opacity:.9}
    .inquiry .hp{position:absolute;left:-9999px}
    .inquiry button{font:inherit;font-weight:700;padding:13px;border:2px solid #fff;border-radius:6px;background:#fff;color:#222;cursor:pointer}
    .inquiry button:disabled{opacity:.6;cursor:wait}
    .inquiry .result{margin:0;min-height:1.6em;font-weight:700}
  </style>`);

  band.insertAdjacentHTML('beforeend', `
    <form class="inquiry">
      <label>이름<input name="name" required maxlength="50" autocomplete="name"></label>
      <label>연락처 (전화번호 또는 이메일)<input name="contact" required minlength="5" maxlength="100"></label>
      <label>원하는 물건<select name="item">
        <option value="">선택해 주세요</option><option>도마</option><option>소품</option><option>스툴</option>
        <option>식탁</option><option>책상</option><option>수납장</option><option>선반</option><option>기타</option>
      </select></label>
      <label>내용<textarea name="message" required maxlength="2000" rows="5" placeholder="원하는 크기, 쓰실 곳, 받고 싶은 날짜"></textarea></label>
      <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p class="privacy">수집 항목: 이름, 연락처, 원하는 물건, 문의 내용 · 목적: 문의 답변 · 보관 기간: 문의일로부터 1년 (지난 뒤 삭제)<br>저장: Supabase · Vercel 서비스 · 열람이나 삭제는 위 전화번호로 요청해 주세요.<br>동의하지 않으실 수 있으며, 이 경우 문의를 보낼 수 없습니다.</p>
      <label class="agree"><input type="checkbox" name="agree" required> 개인정보 수집 · 이용에 동의합니다</label>
      <button type="submit">문의 보내기</button>
      <p class="result" role="status"></p>
    </form>`);

  const form = band.querySelector('.inquiry');
  const result = form.querySelector('.result');
  const button = form.querySelector('button');
  // 「도마 문의하기」처럼 누른 물건이 선택되게 합니다.
  document.querySelectorAll('[data-item]').forEach(a => a.addEventListener('click', () => { form.querySelector('[name=item]').value = a.dataset.item; }));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    button.disabled = true;
    result.textContent = '보내는 중입니다…';
    const data = Object.fromEntries(new FormData(form));
    data.agree = form.elements.agree.checked;
    try {
      const res = await fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      form.reset();
      result.textContent = '문의를 받았습니다. 고맙습니다.';
    } catch {
      const tel = document.querySelector('a[href^="tel:"]');
      result.textContent = '보내지 못했습니다. 빈칸을 확인하고 다시 시도해 주세요.' + (tel ? ' 계속 안 되면 ' + tel.textContent + ' 로 연락해 주세요.' : '');
    }
    button.disabled = false;
  });
})();
