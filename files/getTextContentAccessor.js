__d(
  "getTextContentAccessor",
  ["fbjs/lib/ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null;
    function s() {
      return (
        e == null &&
          r("fbjs/lib/ExecutionEnvironment").canUseDOM &&
          (e =
            "textContent" in document.documentElement
              ? "textContent"
              : "innerText"),
        e
      );
    }
    l.default = s;
  },
  98,
);
