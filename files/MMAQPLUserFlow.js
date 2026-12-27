__d(
  "MMAQPLUserFlow",
  [
    "MMAPlatformNonCriticalErrorCodes",
    "QPLE2E",
    "QPLUserFlow",
    "SecuredActionUtils",
    "XHRHttpError",
    "err",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      (t === void 0 && (t = {}),
        (t.enableE2ETracing = !0),
        r("QPLUserFlow").start(e, t),
        (n = t.joinOptions) != null &&
          n.joinId &&
          r("QPLUserFlow").addAlignmentPointForJoin(e, 0, {
            instanceKey: t.instanceKey,
            timestamp: t.timestamp,
          }));
    }
    var s = "joined_lifecycle_failure";
    function u(e, t) {
      r("QPLUserFlow").start(
        e,
        babelHelpers.extends({}, t, {
          cancelOnUnload: !1,
          enableE2ETracing: !0,
        }),
      );
    }
    function c(e, t) {
      (t === void 0 && (t = {}),
        r("QPLUserFlow").endSuccess(
          e,
          babelHelpers.extends({}, t, { partialCompleteForFurtherJoin: !0 }),
        ));
    }
    function d(e, t) {
      (t === void 0 && (t = {}), r("QPLUserFlow").endSuccess(e, t));
    }
    function m(e, t) {
      (t === void 0 && (t = {}), r("QPLUserFlow").endCancel(e, t));
    }
    function p(e, t) {
      (t === void 0 && (t = {}), r("QPLUserFlow").endFailure(e, s, t));
    }
    function _(e, t, n) {
      (n === void 0 && (n = {}), r("QPLUserFlow").addPoint(e, t, n));
    }
    function f(e, t, n) {
      r("QPLUserFlow").addAlignmentPointForJoin(e, t, n);
    }
    function g(e, t) {
      (t === void 0 && (t = {}),
        t.joinID != null &&
          r("QPLUserFlow").addAlignmentPointForJoin(e, 3, {
            instanceKey: t.instanceKey,
            timestamp: t.timestamp,
          }),
        r("QPLUserFlow").endSuccess(e, {
          annotations: t.annotations,
          instanceKey: t.instanceKey,
          timestamp: t.timestamp,
        }));
    }
    function h(e, t) {
      (t === void 0 && (t = {}),
        t.joinID != null &&
          r("QPLUserFlow").addAlignmentPointForJoin(e, 3, {
            instanceKey: t.instanceKey,
            timestamp: t.timestamp,
          }),
        r("QPLUserFlow").endCancel(e, {
          annotations: t.annotations,
          cancelReason: t.cancelReason,
          instanceKey: t.instanceKey,
          timestamp: t.timestamp,
        }));
    }
    function y(e, t, n) {
      n === void 0 && (n = {});
      var o = n,
        a = o.debugInfo,
        i = o.error,
        l = o.includeCallTrace,
        s = o.instanceKey,
        u = o.joinID,
        c = o.timestamp,
        d = n,
        m = d.annotations;
      (u != null &&
        r("QPLUserFlow").addAlignmentPointForJoin(e, 3, {
          instanceKey: s,
          timestamp: c,
        }),
        (m = $(m != null ? m : {}, l != null ? l : !1)),
        r("QPLUserFlow").endFailure(e, t, {
          annotations: m,
          debugInfo: a,
          error: i,
          instanceKey: s,
          timestamp: c,
        }));
    }
    function C(e, t, n) {
      return (n === void 0 && (n = {}), D(e, t, n, !0));
    }
    function b(e, t, n) {
      return (n === void 0 && (n = {}), D(e, t, n, !1));
    }
    function v(e, t) {
      (t === void 0 && (t = {}),
        t.joinID != null &&
          r("QPLUserFlow").addAlignmentPointForJoin(e, 3, {
            instanceKey: t.instanceKey,
            timestamp: t.timestamp,
          }),
        r("QPLUserFlow").endSuccess(e, {
          annotations: t.annotations,
          instanceKey: t.instanceKey,
          timestamp: t.timestamp,
          partialCompleteForFurtherJoin: !0,
        }));
    }
    function S(e, t, n) {
      r("QPLUserFlow").addAnnotations(e, t, { instanceKey: n });
    }
    function R(e) {
      var t = e;
      if (t != null) {
        var n = t.source,
          r = L(n);
        if (
          r != null &&
          ((n == null ? void 0 : n.is_not_critical) === !0 ||
            (n == null ? void 0 : n.isNotCritical) === 1)
        )
          return { isNotCritical: !0, code: r };
      }
      return { isNotCritical: !1 };
    }
    function L(e) {
      var t;
      return (t = e == null ? void 0 : e.code) != null
        ? t
        : e == null
          ? void 0
          : e.error;
    }
    var E = "fake_mid_missing_csrf_token";
    function k(e, t) {
      var n,
        r,
        o =
          (n = I(
            (r = Object.getOwnPropertyDescriptor(e, "mids")) == null
              ? void 0
              : r.value,
          )) != null
            ? n
            : I(t == null ? void 0 : t.mids);
      if (o == null || !o.includes(E)) return o;
      var a = o.filter(function (e) {
        return e !== E;
      });
      return a.length > 0 ? a : void 0;
    }
    function I(e) {
      if (Array.isArray(e)) {
        for (var t = [], n = 0; n < e.length; n++) {
          var r = e[n];
          if (typeof r != "string") return;
          t.push(r);
        }
        return t;
      }
    }
    function T(e, t, n) {
      var o = n === void 0 ? {} : n,
        a = o.debugInfo,
        i = o.error,
        l = o.instanceKey;
      r("QPLUserFlow").markError(e, t, {
        debugInfo: a,
        instanceKey: l,
        error: i,
      });
    }
    function D(e, t, n, o) {
      n === void 0 && (n = {});
      var a = n,
        i = a.debugInfo,
        l = a.includeCallTrace,
        s = a.instanceKey,
        u = a.logMessageIfFailure,
        c = n,
        d = c.annotations,
        m = J(t),
        p = R(t),
        _ = p.code;
      if (m) {
        var f;
        (r("QPLUserFlow").addPoint(
          e,
          (f = _ == null ? void 0 : _.toString()) != null ? f : "",
          { debugInfo: i, instanceKey: s },
        ),
          o &&
            (r("QPLUserFlow").addAlignmentPointForJoin(e, 3, {
              instanceKey: s,
            }),
            r("QPLUserFlow").endCancel(e, {
              annotations: P(d, t, !0),
              instanceKey: s,
            })));
      } else
        (r("QPLUserFlow").addAlignmentPointForJoin(e, 3, { instanceKey: s }),
          (d = $(d != null ? d : {}, l != null ? l : !1)),
          r("QPLUserFlow").endFailure(e, u != null ? u : t.name, {
            annotations: P(d, t),
            debugInfo: i,
            instanceKey: s,
            error: t,
          }));
    }
    function x(e, t, n, o) {
      (o === void 0 && (o = {}), r("QPLE2E").logPointDeprecated(e, t, n, o));
    }
    function $(e, t) {
      if (t !== !0) return e;
      var n = z(r("err")(""));
      return babelHelpers.extends({}, e, {
        string: babelHelpers.extends({}, e.string, { call_trace: n }),
      });
    }
    function P(e, t, n) {
      n === void 0 && (n = !1);
      var r = { bool: {}, int: {}, string: {}, string_array: {} },
        o = t;
      if ((o == null ? void 0 : o.source) != null) {
        var a,
          i,
          l = o.source;
        r = {
          bool: { isUserError: n },
          int: { error_code: L(l) },
          string: {
            exception_class:
              l == null || (a = l.exception) == null ? void 0 : a.class,
            exception_stack_trace: j(
              l == null || (i = l.exception) == null ? void 0 : i.stack_trace,
            ),
          },
          string_array: { mids: k(t, l) },
        };
      } else if (t != null) {
        var s = t;
        r = {
          bool: {},
          int: {},
          string: { exception_class: s.name, exception_stack_trace: z(s) },
          string_array: {},
        };
      }
      if (e == null) return r;
      var u = babelHelpers.extends({}, r.bool),
        c = babelHelpers.extends({}, r.int),
        d = babelHelpers.extends({}, r.string),
        m = babelHelpers.extends({}, r.string_array);
      return babelHelpers.extends({}, e, {
        bool: babelHelpers.extends({}, u, e.bool),
        int: babelHelpers.extends({}, c, e.int),
        string: babelHelpers.extends({}, d, e.string),
        string_array: babelHelpers.extends({}, m, e.string_array),
      });
    }
    var N = /^\s+at (?:([^()]+) \((.+)\)|(\S+))$/,
      M = /^([^@]*)@(.+)$/,
      w = /^[\w$.<>[\]/* -]*$/,
      A = new Set(["<anonymous>", "native", "[native code]"]),
      F = /^(.+?)((?::\d+){1,2})$/,
      O = /^(?:blob:)?(https?:\/\/[\w.-]+(?::\d+)?)(\/[^?#]*)?(?:[?#].*)?$/,
      B = /^\/[\w./-]*\.m?js$|^\/rsrc\.php\/[\w./-]*$/,
      W = /^[\w./-]+\.m?js$/,
      q =
        /^(?:[^\s()@\'\"]*\(\)|throw\(\.\.\.\) called) at [\w./-]*:\d+(?:@r\d+)?$/,
      U = "<frame removed>";
    function V(e) {
      if (A.has(e)) return e;
      var t = F.exec(e);
      if (t == null) return null;
      var n = t[1],
        r = t[2],
        o = O.exec(n);
      if (o != null) {
        var a = o[1],
          i = o[2],
          l = i != null && B.test(i);
        return "" + a + (l ? i : "/<page>") + r;
      }
      return W.test(n) ? "" + n + r : null;
    }
    function H(e) {
      var t = N.exec(e);
      if (t == null) return null;
      var n = t[1],
        r = t[2],
        o = t[3],
        a = V(r != null ? r : o);
      return a == null
        ? null
        : n == null
          ? "    at " + a
          : w.test(n)
            ? "    at " + n + " (" + a + ")"
            : null;
    }
    function G(e) {
      var t = V(e);
      if (t != null) return t;
      var n = M.exec(e);
      if (n == null) return null;
      var r = n[1],
        o = n[2],
        a = V(o);
      return a != null && w.test(r) ? r + "@" + a : null;
    }
    function z(e) {
      var t,
        n = e.message,
        r = e.stack;
      if (typeof r == "string") {
        var o = (t = e.name) != null ? t : "Error",
          a = n != null && n !== "" ? o + ": " + n : o,
          i = r.startsWith(a) ? r.slice(a.length) : r,
          l = i.split(/\r?\n/),
          s = l.map(H).filter(Boolean),
          u = s.length > 0 ? s : l.map(G).filter(Boolean);
        return u.length > 0 ? u.join("\n") : void 0;
      }
    }
    function j(e) {
      if (!(!Array.isArray(e) || e.length === 0))
        return e
          .map(function (e) {
            return typeof e == "string" && q.test(e) ? e : U;
          })
          .join("\n");
    }
    function K(e) {
      return e.name === "NetworkTransportError";
    }
    function Q(e) {
      return e.name === "NetworkTimeoutError";
    }
    function X(e) {
      var t,
        n = e;
      return (
        e.name === "NetworkRequestError" &&
        (n == null || (t = n.source) == null ? void 0 : t.errorCode) ===
          o("XHRHttpError").HTTP_CLIENT_ERROR
      );
    }
    function Y(e) {
      return K(e) || Q(e);
    }
    function J(e) {
      var t;
      if (
        Y(e) ||
        (r("justknobx")._("2188") && X(e)) ||
        o("SecuredActionUtils").isSecuredActionError(e)
      )
        return !0;
      var n = e;
      if (n == null) return !1;
      var a = (t = n.source) == null ? void 0 : t.code,
        i =
          a != null &&
          r("MMAPlatformNonCriticalErrorCodes").nonCriticalErrorCodes.includes(
            a,
          );
      if (i) return !0;
      var l = R(e),
        s = l.isNotCritical;
      return s;
    }
    function Z(e) {
      return r("QPLUserFlow").getActiveFlowIDs().includes(e);
    }
    ((l.start = e),
      (l.startJoinedLifecycleFragment = u),
      (l.endJoinedLifecycleDummy = c),
      (l.endJoinedLifecycleSuccess = d),
      (l.endJoinedLifecycleCancel = m),
      (l.endJoinedLifecycleFailure = p),
      (l.addPoint = _),
      (l.addAlignmentPointForJoin = f),
      (l.endSuccess = g),
      (l.endCancel = h),
      (l.endFailure = y),
      (l.endCancelOrFailure = C),
      (l.addPointOrEndFailure = b),
      (l.endDummy = v),
      (l.addAnnotations = S),
      (l.isErrorNotCritical = R),
      (l.markError = T),
      (l.logPointDeprecated = x),
      (l.sanitizeErrorStack = z),
      (l.isNetworkTransportError = K),
      (l.isClientTransportOrTimeoutError = Y),
      (l.isFlowActive = Z));
  },
  98,
);
