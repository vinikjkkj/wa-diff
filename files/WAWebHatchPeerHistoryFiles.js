__d(
  "WAWebHatchPeerHistoryFiles",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "sandbox://",
      s = "file",
      u = 10,
      c = 50,
      d = 255,
      m = /[?#]/,
      p = /%[0-9A-Fa-f]{2}/,
      _ =
        /[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]+/,
      f = [
        [6155, 6157],
        [6159, 6159],
        [8204, 8205],
        [65024, 65039],
        [917760, 917999],
      ],
      g =
        /(?:[\0-\x1F\x7F-\x9F\xAD\u034F\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u115F\u1160\u17B4\u17B5\u180B-\u180F\u200B-\u200F\u2028-\u202E\u2060-\u206F\u2800\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|[\uDB40-\uDB43][\uDC00-\uDFFF])/,
      h = new TextEncoder();
    function y(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "resources");
      if (!Array.isArray(n)) return [];
      var r = new Map();
      for (var a of n.slice(0, c)) {
        var i = o("WAWebHatchJsonReaders").readString(a, "uri"),
          l =
            o("WAWebHatchJsonReaders").readField(a, "kind") === s && i != null
              ? C(i, t)
              : null;
        l != null && !r.has(l.path) && r.set(l.path, l);
      }
      return Array.from(r.values()).slice(0, u);
    }
    function C(t, n) {
      if (t.slice(0, e.length).toLowerCase() !== e) return null;
      var r = t.slice(e.length),
        o = m.test(r) ? null : v(r),
        a = "workspace/side-chats/" + n + "/shared/";
      if (o == null || !o.startsWith(a)) return null;
      var i = o.slice(a.length);
      if (!S(i)) return null;
      var l = i
          .split(_)
          .filter(function (e) {
            return e !== "";
          })
          .join(" "),
        s = R(l).replaceAll(" ", "");
      return s === "" || s === "." || s === ".."
        ? null
        : { extension: b(l), name: l, path: o };
    }
    function b(e) {
      var t = e.lastIndexOf("."),
        n = t <= 0 || t === e.length - 1 ? "" : e.slice(t + 1);
      return /[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]/.test(
        n,
      )
        ? ""
        : n.toLowerCase();
    }
    function v(e) {
      try {
        return (encodeURIComponent(e), decodeURIComponent(e));
      } catch (e) {
        return null;
      }
    }
    function S(e) {
      return (
        e !== "" &&
        e !== "." &&
        e !== ".." &&
        !/[/\\]/.test(e) &&
        h.encode(e).length <= d &&
        !g.test(R(e)) &&
        !p.test(e)
      );
    }
    function R(e) {
      return Array.from(e)
        .filter(function (e) {
          var t,
            n = (t = e.codePointAt(0)) != null ? t : 0;
          return !f.some(function (e) {
            var t = e[0],
              r = e[1];
            return n >= t && n <= r;
          });
        })
        .join("");
    }
    ((l.decodeHatchPeerHistoryFiles = y),
      (l.decodeHatchPeerSharedFile = C),
      (l.hatchPeerFileExtension = b));
  },
  98,
);
