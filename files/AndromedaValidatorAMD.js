__d(
  "AndromedaValidatorAMD",
  [
    "AndromedaValidatorConfigNUO",
    "AndromedaValidatorConfigPGD",
    "AndromedaValidatorConfigTargeting",
    "useCallFunctionInLastTick",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      r("useCallFunctionInLastTick")(function () {
        r("AndromedaValidatorConfigNUO").log(e, t, n, {});
      });
    }
    function s(e, t, n) {
      r("useCallFunctionInLastTick")(function () {
        r("AndromedaValidatorConfigPGD").log(e, t, n, {});
      });
    }
    function u(e, t, n) {
      r("useCallFunctionInLastTick")(function () {
        r("AndromedaValidatorConfigTargeting").log(e, t, n, {});
      });
    }
    ((l.useCompareAndromedaBudgetField = e),
      (l.useCompareAndromedaPGD = s),
      (l.useCompareAndromedaTargeting = u));
  },
  98,
);
