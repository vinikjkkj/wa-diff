__d(
  "EmojiImageSize",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = [16, 18, 20, 24, 28, 30, 32, 56, 72, 96, 112, 128, 256];
    function l(t) {
      for (var n of e) if (t <= n) return n;
      var r = e[e.length - 1];
      return t > r ? r : e[0];
    }
    i.nearestSupportedEmojiSize = l;
  },
  66,
);
