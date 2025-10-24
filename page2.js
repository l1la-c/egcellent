// Object images mapping
const objectImages = {
  Wallet: "https://media.discordapp.net/attachments/1428784004852613190/1431155067763036180/Untitled77_20251024133652.png?ex=68fc6285&is=68fb1105&hm=cf292576cbc788fabb02b9b21049198ceb17755983a92d5dff82d92256a8bdde&=&format=webp&quality=lossless&width=441&height=441",
  Coffee: "https://media.discordapp.net/attachments/1428784004852613190/1431155068480127010/Untitled77_20251024133840.png?ex=68fc6285&is=68fb1105&hm=d8c8db029a39cb733f1c40f7e9779502eb8d4fa71cf17bce825e8ff25909d989&=&format=webp&quality=lossless&width=441&height=441",
  Cellphone: "https://media.discordapp.net/attachments/1428784004852613190/1431155067335213066/Untitled77_20251024133540.png?ex=68fc6285&is=68fb1105&hm=91ba2fe048011149caab6242125425fb1667b80ce1bd752f8d116d8f608ed996&=&format=webp&quality=lossless&width=441&height=441",
  Documents: "https://media.discordapp.net/attachments/1428784004852613190/1431159674312331373/Untitled77_20251024135352.png?ex=68fc66d0&is=68fb1550&hm=186438f7be977936e550842aeb8ae2dc0cc05ac11287fe5399fa5753215b7376&=&format=webp&quality=lossless&width=441&height=441",
  Makeup: "https://media.discordapp.net/attachments/1428784004852613190/1431159673414877224/Untitled77_20251024135323.png?ex=68fc66cf&is=68fb154f&hm=b57714709cad5e6279d46e41d970751e871f146583382fd4dc8991fda6d58f7e&=&format=webp&quality=lossless&width=441&height=441",
  Glasses: "https://media.discordapp.net/attachments/1428784004852613190/1431159673859604560/Untitled77_20251024135345.png?ex=68fc66cf&is=68fb154f&hm=716e3164f25b6aa8b8ca9ca1d521c7d6b9270eabd916d007cad787291ae98bbb&=&format=webp&quality=lossless&width=441&height=441",
  Pen: "https://media.discordapp.net/attachments/1428784004852613190/1431163885942997152/Untitled77_20251024141239.png?ex=68fc6abc&is=68fb193c&hm=fc3d9212b703b86918a91ca28f76b3fe4681c1663c16798480bc93b1f03b7f1d&=&format=webp&quality=lossless&width=441&height=441",
  Journal: "https://media.discordapp.net/attachments/1428784004852613190/1431163885481889883/Untitled77_20251024141203.png?ex=68fc6abc&is=68fb193c&hm=dab56129d7b133917a67aa0e7f9896dc57cdf70dadf7af0f1e068273d3351857&=&format=webp&quality=lossless&width=441&height=441",
  Handkerchief: "https://media.discordapp.net/attachments/1428784004852613190/1431163884969918464/Untitled77_20251024140957.png?ex=68fc6abb&is=68fb193b&hm=2e0037ab321a5caf96edec51a2efe8d88fc11948da2e3339ca51a71f49e20d50&=&format=webp&quality=lossless&width=441&height=441",
  Locket: "https://media.discordapp.net/attachments/1428784004852613190/1431166262792159344/Untitled77_20251024141823.png?ex=68fc6cf2&is=68fb1b72&hm=8be32a41b1196c02ad46a017286f211492806fbed86047bfb6ef41452b4e2038&=&format=webp&quality=lossless&width=441&height=441",
  Bagpack: "https://media.discordapp.net/attachments/1428784004852613190/1431166263467704402/Untitled77_20251024142054.png?ex=68fc6cf2&is=68fb1b72&hm=f975c86927d96d2fbe31a68a999e44ebb34c6b9b2d022f14b5232ca4933d146e&=&format=webp&quality=lossless&width=441&height=441",
  Skateboard: "https://media.discordapp.net/attachments/1428784004852613190/1431166264147181679/Untitled77_20251024142330.png?ex=68fc6cf3&is=68fb1b73&hm=b4ae4c9111bd8e14f8942e89c62351d7cf039412ea7498b2c340a3647963d565&=&format=webp&quality=lossless&width=441&height=441"
};

// Special object chat messages
const objectChats = {
  Coffee: "Detective Louise: \"I think I'd like to have coffee after this...\"",
  Documents: "Detective Louise: \"The papers don't contain important info...\"",
  Journal: "Detective Louise: \"Her handwriting looks familiar…\"",
  Locket: "Detective Louise: \"Why does he still have this...?\""
};

// Open suspect popup
function openSuspectPopup(id) {
  document.getElementById(id).style.display = "block";
}

// Close popup
function closePopup(id) {
  document.getElementById(id).style.display = "none";
}

// Voting
function voteSuspect(event, name) {
  event.stopPropagation(); // prevent parent onclick
  const voteMessage = document.getElementById("voteMessage");
  const votePopup = document.getElementById("voteFeedback");

  if (name === "Maria") {
    voteMessage.innerText = "Congrats for accusing the right suspect! Jhuli has been brought justice!";
  } else {
    voteMessage.innerText = "Oh no! You voted for the wrong suspect! The killer is now roaming Eggsville freely!";
  }

  // Show popup
  votePopup.style.display = "block";

  // Automatically hide after 5 seconds
  setTimeout(() => {
    votePopup.style.display = "none";
  }, 5000);
}

function showObject(button) {
  const img = document.getElementById("objectImage");
  const popup = document.getElementById("objectPopup");
  const chatBox = document.getElementById("objectChat");

  const objectName = button.innerText;

  // Set image
  img.src = button.dataset.image || objectImages[objectName];
  img.alt = objectName;

  // Clear chat immediately
  chatBox.innerText = "";

  // Show popup
  popup.style.display = "block";

  // Determine text to show after 3s
  const chatText = button.dataset.chat || objectChats[objectName];
  if (chatText) {
    setTimeout(() => {
      chatBox.innerText = chatText;      // appear after 3s
      setTimeout(() => {
        chatBox.innerText = "";           // disappear after 5s
      }, 5000);
    }, 3000);
  }
}
