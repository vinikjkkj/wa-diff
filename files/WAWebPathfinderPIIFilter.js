__d(
  "WAWebPathfinderPIIFilter",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = /(?:^|[^A-Za-z0-9])(true|false)_/,
      l = /(?:^|[^A-Za-z0-9])[0-9A-Fa-f]{8,}(?=$|[^A-Za-z0-9])/,
      s = /\d{6,}/,
      u = /[^\x20-\x7E]/,
      c = /^(?:data-testid|id)=[^@]+@[1-5]$/,
      d = /@[1-5]$/,
      m = /(?:^|[^A-Za-z0-9])msg-/,
      p = /[A-Za-z0-9]+/g,
      _ = /[0-9]/,
      f = /[a-z]/,
      g = "<msgid>",
      h =
        /^((?:data-testid=|id=)?chatlist-(?:starred-|kept-)?message-)([^]*?)((?:@[1-5])?)$/,
      y = [
        "chatlist-message-",
        "chatlist-starred-message-",
        "chatlist-kept-message-",
      ],
      C = y.map(function (e) {
        return "" + e + g;
      }),
      b = y.map(function (e) {
        return e.slice(0, -1);
      }),
      v = 45,
      S = 47,
      R = 64,
      L = 49,
      E = 53,
      k = 8,
      I = 16;
    function T(t, n) {
      n === void 0 && (n = !1);
      var r = n && c.test(t) ? t.replace(d, "") : t;
      return (
        r.includes("@") || u.test(r) || s.test(r) || l.test(r) || e.test(r)
      );
    }
    function D(e) {
      var t = $(e) ? A(e) : e;
      return t.includes("msg-") ? t.split("/").map(F).join("/") : t;
    }
    function x(e) {
      for (var t = 0; t < b.length; t++) {
        var n = b[t],
          r = e.indexOf(n);
        if (r !== -1 && (e.includes("/") || !P(e, r + n.length))) return !0;
      }
      return !1;
    }
    function $(e) {
      for (var t = 0; t < b.length; t++)
        for (var n = b[t], r = e.indexOf(n); r !== -1; ) {
          var o = r + n.length;
          if (!P(e, o)) return !0;
          r = e.indexOf(n, o);
        }
      return !1;
    }
    function P(e, t) {
      return N(e, t) || (e.charCodeAt(t) === v && M(e, t + 1));
    }
    function N(e, t) {
      return t === e.length || e.charCodeAt(t) === S;
    }
    function M(e, t) {
      if (!e.startsWith(g, t)) return !1;
      var n = t + g.length,
        r = w(e, n) ? n + 2 : n;
      return N(e, r);
    }
    function w(e, t) {
      var n = e.charCodeAt(t + 1);
      return e.charCodeAt(t) === R && n >= L && n <= E;
    }
    function A(e) {
      for (var t = e.split("/"), n = 0; n < t.length; n++)
        if ($(t[n])) {
          var r = h.exec(t[n]),
            o = r == null ? g : "" + r[1] + g + r[3];
          return t.slice(0, n).concat(o).join("/");
        }
      return g;
    }
    function F(e) {
      return m.test(e)
        ? e.replace(p, function (e) {
            return O(e) ? g : e;
          })
        : e;
    }
    function O(e) {
      return e.length < k ? !1 : _.test(e) || (e.length >= I && !f.test(e));
    }
    ((i.MESSAGE_ID_PLACEHOLDER = g),
      (i.CHATLIST_MESSAGE_PREFIXES = y),
      (i.MASKED_CHATLIST_MESSAGE_TESTIDS = C),
      (i.hasUnsafePathfinderTrackingId = T),
      (i.maskPathfinderMessageIds = D),
      (i.hasRawChatlistMessageKey = x));
  },
  66,
);
