const checkButton = document.querySelector("#check-answers");

checkButton.addEventListener("click", function () {
  const answer1 = document.querySelector('input[name="q1"]:checked');
  const answer2 = document.querySelector('input[name="q2"]:checked');
  const answer3 = document.querySelector('input[name="q3"]:checked');
  const answer4 = document.querySelector('input[name="q4"]:checked');

  if (answer1 && answer1.value === "b") {
    document.querySelector("#result-1").textContent = "정답";
  } else {
    document.querySelector("#result-1").textContent = "실패";
  }
  if (answer2 && answer2.value === "c") {
    document.querySelector("#result-2").textContent = "정답";
  } else {
    document.querySelector("#result-2").textContent = "실패";
  }
  if (answer3 && answer3.value === "a") {
    document.querySelector("#result-3").textContent = "정답";
  } else {
    document.querySelector("#result-3").textContent = "실패";
  }
  if (answer4 && answer4.value === "d") {
    document.querySelector("#result-4").textContent = "정답";
  } else {
    document.querySelector("#result-4").textContent = "실패";
  }
});
