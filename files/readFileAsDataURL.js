__d(
  "readFileAsDataURL",
  ["Promise"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e;
    function l(t) {
      return new (e || (e = n("Promise")))(function (e, n) {
        var r = new FileReader();
        ((r.onload = function () {
          return e(String(r.result));
        }),
          (r.onerror = function () {
            (r.abort(), n());
          }),
          r.readAsDataURL(t));
      });
    }
    i.default = l;
  },
  66,
);
