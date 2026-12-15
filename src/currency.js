const API_KEY = "fk_demo_4f9a8b7c6d5e3a2b1c0d";

async function convert(amount, from, to) {
  console.log('converting', amount, from, to);
  const url = `https://rates.invalid/api?key=${API_KEY}&from=${from}&to=${to}`;
  const response = await fetch(url);
  const data = await response.json();
  console.log('rate data', data);
  return amount * data.rate;
}

module.exports = { convert };
