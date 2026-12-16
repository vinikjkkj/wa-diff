__d(
  "WAWebHeifReader",
  ["WAWebHeifParserTypes", "WAWebMp4Boxes", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if (!e) throw r("err")("Invalid HEIF: " + t);
    }
    function s(t, n) {
      var r = t + n;
      return (e(Number.isSafeInteger(r) && r >= 0, "unsafe integer"), r);
    }
    function u(t, n, r, o) {
      (e(Number.isSafeInteger(t) && t >= r, "invalid offset"),
        e(Number.isSafeInteger(n) && n >= 0, "invalid length"),
        e(s(t, n) <= o, "truncated data"));
    }
    var c = (function () {
      function t(e, t, n) {
        (u(t, n - t, 0, e.byteLength),
          (this.bytes = e),
          (this.position = t),
          (this.end = n));
      }
      var n = t.prototype;
      return (
        (n.number = function (n) {
          (e(Number.isInteger(n) && n >= 0 && n <= 8, "integer width"),
            u(this.position, n, 0, this.end));
          for (var t = 0, r = 0; r < n; r++)
            ((t = t * 256 + this.bytes[this.position++]),
              e(Number.isSafeInteger(t), "unsafe integer"));
          return t;
        }),
        (n.fourCC = function () {
          return String.fromCharCode(
            this.number(1),
            this.number(1),
            this.number(1),
            this.number(1),
          );
        }),
        (n.skip = function (t) {
          (u(this.position, t, 0, this.end), (this.position += t));
        }),
        (n.finish = function () {
          e(this.position === this.end, "trailing data");
        }),
        (n.terminatedString = function () {
          for (var e = this.number(1); e !== 0; ) e = this.number(1);
        }),
        t
      );
    })();
    function d(t, n, r, o) {
      o === void 0 && (o = 0);
      var a = new c(t, n.body, n.end),
        i = a.number(1),
        l = a.number(3);
      return (
        e(r.includes(i), "unsupported " + n.type + " version"),
        e(l <= o, "unsupported " + n.type + " flags"),
        { reader: a, version: i, flags: l }
      );
    }
    function m(t, n, a, i) {
      u(n, a - n, 0, t.byteLength);
      for (
        var l = new DataView(t.buffer, t.byteOffset, t.byteLength),
          s = [],
          d = n;
        d < a;
      ) {
        var m = o("WAWebMp4Boxes").readBoxHeader(l, d, a);
        if (m == null) throw r("err")("Invalid HEIF: box size");
        (e(++i.boxes <= o("WAWebHeifParserTypes").MAX_BOXES, "too many boxes"),
          s.push({
            type: new c(t, d + 4, d + 8).fourCC(),
            start: d,
            body: d + m.headerBytes,
            end: d + m.size,
          }),
          (d += m.size));
      }
      return s;
    }
    function p(t, n) {
      var r = t.filter(function (e) {
        return e.type === n;
      });
      return (e(r.length <= 1, "duplicate " + n), r[0]);
    }
    function _(t, n) {
      var o = p(t, n);
      if ((e(o != null, "missing " + n), o == null))
        throw r("err")("Invalid HEIF: missing " + n);
      return o;
    }
    ((l.requireHeif = e),
      (l.safeHeifSum = s),
      (l.requireHeifRange = u),
      (l.HeifReader = c),
      (l.readHeifFullBox = d),
      (l.readHeifBoxes = m),
      (l.findHeifBox = p),
      (l.requiredHeifBox = _));
  },
  98,
);
