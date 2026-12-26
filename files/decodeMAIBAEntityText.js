__d(
  "decodeMAIBAEntityText",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      "&#39;": "'",
      "&amp;": "&",
      "&apos;": "'",
      "&gt;": ">",
      "&lt;": "<",
      "&quot;": '"',
    };
    function l(t) {
      return t.replace(/&(?:amp|apos|#39|gt|lt|quot);/g, function (t) {
        return e[t];
      });
    }
    i.default = l;
  },
  66,
);
