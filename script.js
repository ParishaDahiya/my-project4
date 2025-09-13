const textarea = document.querySelector("#text"); 

const counter = document.querySelector("#counter"); 

const count = document.querySelector("#count"); 

textarea.addEventListener("input", (event) => {
  const currentLength = event.target.value.length;
  const maxLength = event.target.maxLength;

  count.innerText = currentLength;

  if (currentLength >= maxLength) {
    counter.style.color = "red";
  } else {
    counter.style.color = "black";
  }
});