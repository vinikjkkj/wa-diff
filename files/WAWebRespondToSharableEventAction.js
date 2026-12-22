__d(
  "WAWebRespondToSharableEventAction",
  [
    "fbt",
    "WAWebGuestEventsStrings.react",
    "WAWebSharableEventCollection",
    "WAWebSharableEventFailureLogger",
    "WAWebSharableEventInviteeUserJourneyLogger",
    "WAWebSharableEventJoinViaLinkJob",
    "WAWebSharableEventLinkPreview",
    "WAWebSharableEventLinkPreviewJob",
    "WAWebSharableEventPageLoadAction",
    "WAWebSharableEventServerError",
    "WAWebSharableEventUpdateRsvpJob",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    async function c(e, t, n) {
      try {
        (await m(e, t, n),
          o(
            "WAWebSharableEventInviteeUserJourneyLogger",
          ).logSharableEventInviteeRsvpCompleted(e, t));
      } catch (t) {
        var r = o("WAWebSharableEventFailureLogger").logSharableEventFailure(
            "respond",
            t,
          ),
          a = r.code,
          i = r.kind;
        if (
          (o(
            "WAWebSharableEventInviteeUserJourneyLogger",
          ).logSharableEventInviteeRsvpFailed(e, t),
          o("WAWebSharableEventServerError").SharableEventServerCode.cast(a) ===
            o("WAWebSharableEventServerError").SharableEventServerCode
              .InvalidExtraGuestCount)
        ) {
          (o("WAWebToastManager").ToastManager.open(
            u.jsx(o("WAWebToast.react").Toast, {
              msg: o(
                "WAWebGuestEventsStrings.react",
              ).getExtraGuestLimitErrorMessage(),
            }),
          ),
            await d(e));
          return;
        }
        (o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, { msg: p(i) }),
        ),
          i ===
            o("WAWebSharableEventServerError").SharableEventErrorKind
              .Unavailable &&
            (o("WAWebSharableEventLinkPreview").dropSharableEventLinkPreview(e),
            o("WAWebSharableEventPageLoadAction").loadSharableEventPage(e)));
      }
    }
    async function d(e) {
      var t = o("WAWebSharableEventLinkPreview").getSharableEventLinkToken(e);
      if (t == null)
        return o("WAWebSharableEventPageLoadAction").loadSharableEventPage(e);
      try {
        var n = await o(
          "WAWebSharableEventLinkPreviewJob",
        ).fetchSharableEventLinkPreview(t);
        o("WAWebSharableEventLinkPreview").getSharableEventLinkToken(e) === t &&
          o("WAWebSharableEventLinkPreview").showSharableEventLinkPreview(n, t);
      } catch (n) {
        var r,
          a = o("WAWebSharableEventFailureLogger").logSharableEventFailure(
            "open-link",
            n,
          ),
          i = a.kind;
        if (
          o("WAWebSharableEventLinkPreview").getSharableEventLinkToken(e) !== t
        )
          return;
        if (
          i ===
          o("WAWebSharableEventServerError").SharableEventErrorKind.Unavailable
        )
          return (
            o("WAWebSharableEventLinkPreview").dropSharableEventLinkPreview(e),
            o("WAWebSharableEventPageLoadAction").loadSharableEventPage(e)
          );
        (r = o("WAWebSharableEventCollection").SharableEventCollection.get(
          e,
        )) == null || r.set({ maxAdditionalGuests: 0 });
      }
    }
    async function m(e, t, n) {
      var r = o("WAWebSharableEventLinkPreview").getSharableEventLinkToken(e);
      if (r == null) {
        await o("WAWebSharableEventUpdateRsvpJob").updateSharableEventRsvp(
          e,
          t,
          n,
        );
        return;
      }
      (await o("WAWebSharableEventJoinViaLinkJob").joinSharableEventViaLink(
        r,
        t,
        n,
      ),
        o("WAWebSharableEventLinkPreview").endSharableEventLinkPreview(e));
    }
    function p(e) {
      return e ===
        o("WAWebSharableEventServerError").SharableEventErrorKind.Transport
        ? s._(/*BTDS*/ "")
        : e ===
            o("WAWebSharableEventServerError").SharableEventErrorKind
              .Unavailable
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    l.respondToSharableEvent = c;
  },
  226,
);
