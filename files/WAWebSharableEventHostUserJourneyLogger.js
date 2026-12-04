__d(
  "WAWebSharableEventHostUserJourneyLogger",
  [
    "$InternalEnum",
    "WAWebEventV2DetailsHostUserJourneyWamEvent",
    "WAWebGetSharedSessionId",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebSharableEventPageSource",
    "WAWebSharableEventWamActionTs",
    "WAWebSharableEventWamErrorType",
    "WAWebWamEnumEventV2HostActionType",
    "WAWebWamEnumEventV2HostEntryPoint",
  ],
  function (t, n, r, o, a, i, l) {
    var e = null,
      s = n("$InternalEnum")({ EventMessage: "event_message" });
    function u(t, n) {
      var a;
      return ((a = e) == null ? void 0 : a.eventId) === t
        ? !1
        : ((e = {
            entryPoint: n == null ? null : I(n),
            eventId: t,
            hasPageGone: !1,
            id: r("WAWebPonyfillsCryptoRandomUUID")(),
            isDeleting: !1,
            isEditing: !1,
          }),
          k(
            t,
            o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
              .ENTRY_POINT_STARTED,
          ),
          k(
            t,
            o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
              .DETAIL_PAGE_SHOWN,
          ),
          !0);
    }
    function c(t) {
      var n = e;
      if (!(n == null || n.eventId !== t)) {
        if ((p(t), n.isDeleting)) {
          n.hasPageGone = !0;
          return;
        }
        (k(
          t,
          o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
            .DETAIL_PAGE_DISMISSED,
        ),
          (e = null));
      }
    }
    function d(e) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .EDIT_TAPPED,
      );
    }
    function m(t) {
      var n = e;
      n == null ||
        n.eventId !== t ||
        n.isEditing ||
        ((n.isEditing = !0),
        k(
          t,
          o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
            .EDIT_PAGE_SHOW,
        ));
    }
    function p(t) {
      var n = e;
      n == null ||
        n.eventId !== t ||
        !n.isEditing ||
        ((n.isEditing = !1),
        k(
          t,
          o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
            .EDIT_PAGE_DISMISSED,
        ));
    }
    function _(e) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .EDIT_CANCELED,
      );
    }
    function f(e) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .EDIT_SUBMITTED,
      );
    }
    function g(e, t) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .EDIT_COMPLETED,
        { updatedFields: t },
      );
    }
    function h(e, t) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .EDIT_FAILED,
        {
          errorType: o(
            "WAWebSharableEventWamErrorType",
          ).getSharableEventWamErrorType(t),
        },
      );
    }
    function y(e) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .GUEST_LIST_VIEWED,
      );
    }
    function C(e) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .DELETE_INVITEE_TAPPED,
      );
    }
    function b(e) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .DELETE_INVITEE_COMPLETED,
      );
    }
    function v(e, t) {
      k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .DELETE_INVITEE_FAILED,
        {
          errorType: o(
            "WAWebSharableEventWamErrorType",
          ).getSharableEventWamErrorType(t),
        },
      );
    }
    function S(t) {
      var n = e;
      n == null ||
        n.eventId !== t ||
        ((n.isDeleting = !0),
        k(
          t,
          o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
            .DELETE_EVENT_TAPPED,
        ));
    }
    function R(e) {
      (k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .DELETE_EVENT_COMPLETED,
      ),
        E(e));
    }
    function L(e, t) {
      (k(
        e,
        o("WAWebWamEnumEventV2HostActionType").EVENT_V2_HOST_ACTION_TYPE
          .DELETE_EVENT_FAILED,
        {
          errorType: o(
            "WAWebSharableEventWamErrorType",
          ).getSharableEventWamErrorType(t),
        },
      ),
        E(e));
    }
    function E(t) {
      var n = e;
      n == null ||
        n.eventId !== t ||
        ((n.isDeleting = !1), n.hasPageGone && c(t));
    }
    function k(t, n, r) {
      var a = e;
      if (!(a == null || a.eventId !== t)) {
        var i = {
          actionTs: o(
            "WAWebSharableEventWamActionTs",
          ).getSharableEventWamActionTs(),
          appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
          eventV2HostActionType: n,
          userJourneyFunnelId: a.id,
          waEventId: t,
        };
        (a.entryPoint != null && (i.eventV2HostEntryPoint = a.entryPoint),
          (r == null ? void 0 : r.updatedFields) != null &&
            r.updatedFields !== "" &&
            (i.eventV2HostUpdatedFields = r.updatedFields),
          (r == null ? void 0 : r.errorType) != null &&
            (i.eventV2ErrorType = r.errorType),
          new (o(
            "WAWebEventV2DetailsHostUserJourneyWamEvent",
          ).EventV2DetailsHostUserJourneyWamEvent)(i).commit());
      }
    }
    function I(e) {
      return e ===
        o("WAWebSharableEventPageSource").SharableEventPageSource.EventList
        ? o("WAWebWamEnumEventV2HostEntryPoint").EVENT_V2_HOST_ENTRY_POINT
            .EVENT_LIST
        : e ===
            o("WAWebSharableEventPageSource").SharableEventPageSource
              .EventCreation
          ? o("WAWebWamEnumEventV2HostEntryPoint").EVENT_V2_HOST_ENTRY_POINT
              .EVENT_CREATION
          : e ===
              o("WAWebSharableEventPageSource").SharableEventPageSource
                .EventLink
            ? o("WAWebWamEnumEventV2HostEntryPoint").EVENT_V2_HOST_ENTRY_POINT
                .EVENT_LINK
            : e ===
                o("WAWebSharableEventPageSource").SharableEventPageSource
                  .Notification
              ? o("WAWebWamEnumEventV2HostEntryPoint").EVENT_V2_HOST_ENTRY_POINT
                  .NOTIFICATION
              : e ===
                  o("WAWebSharableEventPageSource").SharableEventPageSource
                    .EventMessageEdit
                ? o("WAWebWamEnumEventV2HostEntryPoint")
                    .EVENT_V2_HOST_ENTRY_POINT.EVENT_MESSAGE_EDIT_CTA
                : e === s.EventMessage
                  ? o("WAWebWamEnumEventV2HostEntryPoint")
                      .EVENT_V2_HOST_ENTRY_POINT.EVENT_MESSAGE
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    ((l.SharableEventHostSurface = s),
      (l.startSharableEventHostJourney = u),
      (l.endSharableEventHostJourney = c),
      (l.logSharableEventHostEditTapped = d),
      (l.logSharableEventHostEditStarted = m),
      (l.logSharableEventHostEditEnded = p),
      (l.logSharableEventHostEditCanceled = _),
      (l.logSharableEventHostEditSubmitted = f),
      (l.logSharableEventHostEditCompleted = g),
      (l.logSharableEventHostEditFailed = h),
      (l.logSharableEventHostGuestListViewed = y),
      (l.logSharableEventHostGuestRemoveTapped = C),
      (l.logSharableEventHostGuestRemoved = b),
      (l.logSharableEventHostGuestRemoveFailed = v),
      (l.logSharableEventHostDeleteTapped = S),
      (l.logSharableEventHostDeleted = R),
      (l.logSharableEventHostDeleteFailed = L));
  },
  98,
);
