__d(
  "WAWebLegacyEventListItems",
  [
    "WAWebApiParse",
    "WAWebFrontendMsgGetters",
    "WAWebKeepInChatMsgUtils",
    "WAWebLidMigrationUtils",
    "WAWebMsgGetters",
    "WAWebProtobufsE2E.pb",
    "WAWebSharableEventListFilters",
    "WAWebSharableEventStorageEnums",
    "WAWebSharableEventTiming",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n,
        r,
        a,
        i,
        l = o("WAWebFrontendMsgGetters").getAsEventCreation(e);
      if (
        l == null ||
        l.isEventCanceled ||
        o("WAWebMsgGetters").getEventInvalidated(e) ||
        o("WAWebKeepInChatMsgUtils").isExpiredAndNotKept(e)
      )
        return null;
      var s = o("WAWebMsgGetters").getSender(e),
        u =
          l.eventJoinLink != null
            ? (n = o("WAWebApiParse").parseCallLink(l.eventJoinLink)) == null
              ? void 0
              : n.data
            : null;
      return {
        id: "legacy:" + l.id.toString(),
        message: l,
        name: l.eventName,
        startTsSec: l.eventStartTime,
        endTsSec: l.eventEndTime === 0 ? null : l.eventEndTime,
        creatorLid: s != null ? o("WAWebLidMigrationUtils").toUserLid(s) : null,
        locationName:
          (r = (a = l.eventLocation) == null ? void 0 : a.name) != null
            ? r
            : (i = l.eventLocation) == null
              ? void 0
              : i.address,
        callLinkToken: u == null ? void 0 : u.token,
        callLinkMediaType: (function (e) {
          return e === "voice"
            ? o("WAWebSharableEventStorageEnums").SharableEventCallLinkMediaType
                .Voice
            : e === "video"
              ? o("WAWebSharableEventStorageEnums")
                  .SharableEventCallLinkMediaType.Video
              : null;
        })(u == null ? void 0 : u.callType),
        coverImageUrl: null,
        viewerResponse:
          t ===
          o("WAWebProtobufsE2E.pb")
            .Message$EventResponseMessage$EventResponseType.GOING
            ? o("WAWebSharableEventStorageEnums").SharableEventStoredRsvpStatus
                .Going
            : t ===
                o("WAWebProtobufsE2E.pb")
                  .Message$EventResponseMessage$EventResponseType.MAYBE
              ? o("WAWebSharableEventStorageEnums")
                  .SharableEventStoredRsvpStatus.Maybe
              : t ===
                  o("WAWebProtobufsE2E.pb")
                    .Message$EventResponseMessage$EventResponseType.NOT_GOING
                ? o("WAWebSharableEventStorageEnums")
                    .SharableEventStoredRsvpStatus.NotGoing
                : o("WAWebSharableEventStorageEnums")
                    .SharableEventStoredRsvpStatus.NoResponse,
      };
    }
    function s(e, t, n) {
      var r = [],
        a = [];
      for (var i of e)
        o("WAWebSharableEventTiming").computeSharableEventEffectiveEndTsSec(
          i,
        ) <= n
          ? t ===
              o("WAWebSharableEventListFilters").SharableEventListFilter.All &&
            a.push(i)
          : u(i, t) && r.push(i);
      return { upcoming: r, past: a };
    }
    function u(e, t) {
      return t ===
        o("WAWebSharableEventListFilters").SharableEventListFilter.All
        ? !0
        : t ===
            o("WAWebSharableEventListFilters").SharableEventListFilter
              .ScheduledCalls
          ? e.callLinkToken != null
          : t ===
              o("WAWebSharableEventListFilters").SharableEventListFilter
                .NotResponded
            ? !e.message.id.fromMe &&
              e.viewerResponse ===
                o("WAWebSharableEventStorageEnums")
                  .SharableEventStoredRsvpStatus.NoResponse
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    ((l.toLegacyEventListItem = e), (l.selectLegacyEventListSections = s));
  },
  98,
);
