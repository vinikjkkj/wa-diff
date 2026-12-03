__d(
  "promiseLoadObjectsFromKeys",
  ["FBLogger", "Promise", "getErrorSafe", "promiseLoadObjects", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, o) {
      var a = new Map();
      return (
        t.forEach(function (t) {
          try {
            a.set(t, o(t));
          } catch (o) {
            if (r("qex")._("5194") !== !0) throw o;
            var i = r("getErrorSafe")(o);
            (r("FBLogger")("load_object")
              .catching(i)
              .mustfix(
                "A loader threw instead of returning a rejected promise",
              ),
              a.set(t, (e || (e = n("Promise"))).reject(i)));
          }
        }),
        r("promiseLoadObjects")(a)
      );
    }
    l.default = s;
  },
  98,
);
