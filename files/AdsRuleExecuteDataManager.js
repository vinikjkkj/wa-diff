__d(
  "AdsRuleExecuteDataManager",
  [
    "invariant",
    "AdsBaseDataManager",
    "AdsGraphAPI",
    "AdsRuleRuleExecuteLoadAction",
    "AdsRuleRuleExecuteLoadErrorAction",
    "QPLUserFlow",
    "promiseDone",
    "qpl",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.$AdsRuleExecuteDataManager$p_1 = function (t) {
            var e = this;
            return o("AdsGraphAPI")
              .get(i.id)
              .object("ruleID", t)
              .edge("execute")
              .post()
              .then(
                function (n) {
                  (r("QPLUserFlow").endSuccess(r("qpl")._(270209675, "3300")),
                    e.__handleSuccess(["load"], t, null, n));
                },
                function (n) {
                  (r("QPLUserFlow").endFailure(
                    r("qpl")._(270209675, "3300"),
                    "execute_rule_failed",
                    { error: n },
                  ),
                    e.__handleError(["load"], t, null, n));
                },
              );
          }),
          (n.load = function (t) {
            r("promiseDone")(this.$AdsRuleExecuteDataManager$p_1(t));
          }),
          (n.__onBatchLoaded = function (t) {
            r("AdsRuleRuleExecuteLoadAction").dispatch(
              { responses: t },
              {
                line: "60",
                module: "AdsRuleExecuteDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.__onBatchLoadError = function (t) {
            r("AdsRuleRuleExecuteLoadErrorAction").dispatch(
              { responses: t },
              {
                line: "66",
                module: "AdsRuleExecuteDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.delete = function (t) {
            s(0, 1537, this.constructor.name, "delete");
          }),
          (n.loadAll = function (t) {
            s(0, 1537, this.constructor.name, "loadAll");
          }),
          t
        );
      })(r("AdsBaseDataManager")),
      u = new e();
    l.default = u;
  },
  98,
);
