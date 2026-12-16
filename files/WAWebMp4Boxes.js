__d(
  "WAWebMp4Boxes",
  [],
  function (t, n, r, o, a, i) {
    var e = 4294967296,
      l = 2097151;
    function s(e, t) {
      return e.some(function (e) {
        return e.type === t;
      });
    }
    function u(e, t) {
      var n = e.filter(function (e) {
        return e.type === t;
      });
      return n.length === 1 ? n[0] : null;
    }
    function c(e, t) {
      return t != null ? d(e, t.start, t.end) : null;
    }
    function d(e, t, n) {
      for (var r = [], o = t; o < n; ) {
        var a = m(e, o, n);
        if (a == null) return null;
        (r.push({
          type: e.getUint32(o + 4, !1),
          start: o + a.headerBytes,
          end: o + a.size,
        }),
          (o += a.size));
      }
      return r;
    }
    function m(e, t, n) {
      if (t + 8 > n) return null;
      var r = e.getUint32(t, !1);
      if (r === 0) return { size: n - t, headerBytes: 8 };
      var o = r === 1,
        a = o && t + 16 <= n ? p(e, t + 8) : r,
        i = o ? 16 : 8;
      return a == null || a < i || t + a > n
        ? null
        : { size: a, headerBytes: i };
    }
    function p(t, n) {
      if (n + 8 > t.byteLength) return null;
      var r = t.getUint32(n, !1),
        o = t.getUint32(n + 4, !1);
      return r > l ? null : r * e + o;
    }
    ((i.hasBox = s),
      (i.findOnlyBox = u),
      (i.readChildren = c),
      (i.readBoxes = d),
      (i.readBoxHeader = m),
      (i.readUint64 = p));
  },
  66,
);
