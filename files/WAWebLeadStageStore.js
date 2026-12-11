__d(
  "WAWebLeadStageStore",
  [
    "WALogger",
    "WAWebDBLabelSublistDatabaseApi",
    "WAWebLeadListConstants",
    "WAWebLeadStage",
    "WAWebLeadStageMembership",
    "WAWebLeadSublistChangeNotifier",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set([
        "AbortError",
        "DatabaseClosedError",
        "InvalidStateError",
        "QuotaExceededError",
        "TransactionInactiveError",
        "UnknownError",
      ]),
      u = new Map(),
      c = new Map(),
      d = null,
      m = null,
      p = !1,
      _ = null,
      f = 0,
      g = new Set();
    function h(e) {
      var t;
      return (t = R(c, e)) != null ? t : R(u, e);
    }
    function y(e) {
      return R(c, e);
    }
    function C(e, t) {
      c.get(e) !== t && (c.set(e, t), E());
    }
    function b(e) {
      c.delete(e) && E();
    }
    function v(e) {
      var t = function () {
        return e();
      };
      return (
        g.add(t),
        _ == null &&
          (_ = o(
            "WAWebLeadSublistChangeNotifier",
          ).subscribeToLeadSublistChanges(x)),
        k(),
        function () {
          (g.delete(t),
            g.size === 0 &&
              (_ == null || _(),
              (_ = null),
              (d = null),
              (p = !1),
              (m = null),
              f++));
        }
      );
    }
    async function S() {
      if (g.size === 0)
        throw r("err")(
          "readCommittedLeadStages needs a lead stage store subscription",
        );
      if ((await L(k()), m != null)) throw m;
      return u;
    }
    function R(e, t) {
      var n = e.get(t);
      if (n != null) return n;
      var r = o("WAWebLeadStageMembership").alternateSpelling(t);
      return r != null ? e.get(r) : null;
    }
    async function L(e) {
      await e;
      var t = d;
      if (!p && t != null && t !== e) return L(t);
    }
    function E() {
      for (var e of g) e();
    }
    function k() {
      return (d == null && (d = I()), d);
    }
    async function I() {
      var t = ++f;
      m = null;
      var n = null,
        a = null;
      try {
        n = D(await o("WAWebDBLabelSublistDatabaseApi").getAllLabelSublist());
      } catch (t) {
        a = r("getErrorSafe")(t);
        var i = o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[CustomerManager] lead stage store read failed",
              ])),
          )
          .catching(a);
        s.has(a.name) ||
          i.sendLogs("customer_manager_lead_stage_store_read_failed");
      }
      if (t === f) {
        if (n == null) {
          ((m = a), (d = null));
          return;
        }
        ((m = null), (p = !0), (u = n), T(), E());
      }
    }
    function T() {
      for (var e of c) {
        var t = e[0],
          n = e[1];
        R(u, t) === n && c.delete(t);
      }
    }
    function D(e) {
      var t = new Map();
      for (var n of e)
        if (
          n.predefinedId === o("WAWebLeadListConstants").LEAD_LIST_PREDEFINED_ID
        ) {
          var r = o("WAWebLeadStage").getLeadStageFromNumber(n.subListId);
          r != null && t.set(n.chatJid, r);
        }
      return t;
    }
    function x() {
      d = I();
    }
    ((l.getLeadStageFromStore = h),
      (l.getPendingLeadStage = y),
      (l.publishPendingLeadStage = C),
      (l.clearPendingLeadStage = b),
      (l.subscribeToLeadStageStore = v),
      (l.readCommittedLeadStages = S));
  },
  98,
);
