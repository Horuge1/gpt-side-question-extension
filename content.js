document.onreadystatechange = () => {
  if (document.readyState === "complete") {
    setTimeout(() => {
      main();
    }, 1000);
  }
};

function main() {
  ensureSideQuestionButton();
  const mo = new MutationObserver((mutationList, observer) => {
    ensureSideQuestionButton();
  });

  mo.observe(document.body, { childList: true, subtree: true });
}

function ensureSideQuestionButton() {
  const dictateButton = document.querySelector(
    "button[aria-label='Dictate button']"
  );
  
  if (!dictateButton) return;

  const buttonFlexBox = dictateButton.closest(".ms-auto.flex.items-center");
  
  if (!buttonFlexBox) return;

  const sideQuestionButton = buttonFlexBox.querySelector(
    "button[aria-label='Side Question button']"
  );
  if (sideQuestionButton) return;

  const sendButton = buttonFlexBox.querySelector(
    "button[data-testid='send-button']"
  );
  const voiceButton=buttonFlexBox.querySelector(
    "button[aria-label='Start voice mode']"
  );
  const anchor=sendButton??voiceButton
  if(!anchor) return;

  while(buttonFlexBox!==anchor.parentElement){
    if(!anchor) return;
    anchor=anchor.parentElement
  }


  const btn = document.createElement("button");
  btn.setAttribute("aria-label", "Side Question button");
  btn.setAttribute("class", "composer-btn");
  btn.innerText = "SQ";
  btn.onclick = () => console.log("test");
  anchor.insertAdjacentElement('beforebegin',btn)
}
