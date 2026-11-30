// Site scripts. The mailing-list form is provided by Kit (see _includes/signup.html).
// Hang tags lift slightly on hover.
document.querySelectorAll('.hang-tag').forEach((tag) => {
  tag.addEventListener('pointerenter', () => tag.classList.add('is-lifted'));
  tag.addEventListener('pointerleave', () => tag.classList.remove('is-lifted'));
});
