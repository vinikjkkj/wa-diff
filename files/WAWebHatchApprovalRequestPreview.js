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
      L = "approval.footer",
      E = /\((\u2068?)(https:\/\/[^\s()[\]\u2068\u2069]+)(\u2069?)\)/g,
      k = new TextEncoder();
    function I(e) {
      return T(e).preview;
    }
    function T(e) {
      var t,
        n =
          (t = o("WAWebHatchJsonReaders").readArray(e, "blocks")) != null
            ? t
            : [],
        r = $(n);
      if (r == null) return { footer: null, preview: D(e, n) };
      var a = n.slice(0, -1);
      return { footer: N(r), preview: a.length > 0 ? D(e, a) : null };
    }
    function D(t, n) {
      var r = o("WAWebHatchJsonReaders").isObject(t) ? JSON.stringify(t) : null;
      if (r == null || te(r) > c) return null;
      var a = o("WAWebHatchJsonReaders").readInteger(t, "version");
      if (a == null || a < 1 || a > y) return null;
      var i = J(n, e, function (e) {
        return M(e, a);
      });
      return i == null
        ? null
        : {
            blocks: i,
            truncated:
              o("WAWebHatchJsonReaders").readBool(t, "truncated") === !0,
          };
    }
    function x(e) {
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
    function $(e) {
      var t = e.filter(P),
        n = t.length === 1 ? t[0] : null;
      return n != null &&
        n === e.at(-1) &&
        o("WAWebHatchJsonReaders").readField(n, "label") == null
        ? o("WAWebHatchJsonReaders").trimToNull(
            o("WAWebHatchJsonReaders").readTrimmedString(n, "text"),
          )
        : null;
    }
    function P(e) {
      return (
        o("WAWebHatchJsonReaders").readField(e, "type") === "text" &&
        o("WAWebHatchJsonReaders").readField(e, "key") === L
      );
    }
    function N(e) {
      return e.replace(E, function (e, t, n, r) {
        return "(" + t + "[" + n + "](" + n + ")" + r + ")";
      });
    }
    function M(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "type");
      if (n === "fields") {
        var r = J(o("WAWebHatchJsonReaders").readArray(e, "rows"), s, B);
        return r == null ? null : { kind: "fields", rows: r };
      }
      if (!Y(e)) return null;
      var a = o("WAWebHatchJsonReaders").readField(e, "label") != null,
        i = a ? X(e) : null;
      return a && i == null
        ? null
        : n === "text"
          ? w(e, i)
          : n === "list"
            ? A(e, i)
            : n === "links"
              ? t >= 2
                ? F(e, i)
                : null
              : n === "attachments" && t >= 2
                ? O(e, i, t)
                : null;
    }
    function w(e, t) {
      var n = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "text"),
      );
      return n == null ? null : { kind: "text", label: t, text: n };
    }
    function A(e, t) {
      var n = J(
        o("WAWebHatchJsonReaders").readArray(e, "items"),
        s,
        function (e) {
          return o("WATypeUtils").isString(e) && Z(e) ? e : null;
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
    function F(e, t) {
      var n = J(o("WAWebHatchJsonReaders").readArray(e, "items"), s, W);
      return n == null ? null : { kind: "links", label: t, links: n };
    }
    function O(e, t, n) {
      var r = J(
        o("WAWebHatchJsonReaders").readArray(e, "items"),
        u,
        function (e) {
          return q(e, n);
        },
      );
      return r == null
        ? null
        : { attachments: r, kind: "attachments", label: t };
    }
    function B(e) {
      var t = Y(e) ? X(e) : null,
        n = o("WAWebHatchJsonReaders").readField(e, "value");
      return t == null || !o("WATypeUtils").isString(n) || !Z(n)
        ? null
        : { label: t, value: n };
    }
    function W(e) {
      var t = X(e),
        n = o("WAWebHatchJsonReaders").readField(e, "url");
      return t == null || !o("WATypeUtils").isString(n) || te(n) > _ || !ee(n)
        ? null
        : { label: t, url: n };
    }
    function q(e, t) {
      var n = o("WAWebHatchJsonReaders").readField(e, "kind"),
        r = o("WAWebHatchJsonReaders").trimToNull(
          o("WAWebHatchJsonReaders").readTrimmedString(e, "file_name"),
        );
      if (
        !o("WATypeUtils").isString(n) ||
        !R.has(n) ||
        r == null ||
        ne(r) > f ||
        Array.from(r).some(j)
      )
        return null;
      var a = o("WAWebHatchJsonReaders").readField(e, "size_bytes") != null,
        i = o("WAWebHatchJsonReaders").readInteger(e, "size_bytes");
      if (a && !Q(i)) return null;
      var l = n === "image" || n === "video" ? V(e) : {};
      return babelHelpers.extends({}, U(e, t), l, {
        fileName: r,
        kind: n === "image" ? "image" : n === "video" ? "video" : "file",
        sizeBytes: i,
      });
    }
    function U(e, t) {
      var n = t >= C ? H(e) : null;
      return n != null ? { altText: n } : {};
    }
    function V(e) {
      var t = {},
        n = o("WAWebHatchJsonReaders").readObject(e, "resource"),
        r = o("WAWebHatchJsonReaders").readField(n, "url");
      if (!o("WATypeUtils").isString(r) || !z(r)) return t;
      t.resourceUrl = r;
      var a = G(n, "width"),
        i = G(n, "height");
      return (a != null && (t.width = a), i != null && (t.height = i), t);
    }
    function H(e) {
      var t = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "alt_text"),
      );
      return t != null && Z(t) && !Array.from(t).some(K) ? t : null;
    }
    function G(e, t) {
      var n = o("WAWebHatchJsonReaders").readInteger(e, t);
      return n != null && n >= 1 && n <= h ? n : null;
    }
    function z(e) {
      return te(e) > _ ||
        e !== e.trim() ||
        !e.startsWith(b) ||
        /[?#\\]/.test(e) ||
        Array.from(e).some(K)
        ? !1
        : e
            .slice(b.length)
            .split("/")
            .every(function (e) {
              return e !== "" && e !== "." && e !== "..";
            });
    }
    function j(e) {
      return e === "/" || e === "\\" || K(e);
    }
    function K(e) {
      var t,
        n = (t = e.codePointAt(0)) != null ? t : 0;
      return n < 32 || (n >= 127 && n <= 159);
    }
    function Q(e) {
      return e != null && e >= 0 && e <= g;
    }
    function X(e) {
      var t = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "label"),
      );
      return t != null && ne(t) <= m ? t : null;
    }
    function Y(e) {
      var t = o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, "key"),
      );
      return t != null && te(t) <= d;
    }
    function J(e, t, n) {
      if (e == null || e.length < 1 || e.length > t) return null;
      var r = [];
      for (var o of e) {
        var a = n(o);
        if (a == null) return null;
        r.push(a);
      }
      return r;
    }
    function Z(e) {
      return ne(e) <= p;
    }
    function ee(e) {
      try {
        var t = new URL(e);
        return t.protocol === "https:" && t.hostname !== "";
      } catch (e) {
        return !1;
      }
    }
    function te(e) {
      return k.encode(e).length;
    }
    function ne(e) {
      return Array.from(e).length;
    }
    ((l.decodeHatchApprovalRequestPreview = I),
      (l.decodeHatchApprovalRequestPreviewParts = T),
      (l.hatchApprovalFlatPreview = x));
  },
  98,
);
