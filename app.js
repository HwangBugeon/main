const views = document.querySelectorAll('.view');
const navItems = document.querySelectorAll('.nav-item');

navItems.forEach((item) => item.addEventListener('click', () => {
  const target = item.dataset.view;
  views.forEach((view) => view.classList.toggle('active-view', view.id === `${target}-view`));
  navItems.forEach((nav) => nav.classList.toggle('active', nav === item));
}));

document.querySelectorAll('.quick-replies button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('#message-input').value = button.textContent.replace(/^\S+\s/, '');
    document.querySelector('#message-input').focus();
  });
});

document.querySelector('#chat-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#message-input');
  if (!input.value.trim()) return;
  input.value = '';
  input.placeholder = 'AI가 답변을 준비하고 있어요…';
  setTimeout(() => { input.placeholder = '증상을 말씀해 주세요'; }, 1200);
});

document.querySelectorAll('.select-shop').forEach((button) => {
  button.addEventListener('click', () => {
    const shop = button.dataset.shop;
    document.querySelectorAll('.service-card').forEach((card) => card.classList.remove('selected'));
    button.closest('.service-card').classList.add('selected');
    const confirmation = document.querySelector('#confirmation');
    confirmation.innerHTML = `<strong>✓ ${shop}에 A/S 신청을 전달했어요.</strong><br>가맹점 확인 후 방문 일정을 채팅으로 알려드릴게요. 관리자에게도 매칭 결과가 자동 전송되었습니다.`;
    confirmation.classList.add('show');
    document.querySelector('#admin-alert strong').textContent = `김영수 고객 · ${shop}`;
    document.querySelector('#match-count').textContent = '17';
    button.textContent = '신청 완료 ✓';
    button.disabled = true;
  });
});
