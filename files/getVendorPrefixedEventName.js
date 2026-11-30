__d(
  "getVendorPrefixedEventName",
  ["fbjs/lib/ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n["Webkit" + e] = "webkit" + t),
        (n["Moz" + e] = "moz" + t),
        (n["ms" + e] = "MS" + t),
        (n["O" + e] = "o" + t.toLowerCase()),
        n
      );
    }
    var s = {
        animationend: e("Animation", "AnimationEnd"),
        animationiteration: e("Animation", "AnimationIteration"),
        animationstart: e("Animation", "AnimationStart"),
        transitionend: e("Transition", "TransitionEnd"),
      },
      u = {},
      c = {};
    r("fbjs/lib/ExecutionEnvironment").canUseDOM &&
      ((c = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete s.animationend.animation,
        delete s.animationiteration.animation,
        delete s.animationstart.animation),
      "TransitionEvent" in window || delete s.transitionend.transition);
    function d(e) {
      if (u[e]) return u[e];
      if (!s[e]) return e;
      var t = s[e];
      for (var n in t)
        if (Object.prototype.hasOwnProperty.call(t, n) && n in c)
          return (u[e] = t[n]);
      return "";
    }
    l.default = d;
  },
  98,
);
