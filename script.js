const COPY_SUCCESS_TIMEOUT = 2000;

function restoreButton(button, originalLabel, extraClasses) {
  button.querySelector('span').textContent = originalLabel;
  if (extraClasses?.length) {
    extraClasses.forEach((cls) => button.classList.remove(cls));
  }
}

function handleCopy(button) {
  const promptCard = button.closest('[data-prompt]');
  if (!promptCard) {
    return;
  }

  const promptTextElement = promptCard.querySelector('[data-prompt-text]');
  if (!promptTextElement) {
    return;
  }

  const text = promptTextElement.innerText.trim();
  const originalLabel = button.dataset.originalLabel || button.innerText.trim();

  const successClasses = ['button--success'];
  const errorClasses = ['button--error'];

  const onSuccess = () => {
    button.querySelector('span').textContent = 'Скопировано!';
    button.classList.add(...successClasses);
    setTimeout(() => restoreButton(button, originalLabel, successClasses), COPY_SUCCESS_TIMEOUT);
  };

  const onError = () => {
    button.querySelector('span').textContent = 'Ошибка';
    button.classList.add(...errorClasses);
    setTimeout(() => restoreButton(button, originalLabel, errorClasses), COPY_SUCCESS_TIMEOUT);
  };

  if (!navigator.clipboard) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const result = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (result) {
        onSuccess();
      } else {
        onError();
      }
    } catch (error) {
      onError();
    }
    return;
  }

  navigator.clipboard.writeText(text).then(onSuccess).catch(onError);
}

document.querySelectorAll('[data-copy-button]').forEach((button) => {
  button.dataset.originalLabel = button.innerText.trim();
  button.addEventListener('click', () => handleCopy(button));
});
