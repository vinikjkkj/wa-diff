__d(
  "WAWebSharableEventCreationUserJourneyLogger",
  [
    "WAWebChatThreadLogging",
    "WAWebEventV2CreationUserJourneyWamEvent",
    "WAWebGetSharedSessionId",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
    "WAWebNullFunc",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebSharableEventWamActionTs",
    "WAWebSharableEventWamErrorType",
    "WAWebSharableEventWamFields",
    "WAWebWamEnumEventV2CreationActionType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e(e, t) {
        ((this.$2 = null),
          (this.$4 = r("WAWebPonyfillsCryptoRandomUUID")()),
          (this.$5 = !1),
          (this.$6 = !1),
          (this.$7 = !1),
          (this.$8 = !1),
          (this.$9 = null),
          (this.$3 = e),
          (this.$1 = s(t)));
      }
      var t = e.prototype;
      return (
        (t.start = function () {
          this.$8 ||
            ((this.$8 = !0),
            this.$10(
              o("WAWebWamEnumEventV2CreationActionType")
                .EVENT_V2_CREATION_ACTION_TYPE.ENTRY_POINT_STARTED,
            ),
            this.$10(
              o("WAWebWamEnumEventV2CreationActionType")
                .EVENT_V2_CREATION_ACTION_TYPE.SCREEN_LOADED,
            ));
        }),
        (t.nuxDisclosureShown = function () {
          this.$7 ||
            ((this.$7 = !0),
            this.$10(
              o("WAWebWamEnumEventV2CreationActionType")
                .EVENT_V2_CREATION_ACTION_TYPE.NUX_DISCLOSURE_SHOWN,
            ));
        }),
        (t.nuxDisclosureDismissed = function () {
          !this.$7 ||
            this.$6 ||
            ((this.$6 = !0),
            this.$10(
              o("WAWebWamEnumEventV2CreationActionType")
                .EVENT_V2_CREATION_ACTION_TYPE.NUX_DISCLOSURE_DISMISSED,
            ));
        }),
        (t.updateDraft = function (t) {
          this.$2 = t;
        }),
        (t.submitted = function () {
          this.$10(
            o("WAWebWamEnumEventV2CreationActionType")
              .EVENT_V2_CREATION_ACTION_TYPE.CREATION_SUBMITTED,
          );
        }),
        (t.completed = function (t) {
          ((this.$9 = t),
            this.$10(
              o("WAWebWamEnumEventV2CreationActionType")
                .EVENT_V2_CREATION_ACTION_TYPE.CREATION_COMPLETED,
              { eventV2CreationFilledFields: this.$11() },
            ));
        }),
        (t.failed = function (t) {
          this.$10(
            o("WAWebWamEnumEventV2CreationActionType")
              .EVENT_V2_CREATION_ACTION_TYPE.CREATION_FAILED,
            {
              eventV2CreationFilledFields: this.$11(),
              eventV2ErrorType: o(
                "WAWebSharableEventWamErrorType",
              ).getSharableEventWamErrorType(t),
            },
          );
        }),
        (t.cancelled = function () {
          this.$10(
            o("WAWebWamEnumEventV2CreationActionType")
              .EVENT_V2_CREATION_ACTION_TYPE.CREATION_CANCELLED,
            { eventV2CreationFilledFields: this.$11() },
          );
        }),
        (t.dismissed = function () {
          !this.$8 ||
            this.$5 ||
            ((this.$5 = !0),
            this.$10(
              o("WAWebWamEnumEventV2CreationActionType")
                .EVENT_V2_CREATION_ACTION_TYPE.SCREEN_DISMISSED,
              { eventV2CreationFilledFields: this.$11() },
            ));
        }),
        (t.$11 = function () {
          var e = this.$2;
          return e == null
            ? null
            : o("WAWebSharableEventWamFields").getSharableEventWamFilledFields(
                e,
              );
        }),
        (t.$10 = function (t, n) {
          var e = {
            actionTs: o(
              "WAWebSharableEventWamActionTs",
            ).getSharableEventWamActionTs(),
            appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
            eventV2CreationActionType: t,
            userJourneyFunnelId: this.$4,
          };
          (this.$3 != null && (e.eventV2CreationEntryPoint = this.$3),
            this.$9 != null && (e.waEventId = this.$9),
            (n == null ? void 0 : n.eventV2CreationFilledFields) != null &&
              (e.eventV2CreationFilledFields = n.eventV2CreationFilledFields),
            (n == null ? void 0 : n.eventV2ErrorType) != null &&
              (e.eventV2ErrorType = n.eventV2ErrorType),
            this.$1.then(function (t) {
              return new (o(
                "WAWebEventV2CreationUserJourneyWamEvent",
              ).EventV2CreationUserJourneyWamEvent)(
                babelHelpers.extends({}, e, t),
              ).commit();
            }));
        }),
        e
      );
    })();
    async function s(e) {
      if (e == null) return {};
      var t = e.id.isGroup(),
        n = {
          eventV2CreationIsFrom1x1Chat: !t,
          eventV2CreationIsFromGroupChat: t,
        },
        r = await o("WAWebChatThreadLogging")
          .getChatThreadID(e.id.toJid())
          .catch(o("WAWebNullFunc").returnNull);
      r != null && (n.threadId = r);
      var a = e.groupMetadata;
      return (
        t &&
          a != null &&
          ((n.groupTypeClient = o("WAWebGroupType").groupTypeToGroupTypeClient(
            o("WAWebGroupMetadataGetters").getGroupType(a),
          )),
          (n.groupSize = a.size > 0 ? a.size : a.participants.length)),
        n
      );
    }
    l.SharableEventCreationUserJourney = e;
  },
  98,
);
