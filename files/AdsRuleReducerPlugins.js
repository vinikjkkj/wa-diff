__d(
  "AdsRuleReducerPlugins",
  [
    "AdsManagerQPLUserFlowLogger",
    "AdsRuleDataManager",
    "AdsRuleExecuteDataManager",
    "AdsRuleReducerUtils",
    "FBLogger",
    "QPLUserFlow",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = Number(n.ruleID.slice(-9)),
            a = r("qpl")._(270216694, "3334");
          return (
            o("AdsManagerQPLUserFlowLogger").start(a, {
              instanceKey: e,
              timeoutInMs: 6e4,
            }),
            r("AdsRuleDataManager").edit(
              n.ruleID,
              { status: n.status },
              {
                errorName: "toggle_rule_status_failed",
                event: a,
                instanceKey: e,
              },
            ),
            t
          );
        },
      },
      s = {
        reduce: function (t, n) {
          return (r("AdsRuleDataManager").deleteRule(n.accountID, n.ruleID), t);
        },
      },
      u = {
        reduce: function (t, n) {
          return (
            o("AdsRuleReducerUtils")
              .createRule(
                n.ruleInput,
                n.accountID,
                n.uiCreationSource,
                n.attributionWindowExperimentGroup,
              )
              .then(function (e) {
                var t = r("qpl")._(270216450, "3229");
                e
                  ? r("QPLUserFlow").endSuccess(t)
                  : r("QPLUserFlow").endFailure(t, "create_rule_failed");
              }),
            t
          );
        },
      },
      c = {
        reduce: function (t, n) {
          return n.ruleInput.originalRule == null
            ? (r("FBLogger")("ads").mustfix(
                "Failed to edit rule because action.ruleInput.originalRule is null",
              ),
              r("QPLUserFlow").endFailure(
                r("qpl")._(270206351, "3553"),
                "original_rule_missing",
              ),
              t)
            : (o("AdsRuleReducerUtils").editRule(
                n.ruleInput.originalRule.id,
                n.ruleInput,
                n.accountID,
                n.attributionWindowExperimentGroup,
              ),
              t);
        },
      },
      d = {
        reduce: function (t, n) {
          var e = o("AdsRuleReducerUtils").convertRules(n.rules);
          return t.merge(e);
        },
      },
      m = {
        reduce: function (t, n) {
          return t.setMultipleErrors(n.errors);
        },
      },
      p = {
        reduce: function (t, n) {
          return (r("AdsRuleExecuteDataManager").load(n.ruleID), t);
        },
      };
    ((l.AdsRuleTableUpdateStatusReducerPlugin = e),
      (l.AdsRuleDialogDeleteReducerPlugin = s),
      (l.AdsRuleDialogCreateReducerPlugin = u),
      (l.AdsRuleDialogEditReducerPlugin = c),
      (l.AdsRuleRuleBatchLoadedReducerPlugin = d),
      (l.AdsRuleRuleBatchLoadErrorReducerPlugin = m),
      (l.AdsRuleRuleExecuteRunActionReducerPlugin = p));
  },
  98,
);
