__d(
  "getMAIBANewThreadComposerPlaceholder",
  ["fbt", "ALToolTab", "MAIBAChatConstants"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return e === "REACH_PLANNER_CREATE_PLAN_WITH_AI" &&
        o("ALToolTab").getCurrentToolTab().tab === "Campaign Planner"
        ? s._(/*BTDS*/ "")
        : o("MAIBAChatConstants").NEW_THREAD_COMPOSER_PLACEHOLDER;
    }
    l.default = e;
  },
  226,
);
