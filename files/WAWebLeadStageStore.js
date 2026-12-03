__d(
  "WAWebLeadStageStore",
  [
    "WALogger",
    "WAWebDBLabelSublistDatabaseApi",
    "WAWebLeadListConstants",
    "WAWebLeadStage",
    "WAWebLeadStageMembership",
    "WAWebLeadSublistChangeNotifier",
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
      p = 0,
      _ = new Set();
    function f(e) {
      var t;
      return (t = b(c, e)) != null ? t : b(u, e);
    }
    function g(e) {
      return b(c, e);
    }
    function h(e, t) {
      c.get(e) !== t && (c.set(e, t), v());
    }
    function y(e) {
      c.delete(e) && v();
    }
    function C(e) {
      return (
        _.add(e),
        m == null &&
          (m = o(
            "WAWebLeadSublistChangeNotifier",
          ).subscribeToLeadSublistChanges(k)),
        S(),
        function () {
          (_.delete(e),
            _.size === 0 && (m == null || m(), (m = null), (d = null)));
        }
      );
    }
    function b(e, t) {
      var n = e.get(t);
      if (n != null) return n;
      var r = o("WAWebLeadStageMembership").alternateSpelling(t);
      return r != null ? e.get(r) : null;
    }
    function v() {
      for (var e of _) e();
    }
    function S() {
      return (d == null && (d = R()), d);
    }
    async function R() {
      var t = ++p,
        n = null;
      try {
        n = E(await o("WAWebDBLabelSublistDatabaseApi").getAllLabelSublist());
      } catch (t) {
        var a = r("getErrorSafe")(t),
          i = o("WALogger")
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
      if (t === p) {
        if (n == null) {
          d = null;
          return;
        }
        ((u = n), L(), v());
      }
    }
    function L() {
      for (var e of c) {
        var t = e[0],
          n = e[1];
        b(u, t) === n && c.delete(t);
      }
    }
    function E(e) {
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
    function k() {
      d = R();
    }
    ((l.getLeadStageFromStore = f),
      (l.getPendingLeadStage = g),
      (l.publishPendingLeadStage = h),
      (l.clearPendingLeadStage = y),
      (l.subscribeToLeadStageStore = C));
  },
  98,
);
