// Language Switch
let isBangla = false;

function switchLang() {
  isBangla = !isBangla;

  if (isBangla) {
    document.getElementById("title").innerText = "ইজি মানি এক্সচেঞ্জ";
    document.getElementById("tagline").innerText = "দ্রুত • নিরাপদ • বিশ্বস্ত";
    document.getElementById("homeTitle").innerText = "বিশ্বস্ত মানি এক্সচেঞ্জ সেবা";
    document.getElementById("homeText").innerText =
      "আমরা লাইভ রেটে দ্রুত ও নিরাপদ মুদ্রা বিনিময় সেবা দেই।";
  } else {
    location.reload();
  }
}

// Live Exchange Rate
async function loadRates() {
  const res = await fetch("https://api.exchangerate.host/latest?base=USD&symbols=BDT,EUR,GBP");
  const data = await res.json();

  document.getElementById("usd").innerText = data.rates.BDT.toFixed(2);
  document.getElementById("eur").innerText = (data.rates.BDT / data.rates.EUR).toFixed(2);
  document.getElementById("gbp").innerText = (data.rates.BDT / data.rates.GBP).toFixed(2);
}

loadRates();
