__d(
  "SAFRDynamicUIPlatformCallsTypedLogger",
  ["GeneratedLoggerUtils"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
        function e() {
          this.$1 = {};
        }
        var t = e.prototype;
        return (
          (t.log = function (t) {
            n("GeneratedLoggerUtils").log(
              "SAFRDynamicUIPlatformCallsLoggerConfig",
              this.$1,
              t,
            );
          }),
          (t.logVital = function (t) {
            n("GeneratedLoggerUtils").logImmediately(
              "SAFRDynamicUIPlatformCallsLoggerConfig",
              this.$1,
              t,
            );
          }),
          (t.logImmediately = function (t) {
            n("GeneratedLoggerUtils").logCritical(
              "SAFRDynamicUIPlatformCallsLoggerConfig",
              this.$1,
              t,
            );
          }),
          (t.clear = function () {
            return ((this.$1 = {}), this);
          }),
          (t.getData = function () {
            return babelHelpers.extends({}, this.$1);
          }),
          (t.updateData = function (t) {
            return ((this.$1 = babelHelpers.extends({}, this.$1, t)), this);
          }),
          (t.setAdAccountID = function (t) {
            return ((this.$1.ad_account_id = t), this);
          }),
          (t.setRegulatedCategories = function (t) {
            return (
              (this.$1.regulated_categories = n(
                "GeneratedLoggerUtils",
              ).serializeVector(t)),
              this
            );
          }),
          e
        );
      })(),
      l = { ad_account_id: !0, regulated_categories: !0 };
    i.default = e;
  },
  66,
);
