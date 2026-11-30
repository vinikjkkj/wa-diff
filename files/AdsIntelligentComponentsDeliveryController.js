__d(
  "AdsIntelligentComponentsDeliveryController",
  [
    "AdsICBadgesPlacement",
    "AdsICBluesCluesPlacement",
    "AdsICCampaignManagerMegaphonePlacement",
    "AdsICCampaignModalPlacement",
    "AdsICFloatingPlacement",
    "AdsICGlobalBannerPlacement",
    "AdsICInFlowPlacement",
    "AdsICMessage",
    "AdsICMessagesMap",
    "AdsICPlacementWithCap",
    "AdsIntelligentComponentsMessageContentStore",
    "AdsIntelligentComponentsTargeting",
    "AdsIntelligentComponentsTimerProvider",
    "AdsIntelligentComponentsTimerStartAction",
    "AdsReduceImmutableCPUExperiment",
    "gkx",
    "immutable",
    "isTruthy",
    "requestIdleCallback",
    "throttle",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("throttle")(function (e) {
      r("requestIdleCallback")(e);
    });
    function s(e, t) {
      return Object.keys(e).every(function (n) {
        return Object.is(e[n], t[n]);
      });
    }
    var u = (function () {
        function t() {
          var t = this,
            n;
          ((this.$10 = null),
            (this.tryStartCycle = function () {
              e(function () {
                (!r("gkx")("22348") ||
                  !r("AdsIntelligentComponentsTimerProvider")().get(
                    "timerOn",
                  )) &&
                  r("AdsIntelligentComponentsTimerStartAction").dispatch(
                    {},
                    {
                      line: "142",
                      module: "AdsIntelligentComponentsDeliveryController.js",
                      moduleID: i.id,
                    },
                  );
              });
            }),
            (this.$9 = 0),
            (this.$1 = (n = r("immutable")).Set([
              r("AdsICBluesCluesPlacement"),
              r("AdsICInFlowPlacement"),
              r("AdsICBadgesPlacement"),
              r("AdsICFloatingPlacement"),
              r("AdsICCampaignModalPlacement"),
              r("AdsICGlobalBannerPlacement"),
              r("AdsICCampaignManagerMegaphonePlacement"),
            ])),
            (this.$4 = n.Map()),
            (this.$3 = n.Set()),
            (this.$2 = n.Map().withMutations(function (e) {
              t.$1.forEach(function (t) {
                return e.set(t.getName(), r("immutable").OrderedSet());
              });
            })));
        }
        var n = t.prototype;
        return (
          (n.canUpdateVisibleMessagesCheck = function (t) {
            var e = this.$9;
            return ((this.$9 = t), this.$9 !== e);
          }),
          (n.update = function (t, n, r, o, a, i) {
            var e = this;
            (this.$8 != t && (this.resetCap(), (this.$8 = t)),
              (this.$4 = n),
              (this.$5 = r),
              (this.$6 = o),
              (this.$7 = a));
            var l = this.$11();
            return (
              this.$1.forEach(function (t) {
                e.$2 = e.$2.set(
                  t.getName(),
                  t.updateVisibleMessages(l, e.$7, i),
                );
              }),
              this.$2
            );
          }),
          (n.resetCap = function () {
            return (
              this.$1.forEach(function (e) {
                e instanceof r("AdsICPlacementWithCap") && e.resetCap();
              }),
              this
            );
          }),
          (n.getMessageState = function (t) {
            var e,
              n = this.$4.get(t),
              a = (e = this.$12()) == null ? void 0 : e[t],
              i = r("AdsIntelligentComponentsMessageContentStore").getAYMTTip(
                t,
              );
            return !n && !a && !i
              ? null
              : new (r("AdsICMessage"))({
                  id: t,
                  visiblePlacements: this.$13(t),
                  isMounted: !!this.$4.has(t),
                  isLoaded: !!a,
                  isClosed: !!this.$5.has(t),
                  passValidateCondition: !!(n && n.validateCondition(t)),
                  isMatchingContext: o(
                    "AdsIntelligentComponentsTargeting",
                  ).isMessageMatchingContext(i && i.ic_targeting_spec, this.$7),
                  adObjectID: this.$7.get("object_id"),
                  format: n && n.messageFormat,
                  componentName: n && n.componentName,
                  messageGroup: n && n.messageGroup,
                  messageType: a && a.message_type,
                  messageTypeID: a && a.message_type_id,
                  aymtData: i && i.aymt_data,
                  mustShow: a && a.must_show,
                  experiments: a && a.experiments,
                  fbJoinerKey: r(
                    "AdsIntelligentComponentsMessageContentStore",
                  ).getFBJoinerKey(t),
                  score: a && a.score,
                  qeState: a && a.qe_state,
                  isInjected: a && a.is_injected,
                  bpID: a && a.bp_id,
                  opResult: a && a.op_result,
                  messageContentCategory: a && a.message_content_category,
                });
          }),
          (n.getInvisibleReason = function (t) {
            var e;
            return (
              this.$1.forEach(function (n) {
                var o = n.getInvisibleReason(t);
                r("isTruthy")(o) && o !== "InvalidDeliveryPlacement" && (e = o);
              }),
              e
            );
          }),
          (n.$11 = function () {
            var e = this;
            if (
              o("AdsReduceImmutableCPUExperiment").isReduceImmutableCPUEnabled()
            )
              return this.$14();
            var t = this.$2.reduce(function (e, t) {
                return e.union(t);
              }, r("immutable").Set(this.$4.keys())),
              n = new (r("AdsICMessagesMap"))();
            return (
              t.forEach(function (t) {
                var r = e.getMessageState(t);
                r && (n = n.addMessage(r));
              }),
              n
            );
          }),
          (n.$14 = function () {
            var e = this,
              t = this.$4,
              n = this.$2,
              o = this.$10,
              a = o != null && o.visibleMessages === n,
              i =
                o != null && a && o.mountedContainers === t
                  ? o.messageIDs
                  : n.reduce(function (e, t) {
                      return e.union(t);
                    }, r("immutable").Set(t.keys())),
              l = new Map();
            return (
              i.forEach(function (t) {
                var n = e.$15(t, o == null ? void 0 : o.entries.get(t), a);
                n != null && l.set(t, n);
              }),
              (this.$10 = {
                entries: l,
                messageIDs: i,
                mountedContainers: t,
                visibleMessages: n,
              }),
              new (r("AdsICMessagesMap"))().setMessagesMap(
                r("immutable")
                  .OrderedMap()
                  .withMutations(function (e) {
                    l.forEach(function (t, n) {
                      var r = t.message;
                      e.set(n, r);
                    });
                  }),
              )
            );
          }),
          (n.$15 = function (t, n, a) {
            var e,
              i = this.$4.get(t),
              l = (e = this.$12()) == null ? void 0 : e[t],
              u = r("AdsIntelligentComponentsMessageContentStore").getAYMTTip(
                t,
              );
            if (!i && !l && !u) return null;
            var c = n != null && a ? n.visiblePlacements : this.$13(t),
              d = {
                id: t,
                visiblePlacements: c,
                isMounted: !!this.$4.has(t),
                isLoaded: !!l,
                isClosed: !!this.$5.has(t),
                passValidateCondition: !!(i && i.validateCondition(t)),
                isMatchingContext: o(
                  "AdsIntelligentComponentsTargeting",
                ).isMessageMatchingContext(u && u.ic_targeting_spec, this.$7),
                adObjectID: this.$7.get("object_id"),
                format: i && i.messageFormat,
                componentName: i && i.componentName,
                messageGroup: i && i.messageGroup,
                messageType: l && l.message_type,
                messageTypeID: l && l.message_type_id,
                aymtData: u && u.aymt_data,
                mustShow: l && l.must_show,
                experiments: l && l.experiments,
                fbJoinerKey: r(
                  "AdsIntelligentComponentsMessageContentStore",
                ).getFBJoinerKey(t),
                score: l && l.score,
                qeState: l && l.qe_state,
                isInjected: l && l.is_injected,
                bpID: l && l.bp_id,
                opResult: l && l.op_result,
                messageContentCategory: l && l.message_content_category,
              };
            return {
              message:
                n != null && s(d, n.values)
                  ? n.message
                  : new (r("AdsICMessage"))(d),
              values: d,
              visiblePlacements: c,
            };
          }),
          (n.$13 = function (t) {
            return this.$2.reduce(function (e, n, r) {
              return n.has(t) ? e.add(r) : e;
            }, r("immutable").Set());
          }),
          (n.$12 = function () {
            return this.$6
              ? this.$6.messages && this.$6.messages.aymt_tips
              : null;
          }),
          t
        );
      })(),
      c = new u();
    l.default = c;
  },
  98,
);
