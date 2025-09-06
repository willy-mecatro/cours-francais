function toggleSol(btn){
  const s = btn.nextElementSibling; s.classList.toggle('show');
}

function handleSubmit(e){
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent("Demande d'infos — Cours de français");
  const body = encodeURIComponent(
    `Nom: ${data.get('name')}` +
    `\nEmail: ${data.get('email')}` +
    `\n\n${data.get('message')}`
  );
  window.location.href = `mailto:domingas@aluno.ufrb.edu.br?subject=${subject}&body=${body}`;
  return false;
}

document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});