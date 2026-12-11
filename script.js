document.querySelector("#check-1").addEventListener("click", function () {
  const answer = document.querySelector('input[name="q1"]:checked');
  const result = document.querySelector("#result-1");
  if (!answer) {
    result.innerHTML = "보기를 먼저 골라 주세요.";
  } else if (answer.value === "2") {
    result.innerHTML = "정답";
  } else {
    result.innerHTML = "오답";
  }
});

document.querySelector("#check-2").addEventListener("click", function () {
  const answer = document.querySelector('input[name="q2"]:checked');
  const result = document.querySelector("#result-2");
  if (!answer) {
    result.innerHTML = "보기를 먼저 골라 주세요.";
  } else if (answer.value === "3") {
    result.innerHTML = "정답";
  } else {
    result.innerHTML = "오답";
  }
});

document.querySelector("#check-3").addEventListener("click", function () {
  const answer = document.querySelector('input[name="q3"]:checked');
  const result = document.querySelector("#result-3");
  if (!answer) {
    result.innerHTML = "보기를 먼저 골라 주세요.";
  } else if (answer.value === "1") {
    result.innerHTML = "정답";
  } else {
    result.innerHTML = "오답";
  }
});

document.querySelector("#check-4").addEventListener("click", function () {
  const answer = document.querySelector('input[name="q4"]:checked');
  const result = document.querySelector("#result-4");
  if (!answer) {
    result.innerHTML = "보기를 먼저 골라 주세요.";
  } else if (answer.value === "4") {
    result.innerHTML = "정답";
  } else {
    result.innerHTML = "오답";
  }
});
