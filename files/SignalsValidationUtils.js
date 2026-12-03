__d(
  "SignalsValidationUtils",
  ["SignalsStringStripModes", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^[a-f0-9]{64}$/i,
      s = /^\s+|\s+$/g,
      u = /\s+/g,
      c = /[!\"#\$%&\'\(\)\*\+,\-\.\/:;<=>\?@ \[\\\]\^_`\{\|\}~\s]+/g,
      d = /\W+/g;
    function m(e) {
      return typeof e == "string" ? e.replace(s, "") : "";
    }
    function p(e, t) {
      t === void 0 && (t = r("SignalsStringStripModes").WHITESPACE_ONLY);
      var n = "";
      if (typeof e == "string")
        switch (t) {
          case r("SignalsStringStripModes").WHITESPACE_ONLY:
            n = e.replace(u, "");
            break;
          case r("SignalsStringStripModes").WHITESPACE_AND_PUNCTUATION:
            n = e.replace(c, "");
            break;
          case r("SignalsStringStripModes").ALL_NON_LATIN_ALPHA_NUMERIC:
            n = e.replace(d, "");
            break;
        }
      return n;
    }
    function _(e, t) {
      return typeof e == "object" && e != null && {}.hasOwnProperty.call(e, t);
    }
    function f(e, t, n) {
      var r = t.split("."),
        o = n;
      o === void 0 && (o = null);
      for (var a = e, i = 0; i < r.length - 1; i++) {
        var l = r[0];
        (r.shift(), (a = a[l] || (a[l] = {})));
      }
      var s = r[0];
      if (!_(a, s)) a[s] = o;
      else {
        var u = a[s];
        Array.isArray(u) ? u.push(o) : (a[s] = [u, o]);
      }
      return a;
    }
    function g(t) {
      return typeof t == "string" && e.test(t);
    }
    function h(e) {
      return (t.File && e instanceof File) || e instanceof Object;
    }
    function y(e, t) {
      throw (
        t === void 0 && (t = null),
        r("err")("Fatal: " + e + ", detail=" + JSON.stringify(t))
      );
    }
    ((l.STRIP_MODES = r("SignalsStringStripModes")),
      (l.addValueAtPath = f),
      (l.hasProp = _),
      (l.isFile = h),
      (l.looksLikeHashed = g),
      (l.strip = p),
      (l.throwFatalError = y),
      (l.trim = m));
  },
  98,
);
