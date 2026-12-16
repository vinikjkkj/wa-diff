__d(
  "MAIBAActionabilityURLUtils",
  ["ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      var t = e.indexOf("="),
        n = t === -1 ? e : e.slice(0, t);
      try {
        return decodeURIComponent(n.replace(/\+/g, " "));
      } catch (e) {
        return n;
      }
    }
    function u(t) {
      if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var n = window.location.search.slice(1),
          o = n
            .split("&")
            .filter(function (e) {
              return s(e) !== t;
            })
            .join("&");
        if (o === n) return;
        var a =
          window.location.pathname +
          (o === "" ? "" : "?" + o) +
          window.location.hash;
        window.history.replaceState(window.history.state, document.title, a);
      }
    }
    function c() {
      u("maiba_actions");
    }
    function d() {
      u("maiba_creation");
    }
    ((l.removeMAIBAActionsFromURL = c), (l.removeMAIBACreationFromURL = d));
  },
  98,
);
