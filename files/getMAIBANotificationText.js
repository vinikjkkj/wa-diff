__d(
  "getMAIBANotificationText",
  ["stripMAIBAEntityTags"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = e.split(/<tool-call\b[^>]*\/>/gi);
      return r("stripMAIBAEntityTags")((t = n[n.length - 1]) != null ? t : "");
    }
    l.default = e;
  },
  98,
);
