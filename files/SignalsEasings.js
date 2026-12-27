__d(
  "SignalsEasings",
  ["bezier-easing", "spring-easing"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 0.25,
      u = 0.1,
      c = 0.42,
      d = 0.58,
      m = (e = r("bezier-easing"))(s, u, s, 1),
      p = e(c, 0, 1, 1),
      _ = e(c, 0, d, 1),
      f = e(0, 0, d, 1),
      g = function (t) {
        return t;
      };
    ((l.ease = m),
      (l.easeIn = p),
      (l.easeInOut = _),
      (l.easeOut = f),
      (l.linear = g),
      (l.bezier = e),
      (l.spring = r("spring-easing")));
  },
  98,
);
