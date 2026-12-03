__d(
  "WARandomJitter",
  ["InsecureRandom"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return Math.round(r("InsecureRandom").random() * 500 - 250);
    }
    l.getRandomJitter = e;
  },
  98,
);
