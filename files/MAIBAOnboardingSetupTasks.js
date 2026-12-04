__d(
  "MAIBAOnboardingSetupTasks",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e === "needed_for_draft"
        ? "needed_for_draft"
        : e === "before_publishing"
          ? "before_publishing"
          : e === "recommended"
            ? "recommended"
            : null;
    }
    function l(e) {
      return e === "todo"
        ? "todo"
        : e === "done"
          ? "done"
          : e === "not_checked"
            ? "not_checked"
            : null;
    }
    var s = new Set([
      "facebook.com",
      "www.facebook.com",
      "business.facebook.com",
      "adsmanager.facebook.com",
    ]);
    function u(e) {
      if (typeof e != "string") return null;
      var t;
      try {
        t = new URL(e);
      } catch (e) {
        return null;
      }
      return t.protocol === "https:" && s.has(t.hostname) ? e : null;
    }
    function c(t) {
      if (t == null || t === "") return [];
      var n;
      try {
        n = JSON.parse(t.replaceAll("%27", "'"));
      } catch (e) {
        return [];
      }
      return Array.isArray(n)
        ? n.flatMap(function (t) {
            if (t == null || typeof t != "object") return [];
            var n = e(t.stage),
              r = l(t.status);
            return typeof t.id != "string" || n == null || r == null
              ? []
              : [{ fixURL: u(t.fix_url), id: t.id, stage: n, status: r }];
          })
        : [];
    }
    function d(e) {
      return e.status === "done"
        ? 3
        : e.stage === "needed_for_draft"
          ? 0
          : e.stage === "before_publishing"
            ? 1
            : e.stage === "recommended"
              ? 2
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.stage,
                  );
                })();
    }
    function m(e) {
      return e.toSorted(function (e, t) {
        return d(e) - d(t);
      });
    }
    function p(e) {
      return e.filter(function (e) {
        return e.status === "done";
      }).length;
    }
    function _(e) {
      return e.every(function (e) {
        return e.status === "done" || e.stage !== "needed_for_draft";
      });
    }
    ((i.parseMAIBAOnboardingSetupTasks = c),
      (i.sortMAIBAOnboardingSetupTasksByAttention = m),
      (i.countDoneMAIBAOnboardingSetupTasks = p),
      (i.isMAIBAOnboardingDraftReady = _));
  },
  66,
);
