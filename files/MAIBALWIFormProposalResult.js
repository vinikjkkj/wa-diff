__d(
  "MAIBALWIFormProposalResult",
  ["fbt", "invariant", "intlList", "toLWIDecimalAmount"],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    function e(e, t, n, o, a, i, l) {
      var s,
        u = function (t) {
          return n.field === "duration_days"
            ? String(t)
            : r("toLWIDecimalAmount")(t, a);
        },
        c =
          (o == null ? void 0 : o.field) === "daily_budget"
            ? [u(o.fromMinor), u(o.toMinor)]
            : (o == null ? void 0 : o.field) === "duration_days"
              ? [String(o.fromDays), String(o.toDays)]
              : [n.from, n.to],
        d = c[0],
        m = c[1],
        p = babelHelpers.extends(
          {
            action: e,
            attempt: t,
            currency: n.currency,
            field: n.field,
            requested: m,
          },
          l,
        );
      if (i.status === "refused")
        return babelHelpers.extends({}, p, i, {
          from: d,
          to: d,
          uiAck: "none",
        });
      var _ = i.status === "applied" || i.status === "adjusted",
        f = function (t) {
          return typeof t == "number" ? u(t) : t;
        },
        g = {};
      if (i.field === "goal" && i.budgetSideEffect != null) {
        var h = i.budgetSideEffect,
          y = h.fromMinor,
          C = h.toMinor;
        g.budgetSideEffect = { fromMinor: y, toMinor: C };
      }
      return (
        i.note != null && (g.note = i.note),
        babelHelpers.extends({}, p, g, {
          from: f(i.from),
          reason: i.status === "committed_unsettled" ? i.reason : null,
          requested: f(i.requested),
          status: i.status,
          to: f(i.to),
          uiAck: _ ? ((s = i.uiAck) != null ? s : "no_target") : "none",
        })
      );
    }
    function c(e, t) {
      return e === "STALE_VALUE"
        ? s._(/*BTDS*/ "")
        : e === "FIELD_NOT_PATCHABLE" && t === "preview"
          ? s._(/*BTDS*/ "")
          : e === "FIELD_NOT_PATCHABLE"
            ? s._(/*BTDS*/ "")
            : e === "INVALID_COMMAND" && t === "preview"
              ? s._(/*BTDS*/ "")
              : e === "CONTROL_DIRTY"
                ? s._(/*BTDS*/ "")
                : e === "STALE_FORM"
                  ? s._(/*BTDS*/ "")
                  : e === "LOCKED"
                    ? s._(/*BTDS*/ "")
                    : e === "SUBMITTING"
                      ? s._(/*BTDS*/ "")
                      : t === "preview"
                        ? s._(/*BTDS*/ "")
                        : s._(/*BTDS*/ "");
    }
    function d(e, t, n) {
      return (n == null ? void 0 : n.kind) === "fixed"
        ? s._(/*BTDS*/ "", [
            s._param("old daily budget", e),
            s._param("new daily budget", t),
            s._param("total budget", n.totalDisplay),
          ])
        : (n == null ? void 0 : n.kind) === "continuous"
          ? s._(/*BTDS*/ "", [
              s._param("old daily budget", e),
              s._param("new daily budget", t),
            ])
          : s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]);
    }
    function m(e, t) {
      return (t == null ? void 0 : t.kind) === "fixed"
        ? s._(/*BTDS*/ "", [
            s._param("amount", e),
            s._param("total budget", t.totalDisplay),
          ])
        : (t == null ? void 0 : t.kind) === "continuous"
          ? s._(/*BTDS*/ "", [s._param("amount", e)])
          : s._(/*BTDS*/ "", [s._param("amount", e)]);
    }
    function p(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [s._param("base", e), s._param("extra", t)]);
    }
    function _(e, t) {
      var n = e.action,
        r = e.isRounded,
        o = e.receipt;
      if (o.status === "refused")
        return n === "undo" && o.reason === "FORM_DIRTY"
          ? s._(/*BTDS*/ "")
          : n === "undo" && o.reason === "STALE_VALUE"
            ? s._(/*BTDS*/ "")
            : c(o.reason, "result");
      o.field === "daily_budget" || u(0, 184288, o.field);
      var a = t(o.to);
      if (o.status === "committed_unsettled")
        return o.reason === "COMMIT_FAILED"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
      if (o.status === "noop") return s._(/*BTDS*/ "", [s._param("amount", a)]);
      var i = o.schedule;
      if (
        n === "apply" &&
        (e.isDirect === !0 || o.status === "applied" || i != null)
      ) {
        var l = d(t(o.from), a, i);
        return o.status === "adjusted" && e.isDirect !== !0
          ? p(
              l,
              r
                ? s._(/*BTDS*/ "")
                : s._(/*BTDS*/ "", [
                    s._param("requested amount", t(o.requested)),
                    s._param("new amount", a),
                  ]),
            )
          : l;
      }
      if (n === "undo")
        return o.status !== "adjusted"
          ? m(a, i)
          : p(
              s._(/*BTDS*/ "", [
                s._param("requested", t(o.requested)),
                s._param("amount", a),
              ]),
              (i == null ? void 0 : i.kind) === "fixed"
                ? s._(/*BTDS*/ "", [s._param("total budget", i.totalDisplay)])
                : (i == null ? void 0 : i.kind) === "continuous"
                  ? s._(/*BTDS*/ "")
                  : null,
            );
      if (r) return s._(/*BTDS*/ "", [s._param("amount", a)]);
      var _ = t(o.requested);
      return e.isClamped === !0
        ? s._(/*BTDS*/ "", [s._param("amount", a), s._param("requested", _)])
        : s._(/*BTDS*/ "", [s._param("requested", _), s._param("amount", a)]);
    }
    var f = { describeProposal: g, describeRefusal: c, describeResult: _ };
    function g(e, t) {
      return s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]);
    }
    function h(e) {
      return s._(/*BTDS*/ "", [s._param("from", e)]);
    }
    function y() {
      return s._(/*BTDS*/ "");
    }
    function C(e, t) {
      return s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]);
    }
    function b(e, t) {
      return e === "STALE_VALUE"
        ? s._(/*BTDS*/ "")
        : e === "FIELD_NOT_PATCHABLE" && t === "preview"
          ? s._(/*BTDS*/ "")
          : e === "FIELD_NOT_PATCHABLE"
            ? s._(/*BTDS*/ "")
            : e === "INVALID_COMMAND" && t === "preview"
              ? s._(/*BTDS*/ "")
              : e === "GOAL_NEEDS_PIXEL" && t === "preview"
                ? s._(/*BTDS*/ "")
                : e === "GOAL_NEEDS_PIXEL"
                  ? s._(/*BTDS*/ "")
                  : e === "GOAL_UNAVAILABLE" && t === "preview"
                    ? s._(/*BTDS*/ "")
                    : e === "GOAL_UNAVAILABLE"
                      ? s._(/*BTDS*/ "")
                      : e === "CONTROL_DIRTY"
                        ? s._(/*BTDS*/ "")
                        : e === "STALE_FORM"
                          ? s._(/*BTDS*/ "")
                          : e === "LOCKED"
                            ? y()
                            : e === "SUBMITTING"
                              ? s._(/*BTDS*/ "")
                              : t === "preview"
                                ? s._(/*BTDS*/ "")
                                : s._(/*BTDS*/ "");
    }
    function v(e, t, n) {
      if (n == null) return null;
      var r = n.fromMinor,
        o = n.toMinor;
      return t === "undo"
        ? s._(/*BTDS*/ "", [s._param("budget", e(o))])
        : s._(/*BTDS*/ "", [s._param("from", e(r)), s._param("to", e(o))]);
    }
    function S(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [s._param("base", e), s._param("extra", t)]);
    }
    function R(e, t) {
      var n = e.action,
        r = e.receipt;
      if (r.status === "refused")
        return n === "undo" && r.reason === "FORM_DIRTY"
          ? s._(/*BTDS*/ "")
          : n === "undo" && r.reason === "STALE_VALUE"
            ? s._(/*BTDS*/ "")
            : b(r.reason, "result");
      r.field === "goal" || u(0, 184287, r.field);
      var o = v(t, n, r.budgetSideEffect),
        a = r.display;
      if (r.status === "committed_unsettled")
        return S(
          r.reason === "COMMIT_FAILED" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
          o,
        );
      if (r.status === "noop")
        return s._(/*BTDS*/ "", [s._param("goal", a.to)]);
      if (n === "undo" && r.status === "adjusted") {
        var i =
          r.note != null
            ? s._(/*BTDS*/ "", [
                s._param("requested", a.requested),
                s._param("to", a.to),
              ])
            : r.budgetSideEffect != null
              ? s._(/*BTDS*/ "", [
                  s._param("requested", a.requested),
                  s._param("to", a.to),
                ])
              : s._(/*BTDS*/ "", [
                  s._param("requested", a.requested),
                  s._param("to", a.to),
                ]);
        return S(i, o);
      } else if (n === "undo") {
        var l =
          r.note != null
            ? s._(/*BTDS*/ "", [s._param("goal", a.to)])
            : r.budgetSideEffect != null
              ? s._(/*BTDS*/ "", [s._param("goal", a.to)])
              : s._(/*BTDS*/ "", [s._param("goal", a.to)]);
        return S(l, o);
      } else if (r.status === "applied")
        return S(s._(/*BTDS*/ "", [s._param("goal", a.to)]), o);
      return S(
        s._(/*BTDS*/ "", [
          s._param("goal", a.to),
          s._param("requested goal", a.requested),
        ]),
        o,
      );
    }
    function L(e) {
      return (
        e.field === "goal" || u(0, 184287, e.field),
        e.note == null ? null : s._(/*BTDS*/ "")
      );
    }
    var E = {
      describeProposal: C,
      describeRefusal: b,
      describeResult: R,
      describeUndoDisclosure: L,
    };
    function k(e, t) {
      return s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]);
    }
    function I(e, t) {
      return e === "STALE_VALUE"
        ? s._(/*BTDS*/ "")
        : e === "FIELD_NOT_PATCHABLE" && t === "preview"
          ? s._(/*BTDS*/ "")
          : e === "FIELD_NOT_PATCHABLE"
            ? s._(/*BTDS*/ "")
            : e === "INVALID_COMMAND" && t === "preview"
              ? s._(/*BTDS*/ "")
              : e === "CTA_UNAVAILABLE" && t === "preview"
                ? s._(/*BTDS*/ "")
                : e === "CTA_UNAVAILABLE"
                  ? s._(/*BTDS*/ "")
                  : e === "CONTROL_DIRTY"
                    ? s._(/*BTDS*/ "")
                    : e === "STALE_FORM"
                      ? s._(/*BTDS*/ "")
                      : e === "LOCKED"
                        ? y()
                        : e === "SUBMITTING"
                          ? s._(/*BTDS*/ "")
                          : t === "preview"
                            ? s._(/*BTDS*/ "")
                            : s._(/*BTDS*/ "");
    }
    function T(e, t) {
      var n = e.action,
        r = e.receipt;
      if (r.status === "refused")
        return n === "undo" && r.reason === "FORM_DIRTY"
          ? s._(/*BTDS*/ "")
          : n === "undo" && r.reason === "STALE_VALUE"
            ? s._(/*BTDS*/ "")
            : I(r.reason, "result");
      r.field === "cta" || u(0, 186210, r.field);
      var o = r.display;
      return r.status === "committed_unsettled"
        ? r.reason === "COMMIT_FAILED"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : r.status === "noop"
          ? s._(/*BTDS*/ "", [s._param("button", o.to)])
          : n === "undo" && r.status === "adjusted"
            ? s._(/*BTDS*/ "", [
                s._param("requested", o.requested),
                s._param("to", o.to),
              ])
            : n === "undo"
              ? s._(/*BTDS*/ "", [s._param("button", o.to)])
              : r.status === "applied"
                ? s._(/*BTDS*/ "", [s._param("button", o.to)])
                : s._(/*BTDS*/ "", [
                    s._param("button", o.to),
                    s._param("requested button", o.requested),
                  ]);
    }
    var D = { describeProposal: k, describeRefusal: I, describeResult: T };
    function x(e, t) {
      return s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]);
    }
    function $(e, t) {
      return s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]);
    }
    function P(e) {
      var t = e
        .split(";")
        .map(function (e) {
          return e.trim();
        })
        .filter(function (e) {
          return e !== "";
        });
      if (t.length < 2) {
        var n;
        return (n = t[0]) != null ? n : e.trim();
      }
      return r("intlList")(
        t,
        r("intlList").CONJUNCTIONS.AND,
        t.some(function (e) {
          return e.includes(",");
        })
          ? r("intlList").DELIMITERS.SEMICOLON
          : r("intlList").DELIMITERS.COMMA,
      ).toString();
    }
    function N(e, t, n) {
      var r = function (n) {
        return Z(e, n);
      };
      return s._(/*BTDS*/ "", [s._param("from", r(t)), s._param("to", r(n))]);
    }
    function M(e, t) {
      return s._(/*BTDS*/ "", [s._param("from", P(e)), s._param("to", P(t))]);
    }
    function w(e, t) {
      return s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]);
    }
    function A(e, t) {
      return s._(/*BTDS*/ "", [s._param("from", e), s._param("to", t)]);
    }
    function F(e, t) {
      return e === "STALE_VALUE"
        ? s._(/*BTDS*/ "")
        : e === "FIELD_NOT_PATCHABLE" && t === "preview"
          ? s._(/*BTDS*/ "")
          : e === "FIELD_NOT_PATCHABLE"
            ? s._(/*BTDS*/ "")
            : e === "INVALID_COMMAND" && t === "preview"
              ? s._(/*BTDS*/ "")
              : e === "CUSTOM_UNAVAILABLE" && t === "preview"
                ? s._(/*BTDS*/ "")
                : e === "CUSTOM_UNAVAILABLE"
                  ? s._(/*BTDS*/ "")
                  : e === "CUSTOM_DISABLED" && t === "preview"
                    ? s._(/*BTDS*/ "")
                    : e === "CUSTOM_DISABLED"
                      ? s._(/*BTDS*/ "")
                      : e === "SAC_RESTRICTED" && t === "preview"
                        ? s._(/*BTDS*/ "")
                        : e === "SAC_RESTRICTED"
                          ? s._(/*BTDS*/ "")
                          : e === "CONTROL_DIRTY"
                            ? s._(/*BTDS*/ "")
                            : e === "STALE_FORM"
                              ? s._(/*BTDS*/ "")
                              : e === "LOCKED"
                                ? y()
                                : e === "SUBMITTING"
                                  ? s._(/*BTDS*/ "")
                                  : e === "COMMIT_FAILED"
                                    ? s._(/*BTDS*/ "")
                                    : e === "TIMEOUT"
                                      ? s._(/*BTDS*/ "")
                                      : t === "preview"
                                        ? s._(/*BTDS*/ "")
                                        : s._(/*BTDS*/ "");
    }
    function O(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function B(e, t) {
      var n,
        r = W(e, t),
        o = e.action,
        a = e.receipt;
      return (a.status === "applied" ||
        a.status === "adjusted" ||
        a.status === "committed_unsettled") &&
        (a.field === "audience_age" ||
          a.field === "audience_custom" ||
          a.field === "audience_gender" ||
          a.field === "audience_interests" ||
          a.field === "audience_location") &&
        (n = U(r, V(a.audienceSwitch, o))) != null
        ? n
        : r;
    }
    function W(e, t) {
      var n = e.action,
        r = e.receipt;
      if (r.status === "refused")
        return n === "undo" && r.reason === "FORM_DIRTY"
          ? s._(/*BTDS*/ "")
          : n === "undo" && r.reason === "STALE_VALUE"
            ? s._(/*BTDS*/ "")
            : F(r.reason, "result");
      r.field === "audience_age" ||
        r.field === "audience_custom" ||
        r.field === "audience_gender" ||
        r.field === "audience_interests" ||
        r.field === "audience_location" ||
        u(0, 184320, r.field);
      var o =
        r.field === "audience_location"
          ? {
              from: P(r.display.from),
              requested: P(r.display.requested),
              to: P(r.display.to),
            }
          : r.display;
      if (r.status === "committed_unsettled")
        return O(r.reason === "COMMIT_FAILED");
      if (r.status === "noop") return s._(/*BTDS*/ "", [s._param("to", o.to)]);
      if (n === "undo" && r.status === "adjusted") {
        var a,
          i = (a = r.sanitized) != null ? a : [];
        return i.length === 0
          ? s._(/*BTDS*/ "", [
              s._enum(r.field, {
                audience_age: "Audience age",
                audience_custom: "Custom audience",
                audience_gender: "Audience gender",
                audience_interests: "Audience interests",
                audience_location: "Audience location",
              }),
              s._param("requested", o.requested),
              s._param("to", o.to),
            ])
          : s._(/*BTDS*/ "", [
              s._enum(r.field, {
                audience_age: "Audience age",
                audience_custom: "Custom audience",
                audience_gender: "Audience gender",
                audience_interests: "Audience interests",
                audience_location: "Audience location",
              }),
              s._param("requested", o.requested),
              s._param("to", o.to),
            ]);
      } else if (n === "undo") {
        var l,
          c = (l = r.sanitized) != null ? l : [];
        return c.length === 0
          ? s._(/*BTDS*/ "", [
              s._enum(r.field, {
                audience_age: "Audience age",
                audience_custom: "Custom audience",
                audience_gender: "Audience gender",
                audience_interests: "Audience interests",
                audience_location: "Audience location",
              }),
              s._param("to", o.to),
            ])
          : s._(/*BTDS*/ "", [
              s._enum(r.field, {
                audience_age: "Audience age",
                audience_custom: "Custom audience",
                audience_gender: "Audience gender",
                audience_interests: "Audience interests",
                audience_location: "Audience location",
              }),
              s._param("to", o.to),
            ]);
      } else if (r.status === "applied")
        return s._(/*BTDS*/ "", [
          s._enum(r.field, {
            audience_age: "Audience age",
            audience_custom: "Custom audience",
            audience_gender: "Audience gender",
            audience_interests: "Audience interests",
            audience_location: "Audience location",
          }),
          s._param("to", o.to),
        ]);
      return s._(/*BTDS*/ "", [
        s._enum(r.field, {
          audience_age: "Audience age",
          audience_custom: "Custom audience",
          audience_gender: "Audience gender",
          audience_interests: "Audience interests",
          audience_location: "Audience location",
        }),
        s._param("to", o.to),
        s._param("requested", o.requested),
      ]);
    }
    function q(e) {
      var t;
      e.field === "audience_age" ||
        e.field === "audience_custom" ||
        e.field === "audience_gender" ||
        e.field === "audience_interests" ||
        e.field === "audience_location" ||
        u(0, 184320, e.field);
      var n =
        ((t = e.sanitized) != null ? t : []).length === 0
          ? null
          : s._(/*BTDS*/ "");
      return U(n, V(e.audienceSwitch, "undoOffer"));
    }
    function U(e, t) {
      return e == null
        ? t
        : t == null
          ? e
          : s._(/*BTDS*/ "", [s._param("first", e), s._param("second", t)]);
    }
    function V(e, t) {
      if (e == null) return null;
      var n = e.from,
        r = e.kind,
        o = e.name,
        a = e.to;
      return n === "AUTO_TARGETING" || a === "AUTO_TARGETING"
        ? null
        : t === "apply" && r === "switch"
          ? s._(/*BTDS*/ "")
          : o == null
            ? null
            : r === "create"
              ? t === "apply"
                ? s._(/*BTDS*/ "", [s._param("audience name", o)])
                : t === "undoOffer"
                  ? s._(/*BTDS*/ "", [s._param("audience name", o)])
                  : t === "undo"
                    ? null
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            t,
                        );
                      })()
              : r === "update"
                ? t === "apply" || t === "undo"
                  ? s._(/*BTDS*/ "", [s._param("audience name", o)])
                  : t === "undoOffer"
                    ? null
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            t,
                        );
                      })()
                : t === "undo" && a === "IG_PROMOTED_POST_AUTO"
                  ? s._(/*BTDS*/ "", [s._param("audience name", o)])
                  : null;
    }
    function H(e) {
      return e === "audience_age"
        ? s._(/*BTDS*/ "")
        : e === "audience_gender"
          ? s._(/*BTDS*/ "")
          : e === "audience_location"
            ? s._(/*BTDS*/ "")
            : e === "audience_interests"
              ? s._(/*BTDS*/ "")
              : e === "audience_custom"
                ? s._(/*BTDS*/ "")
                : s._(/*BTDS*/ "");
    }
    function G(e) {
      return e === "interests"
        ? s._(/*BTDS*/ "")
        : e === "behaviors"
          ? s._(/*BTDS*/ "")
          : e === "custom_audiences"
            ? s._(/*BTDS*/ "")
            : e;
    }
    function z(e) {
      var t = e.adjusted.map(function (e) {
          return s._(/*BTDS*/ "", [
            s._param("field", H(e.field)),
            s._param("to", e.to),
          ]);
        }),
        n = e.wiped.map(G);
      return t.length > 0 && n.length > 0
        ? s._(/*BTDS*/ "", [
            s._param("adjusted", t.join(", ")),
            s._param("wiped", n.join(", ")),
          ])
        : t.length > 0
          ? s._(/*BTDS*/ "", [s._param("adjusted", t.join(", "))])
          : n.length > 0
            ? s._(/*BTDS*/ "", [s._param("wiped", n.join(", "))])
            : s._(/*BTDS*/ "");
    }
    function j(e, t) {
      var n = e.action,
        r = e.receipt;
      return n === "apply" &&
        r.status === "refused" &&
        r.reason === "SAC_RESTRICTED"
        ? s._(/*BTDS*/ "")
        : B(e, t);
    }
    var K = {
        describeProposal: x,
        describeRefusal: F,
        describeResult: B,
        describeUndoDisclosure: q,
      },
      Q = {
        describeProposal: A,
        describeRefusal: F,
        describeResult: B,
        describeUndoDisclosure: q,
      },
      X = {
        describeProposal: $,
        describeRefusal: F,
        describeResult: B,
        describeUndoDisclosure: q,
      },
      Y = {
        describeProposal: w,
        describeRefusal: F,
        describeResult: B,
        describeUndoDisclosure: q,
      },
      J = {
        describeProposal: M,
        describeRefusal: F,
        describeResult: j,
        describeUndoDisclosure: q,
        describeValue: P,
      };
    function Z(e, t) {
      return e === "audience_location"
        ? P(t)
        : e === "audience_advantage_plus"
          ? t === "on"
            ? s._(/*BTDS*/ "").toString()
            : s._(/*BTDS*/ "").toString()
          : t;
    }
    function ee() {
      return s._(/*BTDS*/ "");
    }
    function te(e) {
      return e === "audience_advantage_plus" ? s._(/*BTDS*/ "") : ne(e);
    }
    function ne(e) {
      return e === "audience_advantage_plus"
        ? s._(/*BTDS*/ "")
        : e === "audience_age"
          ? s._(/*BTDS*/ "")
          : e === "audience_custom"
            ? s._(/*BTDS*/ "")
            : e === "audience_gender"
              ? s._(/*BTDS*/ "")
              : e === "audience_interests"
                ? s._(/*BTDS*/ "")
                : s._(/*BTDS*/ "");
    }
    ((l.toLWIFormSyncReceipt = e),
      (l.describeLWIBudgetRefusal = c),
      (l.describeLWIFormProposalResult = _),
      (l.budgetFieldCopy = f),
      (l.describeLWIBudgetProposal = g),
      (l.describeLWIBudgetChoice = h),
      (l.describeLWIGoalProposal = C),
      (l.describeLWIGoalRefusal = b),
      (l.describeLWIGoalResult = R),
      (l.describeLWIGoalUndoDisclosure = L),
      (l.goalFieldCopy = E),
      (l.describeLWICTAProposal = k),
      (l.describeLWICTARefusal = I),
      (l.describeLWICTAResult = T),
      (l.ctaFieldCopy = D),
      (l.describeLWIAudienceAgeProposal = x),
      (l.describeLWIAudienceGenderProposal = $),
      (l.formatLWIAudienceLocationList = P),
      (l.describeLWIAudienceRowChange = N),
      (l.describeLWIAudienceLocationProposal = M),
      (l.describeLWIAudienceInterestsProposal = w),
      (l.describeLWIAudienceCustomProposal = A),
      (l.describeLWIAudienceRefusal = F),
      (l.describeLWIAudienceUnsettled = O),
      (l.describeLWIAudienceResult = B),
      (l.describeLWIAudienceUndoDisclosure = q),
      (l.describeLWIAudienceSwitch = V),
      (l.describeLWIAudienceRegulated = z),
      (l.describeLWIAudienceLocationResult = j),
      (l.audienceAgeFieldCopy = K),
      (l.audienceCustomFieldCopy = Q),
      (l.audienceGenderFieldCopy = X),
      (l.audienceInterestsFieldCopy = Y),
      (l.audienceLocationFieldCopy = J),
      (l.describeLWIAudienceRowValue = Z),
      (l.describeLWIProposalSuperseded = ee),
      (l.getLWIProposalSettingName = te),
      (l.getLWIProposalFieldTitle = ne));
  },
  226,
);
