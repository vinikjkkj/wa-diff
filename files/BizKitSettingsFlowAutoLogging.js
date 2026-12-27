__d(
  "BizKitSettingsFlowAutoLogging",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = { nonInteractive: !0, trackVisibilityThreshold: 0.5 };
    function l(e, t) {
      return { flow: e, step: t.toLowerCase() };
    }
    function s(e, t) {
      return (
        t == null ||
          ((e.outcome = t.outcome),
          t.outcome !== "success" &&
            t.errorCategory != null &&
            (e.error_category = t.errorCategory),
          t.itemCount != null && (e.item_count = String(t.itemCount))),
        e
      );
    }
    function u(t, n, r) {
      var o = l(t, n);
      return {
        capability: e,
        metadata: s(babelHelpers.extends({}, l(t, n)), r),
        surface: o.flow + "_" + o.step,
        uiEventMetadata: { click: o },
      };
    }
    function c(e, t, n, r) {
      var o;
      return babelHelpers.extends({}, e, {
        metadata: s(babelHelpers.extends({}, e.metadata, l(t, n)), r),
        uiEventMetadata: babelHelpers.extends({}, e.uiEventMetadata, {
          click: babelHelpers.extends(
            {},
            (o = e.uiEventMetadata) == null ? void 0 : o.click,
            l(t, n),
          ),
        }),
      });
    }
    function d(e, t) {
      return {
        surface: t != null ? t : e,
        uiEventMetadata: { click: { action_type: e } },
      };
    }
    var m = {
      BACK: d("back"),
      CANCEL: d("cancel"),
      CONFIRM: d("confirm"),
      CONTINUE: d("continue"),
      DONE: d("done"),
      RETRY: d("retry"),
      SKIP: d("skip"),
      SUBMIT: d("submit"),
    };
    ((i.getBizKitSettingsFlowStepLogging = u),
      (i.withBizKitSettingsFlowStepMetadata = c),
      (i.getBizKitSettingsFlowActionLogging = d),
      (i.BIZKIT_SETTINGS_FLOW_ACTION_LOGGING = m));
  },
  66,
);
