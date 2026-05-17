const text = document.getElementById("text");
const from = document.getElementById("from");
const to = document.getElementById("to");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

btn.addEventListener("click", async () => {

  const response = await fetch(
    `https://api.mymemory.translated.net/get?q=${text.value}&langpair=${from.value}|${to.value}`
  );

  const data = await response.json();

  result.value = data.responseData.translatedText;

});