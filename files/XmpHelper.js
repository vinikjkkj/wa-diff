__d(
  "XmpHelper",
  ["crc32"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
      s = [137, 80, 78, 71, 13, 10, 26, 10],
      u = [255, 216],
      c = "iTXt",
      d = "XML:com.adobe.xmp\0\0\0\0\0",
      m = "http://ns.adobe.com/xap/1.0/\0",
      p = -1;
    function _(e, t, n) {
      var r = L(e),
        o =
          /<?GPano:CroppedAreaImage[A-Za-z]+.\"?\d+\"?(<\/GPano:CroppedAreaImage[A-Za-z]+>)?/gm,
        a =
          /<?GPano:FullPano[A-Za-z]+.\"?\d+\"?(<\/GPano:FullPano[A-Za-z]+>)?/gm,
        i = /<?GPano:ProjectionType.\"?.*\"?(\/GPano:ProjectionType)?/gm,
        l = t.replace(o, "").replace(a, "").replace(i, ""),
        s;
      if ((v(r) ? (s = g(r, l)) : b(r) && (s = f(r, l)), s == null))
        return n(null);
      var u = new Image();
      ((u.src = s),
        (u.onerror = function () {
          return n(null);
        }),
        (u.onload = function () {
          return n(s);
        }));
    }
    function f(e, t) {
      var n = C(m + t);
      if (n.length > 65535) return null;
      var r = n.length + 2,
        o = [e[0], e[1], 255, 225].concat(y(r), n, e.slice(2));
      return R(o);
    }
    function g(e, t) {
      var n = d + t,
        o = C(n),
        a = h(r("crc32")(c + n)),
        i = [].concat(e.slice(0, 33), h(o.length), C(c), o, a, e.slice(33));
      return R(i);
    }
    function h(e) {
      return [
        (e & 4278190080) >>> 24,
        (e & 16711680) >>> 16,
        (e & 65280) >>> 8,
        e & 255,
      ];
    }
    function y(e) {
      return [(e & 65280) >>> 8, e & 255];
    }
    function C(e) {
      var t = [],
        n = 0;
      for (n = 0; n < e.length; n++) t.push(e.charCodeAt(n));
      return t;
    }
    function b(e) {
      return S(e.slice(0, u.length), u);
    }
    function v(e) {
      return S(e.slice(0, s.length), s);
    }
    function S(e, t) {
      return e.toString() === t.toString();
    }
    function R(t) {
      var n = "",
        r,
        o,
        a,
        i,
        l,
        s,
        u,
        c = 0;
      do
        ((r = t[c++]),
          (o = t[c++]),
          (a = t[c++]),
          (i = r >> 2),
          (l = ((r & 3) << 4) | (o >> 4)),
          (s = ((o & 15) << 2) | (a >> 6)),
          (u = a & 63),
          isNaN(o) ? (s = u = 64) : isNaN(a) && (u = 64),
          (n += e.charAt(i) + e.charAt(l) + e.charAt(s) + e.charAt(u)));
      while (c < t.length);
      var d = "";
      return (
        v(t) ? (d = "data:image/png;base64,") : (d = "data:image/jpeg;base64,"),
        d + n
      );
    }
    function L(t) {
      var n,
        r,
        o,
        a,
        i,
        l,
        s,
        u = 0,
        c = [],
        d = t.replace(/^data\:image\/(jpeg|png);base64,/, "");
      do
        ((a = e.indexOf(d.charAt(u++))),
          (i = e.indexOf(d.charAt(u++))),
          (l = e.indexOf(d.charAt(u++))),
          (s = e.indexOf(d.charAt(u++))),
          (n = (a << 2) | (i >> 4)),
          (r = ((i & 15) << 4) | (l >> 2)),
          (o = ((l & 3) << 6) | s),
          c.push(n),
          l !== 64 && c.push(r),
          s !== 64 && c.push(o));
      while (u < d.length);
      return c;
    }
    function E(e, n) {
      if (!t.FileReader) return n(null);
      var r = new FileReader();
      (r.addEventListener(
        "load",
        function () {
          n(r.result);
        },
        !1,
      ),
        t.DataView ? r.readAsArrayBuffer(e) : r.readAsBinaryString(e));
    }
    function k(e, t) {
      try {
        E(e, function (e) {
          if (e == null) return t(null);
          var n = T(e);
          t(n);
        });
      } catch (e) {
        t(null);
      }
    }
    function I(e, t, n) {
      var r = "<?xpacket",
        o = /<\?xpacket end=[\"\'][rw][\"\']\?>/,
        a = e,
        i = t,
        l = 0;
      e === p && (a = n.indexOf(r));
      var s = o.exec(n);
      return (s !== null && ((i = s.index), (l = s[0].length)), [a, i, l]);
    }
    function T(e) {
      for (
        var t = e instanceof ArrayBuffer ? new DataView(e) : e,
          n = 1024 * 1024,
          r = e instanceof ArrayBuffer ? e.byteLength : e.length,
          o = 0,
          a = "",
          i = p,
          l = p,
          s = 0;
        o < r;
      ) {
        ((a += D(t, o, n, r)), (o += n));
        var u = I(i, l, a);
        if (((i = u[0]), (l = u[1]), (s = u[2]), i !== p && l !== p)) break;
        i === p && (a = "");
      }
      return i === p || l === p ? null : a.slice(i, l + s);
    }
    function D(e, t, n, r) {
      return typeof e == "string" ? $(e, t, n, r) : x(e, t, n, r);
    }
    function x(e, t, n, r) {
      for (var o = "", a = t; a < t + n && a < r; a++)
        o += String.fromCharCode(e.getUint8(a));
      return o;
    }
    function $(e, t, n, r) {
      return e.substring(t, t + n);
    }
    ((l.ALPHABET = e),
      (l.PNG_BYTES_SIGNATURE = s),
      (l.JPG_BYTES_SIGNATURE = u),
      (l.PNG_XMP_CHUNK_NAME = c),
      (l.PNG_XMP_KEYWORD = d),
      (l.JPG_XMP_KEYWORD = m),
      (l.INDEX_NOT_FOUND = p),
      (l.insertXmp = _),
      (l.insertXmpForJpg = f),
      (l.insertXmpForPng = g),
      (l.intTo4ByteArray = h),
      (l.intTo2ByteArray = y),
      (l.stringToByteArray = C),
      (l.isJpg = b),
      (l.isPng = v),
      (l.arrayEqual = S),
      (l.encode64 = R),
      (l.decode64 = L),
      (l.convertFileToBuffer = E),
      (l.readFromFile = k),
      (l.findXmpIndexes = I),
      (l.getXmp = T),
      (l.getChunk = D),
      (l.getChunkFromData = x),
      (l.getChunkFromString = $));
  },
  98,
);
