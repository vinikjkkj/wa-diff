__d(
  "WAWebSharableEventInviteeUserJourneyLogger",
  [
    "$InternalEnum",
    "WAWebEventV2DetailsInviteeUserJourneyWamEvent",
    "WAWebGetSharedSessionId",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebSharableEventPageSource",
    "WAWebSharableEventWamActionTs",
    "WAWebSharableEventWamErrorType",
    "WAWebWamEnumEventV2InviteeActionType",
    "WAWebWamEnumEventV2InviteeEntryPoint",
    "WAWebWamEnumEventV2InviteeRsvpValue",
  ],
  function (t, n, r, o, a, i, l) {
    var e = null,
      s = new Map(),
      u = n("$InternalEnum")({ EventMessage: "event_message" });
    function c(t, n, a) {
      var i;
      ((i = e) == null ? void 0 : i.eventId) !== t &&
        ((e = {
          entryPoint: n == null ? null : N(n),
          eventId: t,
          id: r("WAWebPonyfillsCryptoRandomUUID")(),
          isLeaving: !1,
          isPreview: a,
        }),
        $(
          t,
          o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
            .ENTRY_POINT_STARTED,
        ),
        $(
          t,
          a
            ? o("WAWebWamEnumEventV2InviteeActionType")
                .EVENT_V2_INVITEE_ACTION_TYPE.PREVIEW_PAGE_SHOWN
            : o("WAWebWamEnumEventV2InviteeActionType")
                .EVENT_V2_INVITEE_ACTION_TYPE.DETAIL_PAGE_SHOWN,
        ));
    }
    function d(t) {
      var n = e;
      if (!(n == null || n.eventId !== t)) {
        if (((e = null), n.isLeaving)) {
          s.set(n.id, n);
          return;
        }
        I(n);
      }
    }
    function m(e) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .RSVP_TAPPED,
      );
    }
    function p(e) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .RSVP_SHEET_SHOWN,
      );
    }
    function _(e) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .RSVP_SHEET_DISMISSED,
      );
    }
    function f(e, t) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .RSVP_SHEET_OPTION_TAPPED,
        { rsvpValue: M(t) },
      );
    }
    function g(e, t) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .RSVP_COMPLETED,
        { rsvpValue: M(t) },
      );
    }
    function h(e, t) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .RSVP_FAILED,
        {
          errorType: o(
            "WAWebSharableEventWamErrorType",
          ).getSharableEventWamErrorType(t),
        },
      );
    }
    function y(t) {
      var n = e;
      return n == null || n.eventId !== t
        ? null
        : ((n.isLeaving = !0),
          $(
            t,
            o("WAWebWamEnumEventV2InviteeActionType")
              .EVENT_V2_INVITEE_ACTION_TYPE.LEAVE_TAPPED,
          ),
          n.id);
    }
    function C(e, t) {
      k(
        e,
        t,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .LEAVE_COMPLETED,
      );
    }
    function b(e, t, n) {
      k(
        e,
        n,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .LEAVE_FAILED,
        {
          errorType: o(
            "WAWebSharableEventWamErrorType",
          ).getSharableEventWamErrorType(t),
        },
      );
    }
    function v(t) {
      var n = e;
      return n == null || n.eventId !== t
        ? null
        : ((n.isLeaving = !0),
          $(
            t,
            o("WAWebWamEnumEventV2InviteeActionType")
              .EVENT_V2_INVITEE_ACTION_TYPE.LEAVE_AND_REPORT_TAPPED,
          ),
          n.id);
    }
    function S(e, t) {
      k(
        e,
        t,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .LEAVE_AND_REPORT_COMPLETED,
      );
    }
    function R(e) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .REPORT_TAPPED,
      );
    }
    function L(e) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .REPORT_COMPLETED,
      );
    }
    function E(e, t, n) {
      var r = {
        errorType: o(
          "WAWebSharableEventWamErrorType",
        ).getSharableEventWamErrorType(t),
      };
      if (n === void 0) {
        $(
          e,
          o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
            .REPORT_FAILED,
          r,
        );
        return;
      }
      k(
        e,
        n,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .REPORT_FAILED,
        r,
      );
    }
    function k(t, n, r, o) {
      if (n != null) {
        var a = s.get(n);
        if (a != null && a.eventId === t) {
          (s.delete(n), P(a, r, o), I(a));
          return;
        }
        var i = e;
        i == null ||
          i.id !== n ||
          i.eventId !== t ||
          (P(i, r, o), (i.isLeaving = !1));
      }
    }
    function I(e) {
      P(
        e,
        e.isPreview
          ? o("WAWebWamEnumEventV2InviteeActionType")
              .EVENT_V2_INVITEE_ACTION_TYPE.PREVIEW_PAGE_DISMISSED
          : o("WAWebWamEnumEventV2InviteeActionType")
              .EVENT_V2_INVITEE_ACTION_TYPE.DETAIL_PAGE_DISMISSED,
      );
    }
    function T(t) {
      var n;
      ((n = e) == null ? void 0 : n.isPreview) === !0 &&
        $(
          t,
          o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
            .INVITED_ROW_TAPPED,
        );
    }
    function D(e) {
      ($(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .NMORE_ROW_TAPPED,
      ),
        $(
          e,
          o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
            .UNKNOWN_GUEST_SHEET_SHOWN,
        ));
    }
    function x(e) {
      $(
        e,
        o("WAWebWamEnumEventV2InviteeActionType").EVENT_V2_INVITEE_ACTION_TYPE
          .UNKNOWN_GUEST_SHEET_DISMISSED,
      );
    }
    function $(t, n, r) {
      var o = e;
      o == null || o.eventId !== t || P(o, n, r);
    }
    function P(e, t, n) {
      var r = {
        actionTs: o(
          "WAWebSharableEventWamActionTs",
        ).getSharableEventWamActionTs(),
        appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
        eventV2InviteeActionType: t,
        userJourneyFunnelId: e.id,
        waEventId: e.eventId,
      };
      (e.entryPoint != null && (r.eventV2InviteeEntryPoint = e.entryPoint),
        (n == null ? void 0 : n.rsvpValue) != null &&
          (r.eventV2InviteeRsvpValue = n.rsvpValue),
        (n == null ? void 0 : n.errorType) != null &&
          (r.eventV2ErrorType = n.errorType),
        new (o(
          "WAWebEventV2DetailsInviteeUserJourneyWamEvent",
        ).EventV2DetailsInviteeUserJourneyWamEvent)(r).commit());
    }
    function N(e) {
      return e ===
        o("WAWebSharableEventPageSource").SharableEventPageSource.EventList
        ? o("WAWebWamEnumEventV2InviteeEntryPoint").EVENT_V2_INVITEE_ENTRY_POINT
            .EVENT_LIST
        : e ===
            o("WAWebSharableEventPageSource").SharableEventPageSource.EventLink
          ? o("WAWebWamEnumEventV2InviteeEntryPoint")
              .EVENT_V2_INVITEE_ENTRY_POINT.EVENT_LINK
          : e ===
              o("WAWebSharableEventPageSource").SharableEventPageSource
                .Notification
            ? o("WAWebWamEnumEventV2InviteeEntryPoint")
                .EVENT_V2_INVITEE_ENTRY_POINT.NOTIFICATION
            : e === u.EventMessage
              ? o("WAWebWamEnumEventV2InviteeEntryPoint")
                  .EVENT_V2_INVITEE_ENTRY_POINT.EVENT_MESSAGE
              : e ===
                    o("WAWebSharableEventPageSource").SharableEventPageSource
                      .EventCreation ||
                  e ===
                    o("WAWebSharableEventPageSource").SharableEventPageSource
                      .EventMessageEdit
                ? null
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    function M(e) {
      return e === "going"
        ? o("WAWebWamEnumEventV2InviteeRsvpValue").EVENT_V2_INVITEE_RSVP_VALUE
            .GOING
        : e === "going_with_guest"
          ? o("WAWebWamEnumEventV2InviteeRsvpValue").EVENT_V2_INVITEE_RSVP_VALUE
              .GOING_WITH_GUEST
          : e === "maybe"
            ? o("WAWebWamEnumEventV2InviteeRsvpValue")
                .EVENT_V2_INVITEE_RSVP_VALUE.MAYBE
            : e === "not_going"
              ? o("WAWebWamEnumEventV2InviteeRsvpValue")
                  .EVENT_V2_INVITEE_RSVP_VALUE.NOT_GOING
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    ((l.SharableEventInviteeSurface = u),
      (l.startSharableEventInviteeJourney = c),
      (l.endSharableEventInviteeJourney = d),
      (l.logSharableEventInviteeRsvpTapped = m),
      (l.logSharableEventInviteeRsvpMenuShown = p),
      (l.logSharableEventInviteeRsvpMenuDismissed = _),
      (l.logSharableEventInviteeRsvpOptionTapped = f),
      (l.logSharableEventInviteeRsvpCompleted = g),
      (l.logSharableEventInviteeRsvpFailed = h),
      (l.logSharableEventInviteeLeaveTapped = y),
      (l.logSharableEventInviteeLeaveCompleted = C),
      (l.logSharableEventInviteeLeaveFailed = b),
      (l.logSharableEventInviteeLeaveAndReportTapped = v),
      (l.logSharableEventInviteeLeaveAndReportCompleted = S),
      (l.logSharableEventInviteeReportTapped = R),
      (l.logSharableEventInviteeReportCompleted = L),
      (l.logSharableEventInviteeReportFailed = E),
      (l.logSharableEventInviteeInvitedRowTapped = T),
      (l.logSharableEventInviteeHiddenGuestsShown = D),
      (l.logSharableEventInviteeHiddenGuestsDismissed = x));
  },
  98,
);
