__d(
  "AdsRuleDataManager",
  [
    "fbt",
    "invariant",
    "AdsAddToastCardAction",
    "AdsBaseDataManager",
    "AdsGraphAPI",
    "AdsRuleFields",
    "AdsRuleRuleBatchLoadAction",
    "AdsRuleRuleBatchLoadErrorAction",
    "AdsRuleRuleCreateAction",
    "AdsRuleRuleCreateErrorAction",
    "AdsRuleRuleDeleteAction",
    "AdsRuleRuleDeleteErrorAction",
    "AdsRuleRuleEditAction",
    "AdsRuleRuleEditErrorAction",
    "FBLogger",
    "QPLUserFlow",
    "RuleEngineTypedLogger",
    "adsRuleRecommendedRulesLogging",
    "getErrorSafe",
    "promiseDone",
    "qpl",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = (function (e) {
        function t() {
          var t;
          return (
            (t = e.call(this) || this),
            (t.load = function (e) {
              r("promiseDone")(t.$AdsRuleDataManager$p_2(e));
            }),
            (t.$AdsRuleDataManager$p_1 = new (r("RuleEngineTypedLogger"))()),
            t
          );
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.$AdsRuleDataManager$p_2 = function (t) {
            var e = this;
            return o("AdsGraphAPI")
              .get(i.id)
              .object("adrule", t.toString())
              .batched()
              .get({ date_format: "U", fields: r("AdsRuleFields") })
              .then(
                function (n) {
                  return (e.__handleSuccess(["load"], t, null, n), n);
                },
                function (n) {
                  return e.__handleError(["load"], t, null, n);
                },
              );
          }),
          (n.loadAll = function (t) {
            t.forEach(this.load);
          }),
          (n.__onBatchLoaded = function (t) {
            r("AdsRuleRuleBatchLoadAction").dispatch(
              { rules: t },
              { line: "90", module: "AdsRuleDataManager.js", moduleID: i.id },
            );
          }),
          (n.__onBatchLoadError = function (t) {
            r("AdsRuleRuleBatchLoadErrorAction").dispatch(
              { errors: t },
              { line: "96", module: "AdsRuleDataManager.js", moduleID: i.id },
            );
          }),
          (n.create = function (t, n, a, l, s) {
            var e = this,
              u = {
                execution_spec: n.execution_spec,
                evaluation_spec: n.evaluation_spec,
              },
              c = babelHelpers.extends(
                {
                  name: n.name,
                  schedule_spec: n.schedule_spec,
                  status: n.status,
                },
                u,
              );
            (a != null &&
              (c = babelHelpers.extends({}, c, { ui_creation_source: a })),
              l != null &&
                (c = babelHelpers.extends({}, c, { recommended_rule_key: l })));
            var d = o("AdsGraphAPI")
              .get(i.id)
              .adaccount(t)
              .edge("adrules_library")
              .declareOnly()
              .post(c);
            return d.go().then(
              function (n) {
                e.$AdsRuleDataManager$p_3(l, n.id, a, s);
                try {
                  e.$AdsRuleDataManager$p_4(n.id, t, a);
                } catch (e) {
                  r("FBLogger")("ads")
                    .catching(r("getErrorSafe")(e))
                    .mustfix("Rule created, but reporting the creation threw");
                }
                return !0;
              },
              function (n) {
                return (
                  e.$AdsRuleDataManager$p_3(l, null, a, s),
                  e.$AdsRuleDataManager$p_5(n, t),
                  !1
                );
              },
            );
          }),
          (n.edit = function (t, n, a) {
            var e = this;
            r("promiseDone")(
              o("AdsGraphAPI").get(i.id).object("rule", t).post(n),
              function (o) {
                (a != null &&
                  r("QPLUserFlow").endSuccess(a.event, {
                    instanceKey: a.instanceKey,
                  }),
                  e.$AdsRuleDataManager$p_2(t),
                  n.status === "ENABLED"
                    ? e.$AdsRuleDataManager$p_1.setEvent("rule_enabled_success")
                    : n.status === "DISABLED"
                      ? e.$AdsRuleDataManager$p_1.setEvent(
                          "rule_disabled_success",
                        )
                      : e.$AdsRuleDataManager$p_1.setEvent("edit_success"),
                  e.$AdsRuleDataManager$p_1
                    .setActualEventTime(Math.floor(Date.now() / 1e3))
                    .setRuleIds([t])
                    .log(),
                  r("AdsRuleRuleEditAction").dispatch(
                    { ruleID: t },
                    {
                      line: "214",
                      module: "AdsRuleDataManager.js",
                      moduleID: i.id,
                    },
                  ));
              },
              function (o) {
                (a != null &&
                  r("QPLUserFlow").endFailure(a.event, a.errorName, {
                    error: o,
                    instanceKey: a.instanceKey,
                  }),
                  n.status === "ENABLED"
                    ? e.$AdsRuleDataManager$p_1.setEvent("rule_enabled_error")
                    : n.status === "DISABLED"
                      ? e.$AdsRuleDataManager$p_1.setEvent(
                          "rule_disabled_error",
                        )
                      : e.$AdsRuleDataManager$p_1.setEvent("edit_error"),
                  e.$AdsRuleDataManager$p_1
                    .setActualEventTime(Math.floor(Date.now() / 1e3))
                    .setRuleIds([t])
                    .log(),
                  r("AdsRuleRuleEditErrorAction").dispatch(
                    { error: o, ruleID: t },
                    {
                      line: "237",
                      module: "AdsRuleDataManager.js",
                      moduleID: i.id,
                    },
                  ));
              },
            );
          }),
          (n.$AdsRuleDataManager$p_3 = function (t, n, a, i) {
            if (t != null)
              try {
                o(
                  "adsRuleRecommendedRulesLogging",
                ).logAdsRuleRecommendedRuleCreated({
                  recommendedRuleKey: t,
                  ruleID: n,
                  thresholdVariant: i,
                  uiCreationSource: a,
                });
              } catch (e) {
                r("FBLogger")("ads")
                  .catching(r("getErrorSafe")(e))
                  .mustfix(
                    "Logging a rule created from a recommendation threw",
                  );
              }
          }),
          (n.$AdsRuleDataManager$p_4 = function (t, n, o) {
            if (
              (this.$AdsRuleDataManager$p_1
                .setEvent("creation_success")
                .setTargetAccountID(n)
                .setActualEventTime(Math.floor(Date.now() / 1e3))
                .setRuleIds([t])
                .log(),
              r("AdsRuleRuleCreateAction").dispatch(
                { accountID: n, ruleID: t },
                {
                  line: "282",
                  module: "AdsRuleDataManager.js",
                  moduleID: i.id,
                },
              ),
              o !== "rules_recommended_rules_dialog")
            ) {
              var e = {
                id: "AdsRuleRuleCreationSuccessToast",
                cardType: "success",
                canDismiss: !0,
                dismissTimer: 5e3,
                header: s._(/*BTDS*/ ""),
                bodyText: s._(/*BTDS*/ ""),
              };
              r("AdsAddToastCardAction").dispatch(
                { toastCard: e },
                {
                  line: "312",
                  module: "AdsRuleDataManager.js",
                  moduleID: i.id,
                },
              );
            }
          }),
          (n.$AdsRuleDataManager$p_5 = function (t, n) {
            (r("AdsRuleRuleCreateErrorAction").dispatch(
              { error: t, accountID: n },
              { line: "321", module: "AdsRuleDataManager.js", moduleID: i.id },
            ),
              this.$AdsRuleDataManager$p_1
                .setEvent("creation_request_error")
                .setTargetAccountID(n)
                .setActualEventTime(Math.floor(Date.now() / 1e3))
                .setAPIFbtraceID(t.fbtrace_id)
                .log());
          }),
          (n.deleteRule = function (t, n) {
            var e = this;
            r("promiseDone")(
              o("AdsGraphAPI").get(i.id).object("ad_rule", n).remove(),
              function (o) {
                (r("QPLUserFlow").endSuccess(r("qpl")._(270218988, "3008")),
                  e.$AdsRuleDataManager$p_6(t, n));
              },
              function (e) {
                (r("QPLUserFlow").endFailure(
                  r("qpl")._(270218988, "3008"),
                  "delete_rule_failed",
                  { error: e },
                ),
                  r("AdsRuleRuleDeleteErrorAction").dispatch(
                    { accountID: t, error: e, ruleID: n },
                    {
                      line: "349",
                      module: "AdsRuleDataManager.js",
                      moduleID: i.id,
                    },
                  ));
              },
            );
          }),
          (n.$AdsRuleDataManager$p_6 = function (t, n) {
            r("AdsRuleRuleDeleteAction").dispatch(
              { accountID: t, ruleID: n },
              { line: "359", module: "AdsRuleDataManager.js", moduleID: i.id },
            );
            var e = {
              id: "AdsRuleRuleDeletionSuccessToast",
              cardType: "success",
              canDismiss: !0,
              dismissTimer: 5e3,
              header: s._(/*BTDS*/ ""),
              bodyText: s._(/*BTDS*/ ""),
            };
            r("AdsAddToastCardAction").dispatch(
              { toastCard: e },
              { line: "380", module: "AdsRuleDataManager.js", moduleID: i.id },
            );
          }),
          (n.__getObjectTypeLabel = function () {
            return s._(/*BTDS*/ "");
          }),
          (n.delete = function (t) {
            u(0, 1537, this.constructor.name, "delete");
          }),
          t
        );
      })(r("AdsBaseDataManager")),
      c = new e();
    l.default = c;
  },
  226,
);
