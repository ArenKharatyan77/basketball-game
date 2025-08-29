document.addEventListener("DOMContentLoaded", function (e) {
  let ball = 10;
  let point = 0;
  let basket = document.querySelector(".basket");
  let circle = document.querySelector(".circle");
  let score = document.querySelector(".score");
  let windowHeight = window.innerHeight;
  let intervalTime = 16;

  function getRandomPosition() {
    const basketWidth = basket.offsetWidth;
    const windowWidth = window.innerWidth;
    const positions = [
      Math.random() * (windowWidth / 3 - basketWidth),
      Math.random() * (windowWidth / 3) + windowWidth / 3,
      Math.random() * (windowWidth / 3) + (2 * windowWidth) / 3,
    ];
    return positions[Math.floor(Math.random() * positions.length)];
  }

  let timer = setInterval(function () {
    ball = ball + 10;
    circle.style.top = ball + "px";

    let basketCoords = basket.getBoundingClientRect();
    let circleCoords = circle.getBoundingClientRect();

    if (circleCoords.bottom - 40 > windowHeight - circle.offsetHeight) {
      ball = 10;
      circle.style.left = getRandomPosition() + "px";
    }

    if (
      circleCoords.bottom > basketCoords.top &&
      circleCoords.left >= basketCoords.left &&
      circleCoords.right <= basketCoords.right
    ) {
      ball = 10;
      point++;
      score.innerText = "Score: " + point;
      circle.style.left = getRandomPosition() + "px";

      if (intervalTime > 4) {
        intervalTime -= 0.4;
        clearInterval(timer);
        timer = setInterval(arguments.callee, intervalTime);
      }
    }
  }, intervalTime);

  function moveBasket(clientX) {
    let basketLeft = clientX - basket.offsetWidth / 2;
    if (basketLeft < 0) {
      basketLeft = 0;
    } else if (clientX + basket.offsetWidth > window.innerWidth) {
      basketLeft = window.innerWidth - basket.offsetWidth;
    }
    basket.style.left = basketLeft + "px";
  }

  // Мышь
  basket.addEventListener("mousedown", function (e) {
    document.addEventListener("mousemove", mouse);
    e.preventDefault();
  });

  function mouse(e) {
    moveBasket(e.pageX);
  }

  document.addEventListener("mouseup", function (e) {
    document.removeEventListener("mousemove", mouse);
    e.preventDefault();
  });

  // Тач для мобильных
  basket.addEventListener(
    "touchstart",
    function (e) {
      document.addEventListener("touchmove", touch, { passive: false });
      e.preventDefault();
    },
    { passive: false }
  );

  function touch(e) {
    moveBasket(e.touches[0].clientX);
    e.preventDefault();
  }

  document.addEventListener(
    "touchend",
    function (e) {
      document.removeEventListener("touchmove", touch);
      e.preventDefault();
    },
    { passive: false }
  );
});
