__d(
  "AdsIntelligentComponentsStore",
  [
    "AHGLogUtils",
    "AYMTClientSideLogging",
    "AYMTTipDismissalNotifier",
    "AdsCMPageChangeActionFlux",
    "AdsDataAtom",
    "AdsICDeliveryDebuggerUtils",
    "AdsIntelligentComponentsActions",
    "AdsIntelligentComponentsClickMessageActionFlux",
    "AdsIntelligentComponentsCloseMessageActionFlux",
    "AdsIntelligentComponentsCompleteTourActionFlux",
    "AdsIntelligentComponentsMessageContentStore",
    "AdsIntelligentComponentsMountingBatchActionFlux",
    "AdsIntelligentComponentsResetMessagesCapActionFlux",
    "AdsIntelligentComponentsTourStepActionFlux",
    "AdsInterfacesRouteUpdateParamsDataActionFlux",
    "FBLogger",
    "FluxReduceStore",
    "immutable",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 100,
      u = r("immutable").Record({
        mountedContainers: r("immutable").Map(),
        closedMessages: r("immutable").Set(),
        resetCapCycle: 0,
      }),
      c = (function (t) {
        function n() {
          return t.call(this, e || (e = r("AdsDataAtom"))) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getInitialState = function () {
            return u();
          }),
          (a.__getActionTypes = function () {
            return [
              o("AdsCMPageChangeActionFlux").actionType,
              o("AdsIntelligentComponentsClickMessageActionFlux").actionType,
              o("AdsIntelligentComponentsCloseMessageActionFlux").actionType,
              o("AdsIntelligentComponentsCompleteTourActionFlux").actionType,
              o("AdsIntelligentComponentsMountingBatchActionFlux").actionType,
              o("AdsIntelligentComponentsResetMessagesCapActionFlux")
                .actionType,
              o("AdsIntelligentComponentsTourStepActionFlux").actionType,
              o("AdsInterfacesRouteUpdateParamsDataActionFlux").actionType,
            ];
          }),
          (a.$AdsIntelligentComponentsStore$p_1 = function (t, n) {
            return t.set("closedMessages", t.get("closedMessages").add(n));
          }),
          (a.$AdsIntelligentComponentsStore$p_2 = function (t, n, r, a, i, l) {
            var e = t.get("mountedContainers");
            return (
              e.has(n) ||
                ((e = e.set(n, {
                  messageFormat: r,
                  componentName: a,
                  messageGroup: i,
                  validateCondition: l,
                })),
                o("AHGLogUtils").logMountContainer(r, a, n)),
              t.set("mountedContainers", e)
            );
          }),
          (a.$AdsIntelligentComponentsStore$p_3 = function (t, n) {
            var e = t.get("mountedContainers");
            return e.has(n)
              ? ((e = e.remove(n)), t.set("mountedContainers", e))
              : t;
          }),
          (a.$AdsIntelligentComponentsStore$p_4 = function (t, n) {
            for (var e = t, r = 0; r < n.changes.length; r++) {
              var o = n.changes[r];
              switch (o.type) {
                case "mount": {
                  e = this.$AdsIntelligentComponentsStore$p_2(
                    e,
                    o.messageID,
                    o.messageFormat,
                    o.componentName,
                    o.messageGroup,
                    o.validateCondition,
                  );
                  break;
                }
                case "unmount": {
                  e = this.$AdsIntelligentComponentsStore$p_3(e, o.messageID);
                  break;
                }
              }
            }
            return e;
          }),
          (a.$AdsIntelligentComponentsStore$p_5 = function (t, n, o, a) {
            a === void 0 && (a = []);
            var e = r("AdsIntelligentComponentsMessageContentStore").getAYMTTip(
              t,
            );
            return e
              ? (e && e.aymt_data && o.apply(void 0, [e.aymt_data].concat(a)),
                !1)
              : (r("FBLogger")("ads").warn(n), !0);
          }),
          (a.reduce = function (t, n) {
            var e = n.action;
            switch (
              (r("AdsICDeliveryDebuggerUtils").isVerboseDebugModeOn() &&
                e.type.startsWith("AdsIntelligentComponents") &&
                r("FBLogger")("ads").info(e.type, JSON.stringify(e)),
              e.type)
            ) {
              case o("AdsIntelligentComponentsResetMessagesCapActionFlux")
                .actionType:
                return t.update("resetCapCycle", function (e) {
                  return e + 1;
                });
              case o("AdsInterfacesRouteUpdateParamsDataActionFlux").actionType:
                var a = e.data.isNavigation;
                return (
                  a &&
                    r("setTimeout")(function () {
                      return o(
                        "AdsIntelligentComponentsActions",
                      ).resetMessagesCap();
                    }, s),
                  t
                );
              case o("AdsCMPageChangeActionFlux").actionType:
                return (
                  r("setTimeout")(function () {
                    return o(
                      "AdsIntelligentComponentsActions",
                    ).resetMessagesCap();
                  }, s),
                  t
                );
              case o("AdsIntelligentComponentsMountingBatchActionFlux")
                .actionType:
                return this.$AdsIntelligentComponentsStore$p_4(t, e);
              case o("AdsIntelligentComponentsClickMessageActionFlux")
                .actionType: {
                var i = e.messageID,
                  l = this.$AdsIntelligentComponentsStore$p_5(
                    i,
                    "Failed to click message " + i + ". It is not visible.",
                    function (t) {
                      (o("AYMTClientSideLogging").logClickNew(t),
                        e.shouldClose &&
                          o(
                            "AYMTTipDismissalNotifier",
                          ).notifyTipDismissalAfterDispatch(t.tip_id));
                    },
                  );
                return l
                  ? t
                  : e.shouldClose
                    ? this.$AdsIntelligentComponentsStore$p_1(t, i)
                    : t;
              }
              case o("AdsIntelligentComponentsCloseMessageActionFlux")
                .actionType: {
                var u,
                  c,
                  d,
                  m,
                  p = e.messageID,
                  _ = e.shouldLogXout,
                  f = _ === void 0 ? !0 : _,
                  g = e.step,
                  h = this.$AdsIntelligentComponentsStore$p_5(
                    p,
                    "Failed to close message " + p + ". It is not visible.",
                    function (e) {
                      (f
                        ? o("AYMTClientSideLogging").logXoutNew(e, void 0, !1)
                        : o("AYMTClientSideLogging").suppressTipNew(e, !1),
                        o(
                          "AYMTTipDismissalNotifier",
                        ).notifyTipDismissalAfterDispatch(e.tip_id));
                    },
                  );
                if (h) return t;
                if (!f) return this.$AdsIntelligentComponentsStore$p_1(t, p);
                var y = t.get("mountedContainers"),
                  C =
                    (u = e.messageFormat) != null
                      ? u
                      : (c = y.get(p)) == null
                        ? void 0
                        : c.messageFormat;
                return (
                  o("AHGLogUtils").logXOut(
                    C,
                    (d = (m = y.get(p)) == null ? void 0 : m.componentName) !=
                      null
                      ? d
                      : "",
                    p,
                    r(
                      "AdsIntelligentComponentsMessageContentStore",
                    ).getFBJoinerKey(p),
                    g,
                  ),
                  this.$AdsIntelligentComponentsStore$p_1(t, p)
                );
              }
              case o("AdsIntelligentComponentsCompleteTourActionFlux")
                .actionType: {
                var b = e.messageID,
                  v = this.$AdsIntelligentComponentsStore$p_5(
                    b,
                    "Failed to complete tour " + b + ". It is not visible.",
                    function (t) {
                      (o("AYMTClientSideLogging").logTourCompleteNew(t),
                        e.shouldClose &&
                          o(
                            "AYMTTipDismissalNotifier",
                          ).notifyTipDismissalAfterDispatch(t.tip_id));
                    },
                  );
                return v
                  ? t
                  : e.shouldClose
                    ? this.$AdsIntelligentComponentsStore$p_1(t, b)
                    : t;
              }
              case o("AdsIntelligentComponentsTourStepActionFlux").actionType: {
                var S = e.messageID,
                  R = e.step;
                return (
                  this.$AdsIntelligentComponentsStore$p_5(
                    S,
                    "Failed to step tour " + S + ". It is not visible.",
                    o("AYMTClientSideLogging").logTourStepImpressionNew,
                    [R],
                  ),
                  t
                );
              }
              default:
                return t;
            }
          }),
          n
        );
      })(r("FluxReduceStore"));
    c.__moduleID = i.id;
    var d = new c();
    l.default = d;
  },
  98,
);
