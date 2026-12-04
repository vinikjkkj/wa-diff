__d(
  "WAWebSharableEventLinkSharingUserJourneyLogger",
  [
    "WAWebEventV2EventLinkSharingUserJourneyWamEvent",
    "WAWebGetSharedSessionId",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebSharableEventWamActionTs",
    "WAWebSharableEventWamErrorType",
    "WAWebWamEnumEventV2LinkSharingActionType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e(e, t) {
        ((this.$3 = r("WAWebPonyfillsCryptoRandomUUID")()),
          (this.$4 = !1),
          (this.$5 = !1),
          (this.$6 = !1),
          (this.$2 = e),
          (this.$1 = t));
      }
      var t = e.prototype;
      return (
        (t.start = function () {
          this.$6 ||
            ((this.$6 = !0),
            this.$7(
              o("WAWebWamEnumEventV2LinkSharingActionType")
                .EVENT_V2_LINK_SHARING_ACTION_TYPE.ENTRY_POINT_STARTED,
            ));
        }),
        (t.shown = function () {
          this.$5 ||
            (this.start(),
            (this.$5 = !0),
            this.$7(
              o("WAWebWamEnumEventV2LinkSharingActionType")
                .EVENT_V2_LINK_SHARING_ACTION_TYPE.SHARING_UI_SHOWN,
            ));
        }),
        (t.resetTapped = function () {
          this.$7(
            o("WAWebWamEnumEventV2LinkSharingActionType")
              .EVENT_V2_LINK_SHARING_ACTION_TYPE.SHARING_LINK_RESET_TAPPED,
          );
        }),
        (t.resetCompleted = function () {
          this.$7(
            o("WAWebWamEnumEventV2LinkSharingActionType")
              .EVENT_V2_LINK_SHARING_ACTION_TYPE.SHARING_LINK_RESET_COMPLETED,
          );
        }),
        (t.resetFailed = function (t) {
          this.$7(
            o("WAWebWamEnumEventV2LinkSharingActionType")
              .EVENT_V2_LINK_SHARING_ACTION_TYPE.SHARING_LINK_RESET_FAILED,
            {
              errorType: o(
                "WAWebSharableEventWamErrorType",
              ).getSharableEventWamErrorType(t),
            },
          );
        }),
        (t.targetTapped = function (t) {
          this.$7(
            o("WAWebWamEnumEventV2LinkSharingActionType")
              .EVENT_V2_LINK_SHARING_ACTION_TYPE.SHARING_TARGET_TAPPED,
            { target: t },
          );
        }),
        (t.targetCompleted = function (t) {
          this.$7(
            o("WAWebWamEnumEventV2LinkSharingActionType")
              .EVENT_V2_LINK_SHARING_ACTION_TYPE.SHARING_TARGET_COMPLETED,
            { target: t },
          );
        }),
        (t.targetCanceled = function (t, n) {
          this.$7(
            o("WAWebWamEnumEventV2LinkSharingActionType")
              .EVENT_V2_LINK_SHARING_ACTION_TYPE.SHARING_TARGET_CANCELED,
            {
              errorType:
                n == null
                  ? void 0
                  : o(
                      "WAWebSharableEventWamErrorType",
                    ).getSharableEventWamErrorType(n),
              target: t,
            },
          );
        }),
        (t.dismissed = function () {
          !this.$6 ||
            this.$4 ||
            ((this.$4 = !0),
            this.$7(
              o("WAWebWamEnumEventV2LinkSharingActionType")
                .EVENT_V2_LINK_SHARING_ACTION_TYPE.SHARING_UI_DISMISSED,
            ));
        }),
        (t.$7 = function (t, n) {
          var e = {
            actionTs: o(
              "WAWebSharableEventWamActionTs",
            ).getSharableEventWamActionTs(),
            appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
            eventV2LinkSharingActionType: t,
            eventV2LinkSharingEntryPoint: this.$1,
            userJourneyFunnelId: this.$3,
            waEventId: this.$2,
          };
          ((n == null ? void 0 : n.target) != null &&
            (e.eventV2LinkSharingTarget = n.target),
            (n == null ? void 0 : n.errorType) != null &&
              (e.eventV2ErrorType = n.errorType),
            new (o(
              "WAWebEventV2EventLinkSharingUserJourneyWamEvent",
            ).EventV2EventLinkSharingUserJourneyWamEvent)(e).commit());
        }),
        e
      );
    })();
    l.SharableEventLinkSharingUserJourney = e;
  },
  98,
);
