
function generateQR(){
  let text = document.getElementById("qrInput").value;
  let img = document.getElementById("qrImg");
  if(text === ""){
    alert("First write something");
    return;
  }
  if(currentType === "wifi"){
  text = "WIFI:T:WPA;S:" + text + ";;";
}
if(currentType === "email"){
  text = "mailto:" + text;
}
  img.style.display = "block";
  img.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + text;
}
function clearQR(){
  document.getElementById("qrInput").value = "";
  document.getElementById("qrImage").style.display = "none";
}
function downloadQR(){
  let a = document.createElement("a");
  a.href = document.getElementById("qrImg").src;
  a.download = "my-qr.png";
  a.click();
}

let currentType = "url";

function setType(type){
  currentType = type;
  let input = document.getElementById("qrInput");
  input.value = ""; // purana likha hua saaf kar do

  if(type === "url"){
    input.placeholder = "https://example.com";
  }
  if(type === "text"){
    input.placeholder = "Write text here";
  }
  if(type === "wifi"){
    input.placeholder = "Wrie Wifi Name, Password";
  }
  if(type === "email"){
    input.placeholder = "email@example.com";
  }
}
