__d(
  "MAIBAGeoPreambleLayout",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "server:mbs-gp1-preamble",
      l = e + ":segment-end",
      s = "MAIBAContentComponentToolCall",
      u = "MAIBAContentComponentParagraph",
      c = new Set([
        u,
        "MAIBAContentComponentText",
        "MAIBAContentComponentInlineTWE",
        "MAIBAContentComponentH1",
        "MAIBAContentComponentH2",
        "MAIBAContentComponentH3",
        "MAIBAContentComponentH4",
        "MAIBAContentComponentH5",
        "MAIBAContentComponentH6",
        "MAIBAContentComponentBlockquote",
        "MAIBAContentComponentOrderedList",
        "MAIBAContentComponentUnorderedList",
        "MAIBAContentComponentTable",
      ]);
    function d(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : null;
    }
    function m(e) {
      if (e == null) return null;
      try {
        return JSON.parse(e);
      } catch (e) {
        return null;
      }
    }
    function p(e) {
      var t;
      return typeof e == "string"
        ? d((t = d(m(e))) == null ? void 0 : t.response_segment)
        : null;
    }
    function _(t, n, r) {
      return (
        t != null &&
        t.source === "message_update" &&
        t.kind === "preamble" &&
        t.segment_id === e &&
        t.boundary === n &&
        (t.status === "completed" || (r && t.status === "started"))
      );
    }
    function f(t) {
      var n,
        r,
        o =
          (n = d((r = d(t)) == null ? void 0 : r.layout)) == null
            ? void 0
            : n.sections;
      if (!Array.isArray(o)) return null;
      var a = [],
        i = !1;
      for (var c of o) {
        var m,
          f = (m = d(c)) == null ? void 0 : m.blocks;
        if (!Array.isArray(f)) {
          i = !0;
          continue;
        }
        a.push.apply(a, f);
      }
      var g = -1,
        h = -1;
      for (var y of a.entries()) {
        var C = y[0],
          b = y[1],
          v = d(b);
        if (!(v == null || v.type !== s)) {
          var S = d(v.properties),
            R = S == null ? void 0 : S.tool_call_id,
            L =
              (S == null ? void 0 : S.tool_name) === "message_update"
                ? p(S.tool_call_args)
                : null;
          if (R !== e && R !== l) {
            i || (i = (L == null ? void 0 : L.segment_id) === e);
            continue;
          }
          var E = S == null ? void 0 : S.tool_result;
          R === e
            ? (i ||
                (i =
                  g !== -1 ||
                  !_(L, "start", !0) ||
                  (E != null && E !== "" && !_(p(E), "start", !1))),
              g === -1 && (g = C))
            : (i ||
                (i =
                  h !== -1 ||
                  g === -1 ||
                  !_(L, "end", !1) ||
                  (E != null && E !== "" && !_(p(E), "end", !1))),
              h === -1 && (h = C));
        }
      }
      if (g === -1 && h === -1) return null;
      var k = h !== -1 && g > h,
        I = k ? 0 : g + 1,
        T = h === -1 || k ? a.length : h;
      return i ||
        !a.slice(I, T).every(function (e) {
          var t;
          return ((t = d(e)) == null ? void 0 : t.type) === u;
        })
        ? { blocks: a, from: I, to: T, kind: "invalid" }
        : {
            blocks: a,
            from: I,
            to: T,
            kind: h === -1 ? "pending" : "confirmed",
          };
    }
    function g(e) {
      var t,
        n,
        r,
        o =
          (t = d(
            (n = d((r = d(e)) == null ? void 0 : r.properties)) == null
              ? void 0
              : n.content,
          )) == null
            ? void 0
            : t.$t;
      return typeof o == "number" ? o : null;
    }
    function h(e, t) {
      if (Array.isArray(e))
        return e.some(function (e) {
          return h(e, t);
        });
      var n = d(e);
      if (n == null || (typeof n.type == "string" && !c.has(n.type))) return !1;
      var r = n.$t;
      if (typeof r == "number" && Number.isInteger(r)) {
        var o, a;
        return (
          ((o =
            (a = t[r]) == null || (a = a.text) == null
              ? void 0
              : a.trim().length) != null
            ? o
            : 0) > 0
        );
      }
      return Object.values(n).some(function (e) {
        return h(e, t);
      });
    }
    function y(e, t) {
      var n = f(m(e));
      return n == null
        ? !1
        : !n.blocks.some(function (e, r) {
            return r <= n.to ? !1 : h(e, t);
          });
    }
    ((i.MAIBA_GEO_PARAGRAPH_TYPE = u),
      (i.MAIBA_GEO_MODEL_TEXT_BLOCK_TYPES = c),
      (i.getMAIBAGeoPreambleLayout = f),
      (i.getMAIBAGeoLayoutTextIndex = g),
      (i.isMAIBAGeoPreambleOnlyResponse = y));
  },
  66,
);
