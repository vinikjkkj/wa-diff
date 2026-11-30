__d(
  "AdsRuleReducerUtils",
  [
    "AdsRuleConversionUtils",
    "AdsRuleDataManager",
    "AdsRuleRuleCreateErrorAction",
    "AdsRuleRuleEditErrorAction",
    "FBLogger",
    "LoadObject",
    "Promise",
    "QPLUserFlow",
    "RuleEngineTypedLogger",
    "dangerouslyBypassDispatchError",
    "getErrorSafe",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, a, l, s, u, c) {
      var m;
      try {
        m = o("AdsRuleConversionUtils").ruleInputToAPICreate(t, s);
      } catch (t) {
        return (
          r("dangerouslyBypassDispatchError")(function () {
            var e = "Failed to create rule because the conversion failed";
            (d(r("getErrorSafe")(t), e, "creation_conversion_error", a),
              r("AdsRuleRuleCreateErrorAction").dispatch(
                { accountID: a, apiRule: null },
                {
                  line: "69",
                  module: "AdsRuleReducerUtils.js",
                  moduleID: i.id,
                },
              ));
          }),
          (e || (e = n("Promise"))).resolve(!1)
        );
      }
      return r("AdsRuleDataManager")
        .create(a, m, l, u, c)
        .catch(function (e) {
          var t = "Failed to create rule because a response handler threw";
          return (d(r("getErrorSafe")(e), t, "creation_request_error", a), !1);
        });
    }
    function u(e, t, n, a) {
      var l = null;
      try {
        ((l = o("AdsRuleConversionUtils").ruleInputToAPIEdit(t, a)),
          r("AdsRuleDataManager").edit(e, l, {
            errorName: "edit_rule_failed",
            event: r("qpl")._(270206351, "3553"),
          }));
      } catch (t) {
        (r("QPLUserFlow").endFailure(
          r("qpl")._(270206351, "3553"),
          "edit_rule_conversion_failed",
          { error: r("getErrorSafe")(t) },
        ),
          r("dangerouslyBypassDispatchError")(function () {
            var o = "Failed to edit rule because the conversion failed";
            (d(r("getErrorSafe")(t), o, "edit_conversion_error", n, [e]),
              r("AdsRuleRuleEditErrorAction").dispatch(
                { accountID: n, apiRule: l },
                {
                  line: "122",
                  module: "AdsRuleReducerUtils.js",
                  moduleID: i.id,
                },
              ));
          }));
      }
    }
    function c(e) {
      var t = [];
      return (
        e.forEach(function (e, n) {
          var a;
          try {
            if (((a = o("AdsRuleConversionUtils").fromAPI(e)), a == null)) {
              m("ui_conversion_rule_ignored", [e.id]).log();
              return;
            }
          } catch (t) {
            var l = "Unexpected failure converting API rule to UI rule";
            d(r("getErrorSafe")(t), l, "ui_conversion_failed", null, [e.id]);
            return;
          }
          t.push([n, r("LoadObject").withValue(a, { creatorModuleID: i.id })]);
        }),
        t
      );
    }
    function d(e, t, n, o, a) {
      (o === void 0 && (o = null),
        a === void 0 && (a = null),
        m(n, a, o).log(),
        r("FBLogger")("ads").catching(e).mustfix(t));
    }
    function m(e, t, n) {
      return (
        t === void 0 && (t = null),
        n === void 0 && (n = null),
        new (r("RuleEngineTypedLogger"))()
          .setEvent(e)
          .setActualEventTime(Math.floor(Date.now() / 1e3))
          .setTargetAccountID(n)
          .setRuleIds(t)
      );
    }
    ((l.createRule = s), (l.editRule = u), (l.convertRules = c));
  },
  98,
);
