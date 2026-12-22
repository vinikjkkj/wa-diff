__d(
  "WAWebHatchLenientBase64",
  ["WABase64UrlSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
      s = 61,
      u = _();
    function c(e) {
      try {
        return o("WABase64UrlSafe").getBytesFromBase64(e);
      } catch (t) {
        return d(e);
      }
    }
    function d(e) {
      for (
        var t = new Uint8Array(Math.floor((e.length * 3) / 4) + 2),
          n = 0,
          r = 0,
          o = 0,
          a = 0,
          i = 0;
        i < e.length;
        i++
      ) {
        var l = e.charCodeAt(i),
          c = l < u.length ? u[l] : -1;
        if (l === s) a++;
        else if (c >= 0) {
          if (a > 0) return null;
          ((r = r * 64 + c),
            o++,
            o === 4 && ((n = p(t, n, r, 3)), (r = 0), (o = 0)));
        }
      }
      return m(t, n, r, o, a);
    }
    function m(e, t, n, r, o) {
      return r === 0 && o === 0
        ? e.slice(0, t)
        : r === 2 && (o === 0 || o === 2)
          ? e.slice(0, p(e, t, Math.floor(n / 16), 1))
          : r === 3 && o <= 1
            ? e.slice(0, p(e, t, Math.floor(n / 4), 2))
            : null;
    }
    function p(e, t, n, r) {
      for (var o = 0; o < r; o++)
        e[t + o] = Math.floor(n / Math.pow(256, r - 1 - o)) % 256;
      return t + r;
    }
    function _() {
      for (var t = new Int8Array(128).fill(-1), n = 0; n < e.length; n++)
        t[e.charCodeAt(n)] = n;
      return t;
    }
    l.decodeLenientBase64 = c;
  },
  98,
);
