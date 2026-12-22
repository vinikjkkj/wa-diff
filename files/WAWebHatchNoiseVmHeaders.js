__d(
  "WAWebHatchNoiseVmHeaders",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e == null ? [] : [{ key: "Authorization", value: "Bearer " + e }];
    }
    function l(e) {
      var t = new Map();
      for (var n of e) {
        var r = n.key,
          o = n.value,
          a = r.toLowerCase(),
          i = t.get(a);
        t.set(a, i == null ? o : i + ", " + o);
      }
      return t;
    }
    ((i.authorizationHeaders = e), (i.responseHeaders = l));
  },
  66,
);
