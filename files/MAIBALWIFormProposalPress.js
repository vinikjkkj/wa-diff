__d(
  "MAIBALWIFormProposalPress",
  [
    "invariant",
    "FBLogger",
    "LWIMAIBAFormGateway",
    "MAIBALWIFormProposalForm",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = function (t, n) {
      return {
        isReplay: !1,
        result: {
          action: t,
          isRounded: !1,
          receipt: { reason: n, status: "refused" },
        },
      };
    };
    function u(e, t) {
      return (
        e != null &&
        e.status === "ok" &&
        e.field === "daily_budget" &&
        t.status === "adjusted" &&
        t.field === "daily_budget" &&
        e.clamped === e.requested &&
        t.to === e.to
      );
    }
    function c(e, t) {
      return (
        e != null &&
        e.status === "ok" &&
        (e.field === "daily_budget" ||
          e.field === "duration_days" ||
          e.field === "start_date") &&
        t.status === "adjusted" &&
        (t.field === "daily_budget" ||
          t.field === "duration_days" ||
          t.field === "start_date") &&
        e.clamped !== e.requested &&
        t.to === e.to
      );
    }
    function d(e, t, n) {
      try {
        var r = e.readField == null ? void 0 : e.readField(t);
        return typeof r == "number" ? r : n;
      } catch (e) {
        return n;
      }
    }
    function m(e, t, n) {
      try {
        var r = e.readField == null ? void 0 : e.readField(t);
        return typeof r == "string" ? r : n;
      } catch (e) {
        return n;
      }
    }
    function p(e) {
      r("FBLogger")("maiba_lwi_form_sync").mustfix(
        "A proposal apply failed %s",
        r("getErrorSafe")(e).name,
      );
    }
    var _ = new Map();
    function f(e) {
      return _.get(e);
    }
    function g(e, t, n, r, o, a) {
      a === void 0 && (a = null);
      var i = h(e, t, n, r, o, a);
      _.set(r, i);
      var l = function () {
        _.get(r) === i && _.delete(r);
      };
      return (i.then(l, l), i);
    }
    async function h(t, n, r, a, i, l) {
      var _ = o("LWIMAIBAFormGateway").resolveLWIMAIBAFormGateway(),
        f = _.status === "OK" ? _.gateway : null,
        g = f == null ? void 0 : f.applyCommand;
      if (f == null || g == null) return e(r, "FORM_NOT_RESOLVED");
      if (f.form !== t) return e(r, "STALE_FORM");
      if (n == null) return e(r, "INVALID_COMMAND");
      var h = f.getReceipt == null ? void 0 : f.getReceipt(n.field, a);
      if (h != null)
        return {
          isReplay: !0,
          result: { action: r, isRounded: !1, receipt: h },
        };
      var y = null,
        C;
      try {
        ((y = f.previewCommand == null ? void 0 : f.previewCommand(n.field, n)),
          (C = g(n.field, n, a, i, l)));
      } catch (t) {
        return (p(t), e(r, "INVALID_COMMAND"));
      }
      var b;
      try {
        b = await C;
      } catch (e) {
        if ((p(e), n.field === "goal")) {
          var v,
            S =
              ((v = y) == null ? void 0 : v.status) === "ok" &&
              y.field === "goal"
                ? y.display
                : { from: n.fromGoal, requested: n.toGoal, to: n.fromGoal };
          b = {
            display: S,
            field: "goal",
            from: n.fromGoal,
            reason: "COMMIT_FAILED",
            requested: n.toGoal,
            status: "committed_unsettled",
            to: m(f, n.field, n.fromGoal),
          };
        } else if (n.field === "cta") {
          var R,
            L =
              ((R = y) == null ? void 0 : R.status) === "ok" &&
              y.field === "cta"
                ? y.display
                : { from: n.fromCTA, requested: n.toCTA, to: n.fromCTA };
          b = {
            display: L,
            field: "cta",
            from: n.fromCTA,
            reason: "COMMIT_FAILED",
            requested: n.toCTA,
            status: "committed_unsettled",
            to: m(f, n.field, n.fromCTA),
          };
        } else if (
          n.field === "audience_age" ||
          n.field === "audience_custom" ||
          n.field === "audience_gender" ||
          n.field === "audience_interests" ||
          n.field === "audience_location"
        ) {
          var E,
            k =
              ((E = y) == null ? void 0 : E.status) === "ok" &&
              y.field === n.field
                ? y.display
                : { from: n.from, requested: n.to, to: n.from };
          b = {
            display: k,
            field: n.field,
            from: n.from,
            reason: "COMMIT_FAILED",
            requested: n.to,
            status: "committed_unsettled",
            to: m(f, n.field, n.from),
          };
        } else if (n.field === "daily_budget" || n.field === "duration_days") {
          var I =
              n.field === "duration_days"
                ? [n.fromDays, n.toDays]
                : [n.fromMinor, n.toMinor],
            T = I[0],
            D = I[1],
            x = {
              from: T,
              reason: "COMMIT_FAILED",
              requested: D,
              status: "committed_unsettled",
              to: d(f, n.field, T),
            };
          b =
            n.field === "duration_days"
              ? babelHelpers.extends({}, x, { field: "duration_days" })
              : babelHelpers.extends({}, x, { field: "daily_budget" });
        } else
          n.field === "start_date"
            ? (b = {
                field: "start_date",
                from: n.fromDate,
                reason: "COMMIT_FAILED",
                requested: n.toDate,
                status: "committed_unsettled",
                to: m(f, n.field, n.fromDate),
              })
            : s(0, 184319, n.field);
      }
      var $ = c(y, b),
        P = u(y, b),
        N = n.mode === "direct",
        M = { action: r, isClamped: $, isDirect: N, isRounded: P, receipt: b };
      return (
        b.status !== "refused" &&
          o("MAIBALWIFormProposalForm").rememberLWIFormProposalResult(a, M),
        { isReplay: !1, result: M }
      );
    }
    ((l.isLWIRoundingOnly = u),
      (l.isLWIClampOnly = c),
      (l.getLWIFormProposalPressInFlight = f),
      (l.applyLWIFormProposal = g));
  },
  98,
);
