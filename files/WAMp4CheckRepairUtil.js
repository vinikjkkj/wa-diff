__d(
  "WAMp4CheckRepairUtil",
  ["WAMedia.compiled"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {},
      s = {},
      u = 0,
      c = 1e3,
      d = 9,
      m = 223,
      p = !0,
      _ = (function () {
        function e(e) {
          (e === void 0 && (e = null),
            (this.blob = e),
            (this.type = e ? e.type : void 0),
            (this.buffer = null),
            (this.parts = null),
            (this.size = e ? e.size : 0),
            (this.$1 = 0));
        }
        var t = e.prototype;
        return (
          (t.toBlob = function () {
            var e = this.buffer,
              t = this.parts;
            if (
              ((this.buffer = null),
              (this.parts = null),
              this.blob && this.type === this.blob.type)
            )
              return this.blob;
            var n = this.type != null ? { type: this.type } : void 0;
            return this.blob
              ? (this.blob = new Blob([this.blob], n))
              : e
                ? (this.blob = new Blob([e], n))
                : t
                  ? (this.blob = new Blob(t, n))
                  : new Blob([], n);
          }),
          (t.read = function (t, n, o) {
            if (((this.$1 += n), this.parts)) {
              for (
                var e = this.parts, a = -1, i = 0, l = 0, s = 0;
                a === -1 && l < e.length;
                l++
              ) {
                var u = s + e[l].length;
                (u > t && ((a = l), (i = t - s)), (s = u));
              }
              if (a === -1) return 0;
              var d = e[a];
              if (i + n <= d.length) {
                var m = d.subarray(i, i + n);
                return (r("WAMedia.compiled").HEAPU8.set(m, o), n);
              }
              var p = d.subarray(i, d.length);
              r("WAMedia.compiled").HEAPU8.set(p, o);
              for (
                var _ = n - p.length, g = o + p.length, h = a + 1;
                _ && h < e.length;
                h++
              ) {
                var y = e[h];
                y.length >= _
                  ? (r("WAMedia.compiled").HEAPU8.set(y.subarray(0, _), g),
                    (_ = 0))
                  : (r("WAMedia.compiled").HEAPU8.set(y, g),
                    (g += y.length),
                    (_ -= y.length));
              }
              return n - _;
            } else {
              if (this.blob && !this.buffer)
                if (this.$1 <= c) {
                  var C = f(
                    this.blob.slice
                      ? this.blob.slice(t, t + n)
                      : this.blob.webkitSlice(t, t + n),
                  );
                  return (r("WAMedia.compiled").HEAPU8.set(C, o), C.length);
                } else this.buffer = f(this.blob);
              if (!this.buffer) return 0;
              var b = this.buffer.subarray(t, t + n);
              return (r("WAMedia.compiled").HEAPU8.set(b, o), b.length);
            }
          }),
          (t.write = function (t, n, o) {
            if (n === 0) return 0;
            var e = r("WAMedia.compiled").HEAPU8,
              a = o + n;
            (!this.buffer &&
              !this.parts &&
              (this.blob
                ? (this.buffer = f(this.blob))
                : ((this.buffer = new Uint8Array(n)), (this.size = n))),
              (this.blob = null));
            var i = this.buffer;
            if (
              (i &&
                t + n > i.length &&
                ((this.buffer = null), (this.parts = [i])),
              this.buffer)
            ) {
              for (var l = this.buffer, s = t, u = o; u < a; s++, u++)
                l[s] = e[u];
              return n;
            } else {
              var c = this.parts;
              if (t === this.size)
                return (
                  (this.size += n),
                  c.push(new Uint8Array(e.subarray(o, o + n))),
                  n
                );
              for (var d = o, m = 0, p = 0; d < a && m < c.length; m++) {
                var _ = c[m],
                  g = p + _.length;
                if (g > t)
                  for (
                    var h = t > p ? t - p : 0;
                    d < a && h < _.length;
                    h++, d++
                  )
                    _[h] = e[d];
                p = g;
              }
              return (
                d < a &&
                  ((this.size += a - d),
                  c.push(new Uint8Array(e.subarray(d, a)))),
                n
              );
            }
          }),
          e
        );
      })();
    function f(e) {
      return new Uint8Array(new self.FileReaderSync().readAsArrayBuffer(e));
    }
    function g(t) {
      var n = t.split("/"),
        r = y(s[e[t]]),
        o = n[n.length - 1] + ".prefos";
      return { file: r, name: o };
    }
    function h() {
      return "/blobs/" + ++u + ".bin";
    }
    function y(e) {
      var t;
      e.buffer
        ? (t = [e.buffer])
        : e.parts
          ? (t = e.parts)
          : e.blob
            ? (t = [f(e.blob)])
            : (t = []);
      for (var n = [], r = [], o = 0; o < t.length && t[o].length === 0; ) o++;
      for (var a = 0, i = 0, l = []; o < t.length; ) {
        var s = t[o],
          u = s[a];
        if (
          (u === m
            ? i++
            : i >= d
              ? (r.push(new Uint8Array(l).buffer),
                n.push(i),
                (l = [u]),
                (i = 0))
              : (C(l, i, m), (i = 0), l.push(u)),
          ++a >= s.length)
        ) {
          a = 0;
          do o++;
          while (o < t.length && t[o].length === 0);
        }
      }
      i >= d
        ? (r.push(new Uint8Array(l).buffer), n.push(i))
        : (C(l, i, m),
          l.length > 0 && (r.push(new Uint8Array(l).buffer), i.push(0)));
      var c = new ArrayBuffer(4 + 8 * r.length),
        _ = new DataView(c);
      _.setUint32(0, c.byteLength - 4, p);
      for (var g = 0; g < r.length; g++) {
        var h = 4 + 8 * g;
        (_.setUint32(h, r[g].byteLength, p), _.setUint32(h + 4, n[g], p));
      }
      return new Blob(
        [
          new Uint8Array(
            "joe".split("").map(function (e) {
              return e.charCodeAt(0);
            }),
          ).buffer,
          new Uint8Array([1]).buffer,
          c,
        ].concat(r),
      );
    }
    function C(e, t, n) {
      for (var r = 0; r < t; r++) e.push(n);
    }
    function b(e) {
      if (typeof e == "number") return r("WAMedia.compiled")._malloc(e);
      if (typeof e == "string") {
        if (!/^[\x01-\x7F]*$/.test(e)) {
          var t = new Error("cannot malloc non-c-string " + e);
          throw (t.stack, t);
        }
        for (
          var n = r("WAMedia.compiled")._malloc(e.length + 1),
            o = r("WAMedia.compiled").HEAPU8,
            a = 0;
          a < e.length;
          a++
        )
          o[n + a] = e.charCodeAt(a);
        return ((o[n + e.length] = 0), n);
      } else {
        var i = new Uint8Array(e instanceof ArrayBuffer ? e : e.buffer),
          l = r("WAMedia.compiled")._malloc(i.length);
        return (r("WAMedia.compiled").HEAPU8.set(i, l), l);
      }
    }
    function v(e) {
      for (var t = [], n = r("WAMedia.compiled").HEAPU8, o = e; n[o]; o++)
        t.push(n[o]);
      return String.fromCharCode.apply(String, t);
    }
    function S(e, t) {
      var n = {};
      try {
        for (var o in e) n[o] = b(e[o]);
        return t(n);
      } finally {
        for (var a in n) r("WAMedia.compiled")._free(n[a]);
      }
    }
    ((l.namesToDesc = e),
      (l.descToFakeFiles = s),
      (l.FakeFile = _),
      (l.compressByFilename = g),
      (l.uniqFilename = h),
      (l.retrieveString = v),
      (l.raii = S));
  },
  98,
);
