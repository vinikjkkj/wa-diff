__d(
  "MAIBAResponseInlineProgressChunks",
  ["actionabilityTools"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "response_segment",
      s = "tool_update",
      u = "progress_update",
      c = "message_update",
      d = "analysis_summarizer";
    function m(e) {
      if (e == null) return null;
      try {
        var t = JSON.parse(e);
        return t == null || typeof t != "object" || Array.isArray(t) ? null : t;
      } catch (e) {
        return null;
      }
    }
    function p(e) {
      var t = e.tool_call_id;
      if (e.tool_name !== u || t == null) return null;
      var n = m(e.tool_result),
        r = n == null ? void 0 : n[s];
      if (r == null || typeof r != "object" || Array.isArray(r)) return null;
      var o = r,
        a = o == null ? void 0 : o.tool_title,
        i = o == null ? void 0 : o.tool_summary;
      return typeof a != "string" || typeof i != "string"
        ? null
        : {
            isCompleted: e.is_completed === !0,
            kind: "tool_update",
            toolCallId: t,
            toolSummary: i,
            toolTitle: a,
          };
    }
    function _(t) {
      var n = m(t),
        r = n == null ? void 0 : n[e];
      return r != null && typeof r == "object" && !Array.isArray(r);
    }
    function f(e) {
      return e.tool_name !== c && e.tool_name !== d
        ? !1
        : _(e.tool_call_args) || _(e.tool_result);
    }
    function g(t) {
      var n = m(t),
        r = n == null ? void 0 : n[e];
      if (r == null || typeof r != "object" || Array.isArray(r)) return null;
      var o = r,
        a = o.kind,
        i = o.boundary,
        l = o.segment_id;
      return o.source !== "message_update" ||
        (o.status !== "started" && o.status !== "completed") ||
        (a !== "preamble" && a !== "key_evidence") ||
        (i !== "start" && i !== "end") ||
        (i === "end" && o.status !== "completed") ||
        typeof l != "string" ||
        l.trim() === ""
        ? null
        : { boundary: i, kind: a, segmentID: l };
    }
    function h(e) {
      var t = g(e.tool_call_args),
        n = g(e.tool_result);
      if (
        e.tool_name !== c ||
        (_(e.tool_call_args) && t == null) ||
        (_(e.tool_result) && n == null) ||
        (t != null &&
          n != null &&
          (t.kind !== n.kind ||
            t.boundary !== n.boundary ||
            t.segmentID !== n.segmentID))
      )
        return null;
      var r = n != null ? n : t;
      return r == null ||
        e.tool_call_id !==
          (r.boundary === "end" ? r.segmentID + ":segment-end" : r.segmentID)
        ? null
        : r;
    }
    function y(e, t) {
      var n;
      for (var r of e) {
        var o = t.get(r);
        if (o == null) return;
        if (n == null) n = o;
        else if (n !== o) return;
      }
      return n;
    }
    function C(e, t) {
      var n;
      for (var r of e) {
        var o = t.get(r);
        if (o == null || (n != null && n !== o)) return;
        n = o;
      }
      return n;
    }
    function b(e) {
      var t = [];
      for (var n of (r = e.entity_ranges) != null ? r : []) {
        var r,
          o = n == null ? void 0 : n.entity;
        (o == null ? void 0 : o.__typename) === "XFBToolCallObject" &&
          t.push({
            __typename: o.__typename,
            is_completed: o.is_completed,
            tool_call_args: o.tool_call_args,
            tool_call_id: o.tool_call_id,
            tool_name: o.tool_name,
            tool_result: o.tool_result,
          });
      }
      return t;
    }
    function v(e, t, n) {
      if (e == null || e.offset == null) return e;
      var r = e.offset,
        o = e.length;
      if (o == null)
        return r >= t && r < n
          ? babelHelpers.extends({}, e, { offset: r - t })
          : null;
      var a = r + o;
      if (a <= t || r >= n) return null;
      var i = Math.max(r, t),
        l = Math.min(a, n);
      return babelHelpers.extends({}, e, { length: l - i, offset: i - t });
    }
    function S(e, t, n, r) {
      var o, a;
      return babelHelpers.extends({}, e, {
        entity_ranges:
          (o = e.entity_ranges) == null
            ? void 0
            : o
                .map(function (e) {
                  return v(e, n, r);
                })
                .filter(Boolean),
        inline_style_ranges:
          (a = e.inline_style_ranges) == null
            ? void 0
            : a
                .map(function (e) {
                  return v(e, n, r);
                })
                .filter(Boolean),
        text: t.slice(n, r).join(""),
      });
    }
    function R(e) {
      var t = e.text;
      if (typeof t != "string") return I(e);
      var n = Array.from(t);
      for (var r of (o = e.entity_ranges) != null ? o : []) {
        var o,
          a = r == null ? void 0 : r.entity;
        if ((a == null ? void 0 : a.__typename) !== "XFBToolCallObject")
          return !0;
        var i = r == null ? void 0 : r.offset,
          l = r == null ? void 0 : r.length;
        if (!(i == null || l == null))
          for (
            var s = Math.max(0, i), u = Math.min(i + l, n.length), c = s;
            c < u;
            c++
          )
            n[c] = " ";
      }
      return n.join("").trim() !== "";
    }
    function L(e, t) {
      var n = e == null ? void 0 : e.offset,
        r = e == null ? void 0 : e.length;
      return t.length === 0
        ? n === 0 && r === 0
        : n != null && Number.isInteger(n) && n >= 0 && r === 1 && t[n] === " ";
    }
    function E(e, t) {
      var n,
        r = ((n = e.entity_ranges) != null ? n : []).filter(function (e) {
          var t;
          return (
            (e == null || (t = e.entity) == null ? void 0 : t.__typename) ===
            "XFBToolCallObject"
          );
        });
      return r.some(function (e, n) {
        var o = e == null ? void 0 : e.entity;
        if (o == null || !f(o)) return !1;
        var a = e == null ? void 0 : e.offset,
          i = e == null ? void 0 : e.length;
        return a == null || i == null || !L(e, t)
          ? !0
          : i > 0 &&
              r.some(function (e, t) {
                var r = e == null ? void 0 : e.offset,
                  o = e == null ? void 0 : e.length;
                return (
                  n !== t &&
                  r != null &&
                  o != null &&
                  o > 0 &&
                  a < r + o &&
                  r < a + i
                );
              });
      });
    }
    function k(e, t, n) {
      var r;
      if (t.length === 0) return [e];
      var o = (r = e.entity_ranges) != null ? r : [],
        a = o.some(function (e) {
          var t = e == null ? void 0 : e.entity;
          return (
            (t == null ? void 0 : t.__typename) === "XFBToolCallObject" &&
            n({
              __typename: t.__typename,
              is_completed: t.is_completed,
              tool_call_args: t.tool_call_args,
              tool_call_id: t.tool_call_id,
              tool_name: t.tool_name,
              tool_result: t.tool_result,
            }) &&
            ((e == null ? void 0 : e.offset) == null ||
              (e == null ? void 0 : e.length) == null ||
              e.length <= 0)
          );
        });
      if (a) return [e];
      var i = o
        .filter(function (e) {
          var t = e == null ? void 0 : e.entity;
          return (
            (t == null ? void 0 : t.__typename) === "XFBToolCallObject" &&
            (e == null ? void 0 : e.offset) != null &&
            (e == null ? void 0 : e.length) != null &&
            e.length > 0 &&
            n({
              __typename: t.__typename,
              is_completed: t.is_completed,
              tool_call_args: t.tool_call_args,
              tool_call_id: t.tool_call_id,
              tool_name: t.tool_name,
              tool_result: t.tool_result,
            })
          );
        })
        .sort(function (e, t) {
          var n, r;
          return (
            ((n = e == null ? void 0 : e.offset) != null ? n : 0) -
            ((r = t == null ? void 0 : t.offset) != null ? r : 0)
          );
        });
      if (i.length === 0) return [e];
      var l = [],
        s = 0;
      for (var u of i) {
        var c = u == null ? void 0 : u.offset,
          d = u == null ? void 0 : u.length;
        if (!(c == null || d == null)) {
          if (c > s) {
            var m = S(e, t, s, c);
            (R(m) || I(m)) && l.push(m);
          }
          var p = Math.min(t.length, c + d),
            _ = Math.max(c, s);
          _ >= p || (l.push(S(e, t, _, p)), (s = p));
        }
      }
      if (s < t.length) {
        var f = S(e, t, s, t.length);
        (R(f) || I(f)) && l.push(f);
      }
      return l;
    }
    function I(e) {
      for (var t of (n = e.entity_ranges) != null ? n : []) {
        var n,
          r = t == null ? void 0 : t.entity;
        if (
          r != null &&
          (r.__typename !== "XFBToolCallObject" ||
            !f({
              __typename: r.__typename,
              is_completed: r.is_completed,
              tool_call_args: r.tool_call_args,
              tool_call_id: r.tool_call_id,
              tool_name: r.tool_name,
              tool_result: r.tool_result,
            }))
        )
          return !0;
      }
      return !1;
    }
    function T(e) {
      var t,
        n = (t = e.entity_ranges) != null ? t : [],
        r = n.filter(function (e) {
          var t = e == null ? void 0 : e.entity;
          return (t == null ? void 0 : t.__typename) !== "XFBToolCallObject"
            ? !0
            : !f({
                __typename: t.__typename,
                is_completed: t.is_completed,
                tool_call_args: t.tool_call_args,
                tool_call_id: t.tool_call_id,
                tool_name: t.tool_name,
                tool_result: t.tool_result,
              });
        });
      return r.length === n.length
        ? e
        : babelHelpers.extends({}, e, { entity_ranges: r });
    }
    function D(e) {
      var t = e.text;
      return (typeof t == "string" && t.trim() !== "") || I(e);
    }
    function x(e, t) {
      if (e == null || e.offset == null) return e;
      var n = e.offset,
        r = Math.max(0, n - t),
        o = e.length;
      if (o == null) return babelHelpers.extends({}, e, { offset: r });
      var a = Math.max(0, n + o - t),
        i = a - r;
      return i <= 0
        ? null
        : babelHelpers.extends({}, e, { length: i, offset: r });
    }
    function $(e) {
      var t,
        n,
        r,
        a,
        i = e.text;
      if (typeof i != "string") return e;
      var l =
          (t = (n = i.match(/^[\t\n\r ]+/)) == null ? void 0 : n[0].length) !=
          null
            ? t
            : 0,
        s = l;
      for (var u of (c = e.entity_ranges) != null ? c : []) {
        var c,
          d = u == null ? void 0 : u.entity,
          m = u == null ? void 0 : u.offset,
          p = u == null ? void 0 : u.length;
        (d == null ? void 0 : d.__typename) === "XFBToolCallObject" &&
          m != null &&
          p != null &&
          p > 0 &&
          m >= 0 &&
          m < s &&
          o("actionabilityTools").shouldRenderToolInActionabilitySection(
            d.tool_name,
            !1,
            d.tool_result,
          ) &&
          (s = m);
      }
      return s === 0
        ? e
        : babelHelpers.extends({}, e, {
            entity_ranges:
              (r = e.entity_ranges) == null
                ? void 0
                : r
                    .map(function (e) {
                      return x(e, s);
                    })
                    .filter(Boolean),
            inline_style_ranges:
              (a = e.inline_style_ranges) == null
                ? void 0
                : a
                    .map(function (e) {
                      return x(e, s);
                    })
                    .filter(Boolean),
            text: i.slice(s),
          });
    }
    function P(e, t) {
      for (var n of e) {
        var r = t(n);
        if (r != null) return r;
      }
      return null;
    }
    function N(e, t, n, r) {
      if (e == null) return r;
      var o = t.indexOf(n),
        a = e.findIndex(function (e) {
          return e.toolCallId === n;
        });
      if (o === -1 || a === -1) return r;
      var i = t[o + 1];
      if (i == null) return e.slice(a);
      var l = e.findIndex(function (e) {
        return e.toolCallId === i;
      });
      return l === -1 || l <= a ? r : e.slice(a, l);
    }
    function M(e, t) {
      var n = [],
        r = null;
      for (var o of e) {
        var a = b(o),
          i = P(a, t);
        if (i != null) {
          r == null && ((r = i.toolCallId), n.push(i.toolCallId));
          continue;
        }
        if (r != null) {
          if (a.some(f)) {
            var l = T(o);
            R(l) && (r = null);
            continue;
          }
          R(o) && (r = null);
        }
      }
      return n;
    }
    function w(e) {
      var t = [],
        n = [],
        r = null;
      for (var o of e) {
        var a = b(o).some(function (e) {
          return !f(e);
        });
        (r != null && r !== a && (t.push(n), (n = [])), n.push(o), (r = a));
      }
      return (n.length > 0 && t.push(n), t);
    }
    function A(e, t, n) {
      var r = e[e.length - 1];
      if ((r == null ? void 0 : r.type) === "blocks") {
        var o = w(r.blocks);
        if (!(o.length <= 1)) {
          e.pop();
          for (var a of o)
            e.push({
              blocks: a,
              id: e.length === 0 || o[0] === a ? r.id : "blocks-" + e.length,
              preambleSegmentID: C(a, n),
              segmentKind: y(a, t),
              type: "blocks",
            });
        }
      }
    }
    function F(e, t, n) {
      var r, o, a;
      if (
        ((r = (o = e.entity_ranges) == null ? void 0 : o.length) != null
          ? r
          : 0) === 0
      )
        return [e];
      var i = Array.from((a = e.text) != null ? a : ""),
        l = E(e, i),
        s = l ? T(e) : e,
        u = k(s, i, t);
      if (!l) return u;
      var c = u.length > 0 ? u : [s];
      for (var d of c) n.add(d);
      return c;
    }
    function O(e, t, n) {
      n === void 0 && (n = !0);
      var r = [],
        o = [],
        a = [],
        i = [],
        l = new Map(
          (t != null ? t : []).map(function (e) {
            return [e.toolCallId, e];
          }),
        ),
        s = null,
        u = null,
        c = [],
        d = new WeakMap(),
        m = new WeakMap(),
        _ = function (t) {
          var e;
          if (
            (t === void 0 && (t = null),
            s != null &&
              ((e = t) == null ? void 0 : e.boundary) === "end" &&
              t.segmentID === u &&
              t.kind === s)
          ) {
            var n = s;
            for (var r of c) d.set(r, n);
          }
          ((c = []), (s = null), (u = null));
        },
        g = function (t) {
          if (!n) return null;
          var e = t.tool_call_id;
          if (e != null) {
            var r = l.get(e);
            if (r != null) return r;
          }
          return p(t);
        },
        v = new WeakSet(),
        S = e.flatMap(function (e) {
          return F(
            e,
            function (e) {
              return f(e) || g(e) != null;
            },
            v,
          );
        }),
        E = M(S, g),
        k = function () {
          o.length !== 0 &&
            (r.push({
              blocks: o,
              id: "blocks-" + r.length,
              preambleSegmentID: C(o, m),
              segmentKind: y(o, d),
              type: "blocks",
            }),
            (o = []));
        },
        x = function () {
          var e;
          if (i.length !== 0) {
            var n = [].concat(i);
            i.length = 0;
            var o = (e = n[0]) == null ? void 0 : e.toolCallId,
              a = o != null ? N(t, E, o, n) : n,
              l = a[0];
            l != null &&
              r.push({
                id: "progress-" + l.toolCallId,
                steps: a,
                type: "progress",
              });
          }
        },
        w = function (t, n) {
          var e = function (t) {
              n === void 0
                ? s != null &&
                  (c.push(t), s === "preamble" && u != null && m.set(t, u))
                : n != null && d.set(t, n);
            },
            r = t.text;
          if (I(t) && (typeof r != "string" || r.trim() === "")) {
            (o.push(t), e(t));
            return;
          }
          var a = $(t);
          D(a) && (o.push(a), e(a));
        },
        O = function () {
          x();
          for (var e of a) {
            var t = e.block,
              n = e.segmentKindOverride;
            w(t, n);
          }
          a = [];
        };
      for (var B of S) {
        v.has(B) && _();
        var W = b(B),
          q = P(W, g);
        if (q != null) {
          (_(), k(), i.push(q));
          continue;
        }
        if (W.some(f)) {
          var U,
            V,
            H = W.filter(f),
            G =
              (U = B.entity_ranges) == null
                ? void 0
                : U.find(function (e) {
                    var t = e == null ? void 0 : e.entity;
                    return (
                      (t == null ? void 0 : t.__typename) ===
                        "XFBToolCallObject" && f(t)
                    );
                  }),
            z =
              W.length === 1 && L(G, Array.from((V = B.text) != null ? V : ""))
                ? h(H[0])
                : null,
            j = T(B);
          (_((z == null ? void 0 : z.boundary) === "end" ? z : null),
            R(j)
              ? (O(), k(), w(j, null))
              : D(j)
                ? i.length > 0
                  ? a.push({ block: j, segmentKindOverride: null })
                  : w(j, null)
                : (k(),
                  (z == null ? void 0 : z.boundary) === "start" &&
                    ((s = z.kind), (u = z.segmentID))));
          continue;
        }
        if (i.length > 0 && !R(B)) {
          W.length > 0 &&
            (_(), a.push({ block: B, segmentKindOverride: null }));
          continue;
        }
        var K = s != null && W.length === 0 && a.length > 0;
        (O(), K && k(), W.length > 0 ? (_(), w(B, null)) : w(B));
      }
      (O(), k());
      var Q = e.some(function (e) {
        return b(e).some(function (e) {
          return !f(e);
        });
      });
      return (
        !r.some(function (e) {
          return e.type === "progress";
        }) &&
          (n || !Q) &&
          t != null &&
          t.length > 0 &&
          r.unshift({
            id: "progress-" + t[0].toolCallId,
            steps: t,
            type: "progress",
          }),
        A(r, d, m),
        r
      );
    }
    l.default = O;
  },
  98,
);
