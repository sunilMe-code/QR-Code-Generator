const qrText = document.getElementById("qrText");
const qrImg = document.getElementById("qrImg");
const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", () => {
  const text = qrText.value.trim();

  if (text === "") {
    alert("Please enter text or URL");
    return;
  }

  const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}`;

  qrImg.src = qrURL;
  qrImg.style.display = "block";
});
