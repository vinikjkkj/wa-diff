__d(
  "WAWebMp4AudioDuration",
  ["WAWebMp4AacConfig", "WAWebMp4Boxes", "WAWebMp4HiddenTrackBoxes"],
  function (t, n, r, o, a, i, l) {
    var e = 1836019574,
      s = 1836019558,
      u = 1835430497,
      c = 1836476516,
      d = 1836475768,
      m = 1953653099,
      p = 1953196132,
      _ = 1835297121,
      f = 1835296868,
      g = 1751411826,
      h = 1835626086,
      y = 1937007212,
      C = 1937011827,
      b = 1937011578,
      v = 1718909296,
      S = 1937013298,
      R = 1937007471,
      L = 1668232756,
      E = 1936684398,
      k = 4294967295;
    function I(t) {
      var n = o("WAWebMp4Boxes").readBoxes(t, 0, t.byteLength);
      if (
        n == null ||
        o("WAWebMp4Boxes").hasBox(n, s) ||
        o("WAWebMp4Boxes").hasBox(n, u)
      )
        return null;
      var r = o("WAWebMp4Boxes").findOnlyBox(n, e);
      return r != null &&
        T(n, r) &&
        !o("WAWebMp4HiddenTrackBoxes").hidesTrackBox(
          t,
          n.filter(function (e) {
            return e !== r;
          }),
        )
        ? D(t, r)
        : null;
    }
    function T(e, t) {
      var n = e.filter(function (e) {
        var t = e.type;
        return t === v;
      });
      return (
        n.length === 0 || (n.length === 1 && e.indexOf(n[0]) < e.indexOf(t))
      );
    }
    function D(e, t) {
      var n = o("WAWebMp4Boxes").readBoxes(e, t.start, t.end);
      if (n == null || o("WAWebMp4Boxes").hasBox(n, d)) return null;
      var r = o("WAWebMp4Boxes").findOnlyBox(n, c),
        a = A(e, r);
      if (
        a == null ||
        o("WAWebMp4HiddenTrackBoxes").hidesTrackBox(
          e,
          n.filter(function (e) {
            return e !== r && e.type !== m;
          }),
        )
      )
        return null;
      var i = [];
      for (var l of n.filter(function (e) {
        var t = e.type;
        return t === m;
      })) {
        var s = x(e, l, a.timescale);
        if (s == null) return null;
        i.push(s);
      }
      return i.filter(function (e) {
        var t = e.isAudio;
        return t;
      }).length !== 1
        ? null
        : Math.floor(
            Math.max.apply(
              Math,
              [W(a.duration, a.timescale)].concat(
                i.flatMap(function (e) {
                  var t = e.durationsMs;
                  return t;
                }),
              ),
            ),
          );
    }
    function x(e, t, n) {
      var r = o("WAWebMp4Boxes").readBoxes(e, t.start, t.end),
        a = r != null ? o("WAWebMp4Boxes").findOnlyBox(r, p) : null,
        i = r != null ? o("WAWebMp4Boxes").findOnlyBox(r, _) : null;
      if (
        r == null ||
        o("WAWebMp4HiddenTrackBoxes").hidesTrackBox(
          e,
          r.filter(function (e) {
            return e !== a && e !== i;
          }),
        )
      )
        return null;
      var l = F(e, a),
        s = $(e, i);
      return l == null || s == null
        ? null
        : { isAudio: s.isAudio, durationsMs: [W(l, n)].concat(s.durationsMs) };
    }
    function $(e, t) {
      var n = o("WAWebMp4Boxes").readChildren(e, t);
      if (n == null) return null;
      var r = o("WAWebMp4Boxes").findOnlyBox(n, f),
        a = o("WAWebMp4Boxes").findOnlyBox(n, g),
        i = A(e, r),
        l = B(e, a),
        s = P(e, n, [r, a]),
        u = s != null ? M(e, s) : null;
      if (i == null || l == null || s == null || u == null) return null;
      var c = l === E,
        d = c
          ? o("WAWebMp4AacConfig").readAacFramesDurationMs(e, s, u.count)
          : 0;
      return d == null
        ? null
        : {
            isAudio: c,
            durationsMs: [
              W(i.duration, i.timescale),
              W(u.duration, i.timescale),
              d,
            ],
          };
    }
    function P(e, t, n) {
      var r = o("WAWebMp4Boxes").findOnlyBox(t, h),
        a = o("WAWebMp4Boxes").readChildren(e, r),
        i = a != null ? o("WAWebMp4Boxes").findOnlyBox(a, y) : null,
        l = o("WAWebMp4Boxes").readChildren(e, i);
      return a == null ||
        l == null ||
        o("WAWebMp4HiddenTrackBoxes").hidesTrackBox(
          e,
          t.filter(function (e) {
            return e !== r && !n.includes(e);
          }),
        ) ||
        o("WAWebMp4HiddenTrackBoxes").hidesTrackBox(
          e,
          a.filter(function (e) {
            return e !== i;
          }),
        )
        ? null
        : N(l) &&
            !o("WAWebMp4HiddenTrackBoxes").hidesTrackBox(
              e,
              l.filter(function (e) {
                var t = e.type;
                return !o("WAWebMp4HiddenTrackBoxes").SAMPLE_TABLE_BOXES.has(t);
              }),
            )
          ? l
          : null;
    }
    function N(e) {
      var t = e
          .map(function (e) {
            var t = e.type;
            return t;
          })
          .filter(function (e) {
            return o("WAWebMp4HiddenTrackBoxes").SAMPLE_TABLE_BOXES.has(e);
          }),
        n = new Set(t);
      return (
        n.size === t.length &&
        !(n.has(b) && n.has(S)) &&
        !(n.has(R) && n.has(L))
      );
    }
    function M(e, t) {
      var n = o("WAWebMp4Boxes").findOnlyBox(t, C);
      if (n == null || n.start + 8 > n.end) return null;
      var r = e.getUint32(n.start + 4, !1);
      if (n.start + 8 + r * 8 > n.end) return null;
      for (var a = 0, i = 0, l = 0; l < r; l++) {
        var s = n.start + 8 + l * 8,
          u = e.getUint32(s, !1);
        ((a += u), (i += u * e.getUint32(s + 4, !1)));
      }
      return w(e, t) === a ? { count: a, duration: i } : null;
    }
    function w(e, t) {
      var n = o("WAWebMp4Boxes").findOnlyBox(t, b);
      return n != null && n.start + 12 <= n.end
        ? e.getUint32(n.start + 8, !1)
        : null;
    }
    function A(e, t) {
      if (t == null || t.start + 1 > t.end) return null;
      var n = e.getUint8(t.start) === 1;
      if (t.start + (n ? 32 : 20) > t.end) return null;
      var r = e.getUint32(t.start + (n ? 20 : 12), !1),
        a = n
          ? o("WAWebMp4Boxes").readUint64(e, t.start + 24)
          : O(e, t.start + 16);
      return r === 0 || a == null ? null : { timescale: r, duration: a };
    }
    function F(e, t) {
      if (t == null || t.start + 1 > t.end) return null;
      var n = e.getUint8(t.start) === 1;
      return t.start + (n ? 36 : 24) > t.end
        ? null
        : n
          ? o("WAWebMp4Boxes").readUint64(e, t.start + 28)
          : O(e, t.start + 20);
    }
    function O(e, t) {
      var n = e.getUint32(t, !1);
      return n === k ? null : n;
    }
    function B(e, t) {
      return t != null && t.start + 12 <= t.end
        ? e.getUint32(t.start + 8, !1)
        : null;
    }
    function W(e, t) {
      return (e * 1e3) / t;
    }
    l.readMp4AudioDurationMs = I;
  },
  98,
);
