__d(
  "WAWebHatchApprovalRequestPreview",
  ["WATypeUtils", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 8,
      s = 32,
      u = 40,
      c = 16 * 1024,
      d = 64,
      m = 80,
      p = 1024,
      _ = 2048,
      f = 255,
      g = Math.pow(2, 30),
      h = 32768,
      y = 3,
      C = 3,
      b = "sandbox://workspace/",
      v = ["connector_payload", "network_payload", "device_payload"],
      S = new Set(["{}", "[]", "null", '""']),
      R = new Set(["file", "image", "video"]),
      L = new TextEncoder();
    function E(t) {
      var n = o("WAWebHatchJsonReaders").isObject(t) ? JSON.stringify(t) : null;
      if (n == null || K(n) > c) return null;
      var r = o("WAWebHatchJsonReaders").readInteger(t, "version");
      if (r == null || r < 1 || r > y) return null;
      var a = G(
        o("WAWebHatchJsonReaders").readArray(t, "blocks"),
        e,
        function (e) {
          return I(e, r);
        },
      );
      return a == null
        ? null
        : {
            blocks: a,
            truncated:
              o("WAWebHatchJsonReaders").readBool(t, "truncated") === !0,
          };
    }
    function k(e) {
      for (var t of v) {
        var n = o("WAWebHatchJsonReaders").trimToNull(
          o("WAWebHatchJsonReaders").readTrimmedString(
            o("WAWebHatchJsonReaders").readObject(e, t),
            "payload_preview",
          ),
        );
        if (n != null && !S.has(n.replace(/\s/g, ""))) return n;
      }
      return null;
    }
    function I(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "type");
      if (n === "fields") {
        var r = G(o("WAWebHatchJsonReaders").readArray(e, "rows"), s, P);
        return r == null ? null : { kind: "fields", rows: r };
      }
      if (!H(e)) return null;
      var a = o("WAWebHatchJsonReaders").readField(e, "label") != null,
        i = a ? V(e) : null;
      return a && i == null
        ? null
        : n === "text"
          ? T(e, i)
          : n === "list"
            ? D(e, i)
            : n === "links"
              ? t >= 2
                ? x(e, i)
                : null
              : n === "attachments" && t >= 2
                ? $(e, i, t)
                : null;
    }
    function T(e, t) {
      var n = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "text"),
      );
      return n == null ? null : { kind: "text", label: t, text: n };
    }
    function D(e, t) {
      var n = G(
        o("WAWebHatchJsonReaders").readArray(e, "items"),
        s,
        function (e) {
          return o("WATypeUtils").isString(e) && z(e) ? e : null;
        },
      );
      return n == null
        ? null
        : {
            items: n,
            key: o("WAWebHatchJsonReaders").readTrimmedString(e, "key"),
            kind: "list",
            label: t,
          };
    }
    function x(e, t) {
      var n = G(o("WAWebHatchJsonReaders").readArray(e, "items"), s, N);
      return n == null ? null : { kind: "links", label: t, links: n };
    }
    function $(e, t, n) {
      var r = G(
        o("WAWebHatchJsonReaders").readArray(e, "items"),
        u,
        function (e) {
          return M(e, n);
        },
      );
      return r == null
        ? null
        : { attachments: r, kind: "attachments", label: t };
    }
    function P(e) {
      var t = H(e) ? V(e) : null,
        n = o("WAWebHatchJsonReaders").readField(e, "value");
      return t == null || !o("WATypeUtils").isString(n) || !z(n)
        ? null
        : { label: t, value: n };
    }
    function N(e) {
      var t = V(e),
        n = o("WAWebHatchJsonReaders").readField(e, "url");
      return t == null || !o("WATypeUtils").isString(n) || K(n) > _ || !j(n)
        ? null
        : { label: t, url: n };
    }
    function M(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "kind"),
        r = o("WAWebHatchJsonReaders").trimToNull(
          o("WAWebHatchJsonReaders").readTrimmedString(e, "file_name"),
        );
      if (
        !o("WATypeUtils").isString(n) ||
        !R.has(n) ||
        r == null ||
        Q(r) > f ||
        Array.from(r).some(W)
      )
        return null;
      var a = o("WAWebHatchJsonReaders").readField(e, "size_bytes") != null,
        i = o("WAWebHatchJsonReaders").readInteger(e, "size_bytes");
      if (a && !U(i)) return null;
      var l = n === "image" || n === "video" ? A(e) : {};
      return babelHelpers.extends({}, w(e, t), l, {
        fileName: r,
        kind: n === "image" ? "image" : n === "video" ? "video" : "file",
        sizeBytes: i,
      });
    }
    function w(e, t) {
      var n = t >= C ? F(e) : null;
      return n != null ? { altText: n } : {};
    }
    function A(e) {
      var t = {},
        n = o("WAWebHatchJsonReaders").readObject(e, "resource"),
        r = o("WAWebHatchJsonReaders").readField(n, "url");
      if (!o("WATypeUtils").isString(r) || !B(r)) return t;
      t.resourceUrl = r;
      var a = O(n, "width"),
        i = O(n, "height");
      return (a != null && (t.width = a), i != null && (t.height = i), t);
    }
    function F(e) {
      var t = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "alt_text"),
      );
      return t != null && z(t) && !Array.from(t).some(q) ? t : null;
    }
    function O(e, t) {
      var n = o("WAWebHatchJsonReaders").readInteger(e, t);
      return n != null && n >= 1 && n <= h ? n : null;
    }
    function B(e) {
      return K(e) > _ ||
        e !== e.trim() ||
        !e.startsWith(b) ||
        /[?#\\]/.test(e) ||
        Array.from(e).some(q)
        ? !1
        : e
            .slice(b.length)
            .split("/")
            .every(function (e) {
              return e !== "" && e !== "." && e !== "..";
            });
    }
    function W(e) {
      return e === "/" || e === "\\" || q(e);
    }
    function q(e) {
      var t,
        n = (t = e.codePointAt(0)) != null ? t : 0;
      return n < 32 || (n >= 127 && n <= 159);
    }
    function U(e) {
      return e != null && e >= 0 && e <= g;
    }
    function V(e) {
      var t = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "label"),
      );
      return t != null && Q(t) <= m ? t : null;
    }
    function H(e) {
      var t = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "key"),
      );
      return t != null && K(t) <= d;
    }
    function G(e, t, n) {
      if (e == null || e.length < 1 || e.length > t) return null;
      var r = [];
      for (var o of e) {
        var a = n(o);
        if (a == null) return null;
        r.push(a);
      }
      return r;
    }
    function z(e) {
      return Q(e) <= p;
    }
    function j(e) {
      try {
        var t = new URL(e);
        return t.protocol === "https:" && t.hostname !== "";
      } catch (e) {
        return !1;
      }
    }
    function K(e) {
      return L.encode(e).length;
    }
    function Q(e) {
      return Array.from(e).length;
    }
    ((l.decodeHatchApprovalRequestPreview = E),
      (l.hatchApprovalFlatPreview = k));
  },
  98,
);
