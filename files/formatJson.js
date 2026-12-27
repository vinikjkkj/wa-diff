__d(
  "formatJson",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = function (t, n) {
        var e;
        return (
          n === void 0 && (n = 2),
          t == null
            ? ""
            : typeof t == "string"
              ? t
              : (e = JSON.stringify(t, null, n)) != null
                ? e
                : ""
        );
      },
      l = e;
    i.default = l;
  },
  66,
);
