__d(
  "BDUtils",
  ["Random"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
        /[xy]/g,
        function (e) {
          var t = (o("Random").random() * 16) | 0,
            n = e == "x" ? t : (t & 3) | 8;
          return n.toString(16);
        },
      );
    }
    l.uuid = e;
  },
  98,
);
