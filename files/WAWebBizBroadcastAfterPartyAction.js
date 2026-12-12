__d(
  "WAWebBizBroadcastAfterPartyAction",
  [
    "WALogger",
    "WAWebBizBroadcastAfterPartyCooldown",
    "WAWebBizBroadcastAfterPartyEligibility",
    "WAWebBizBroadcastAfterPartyModalLoadable",
    "WAWebBizBroadcastHomeSuggestionStrings",
    "WAWebBizBroadcastsCreationStrings",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebToast.react",
    "WAWebToastManager",
    "WDSDialogBridge",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = u || (u = o("react"));
    function d(t, n, a) {
      if (a.aborted) return { showsOwnConfirmation: !1 };
      try {
        return m(t, n, a);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Business broadcast After Party dialog could not open",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("biz-broadcasts-after-party-open-failed"),
          { showsOwnConfirmation: !1 }
        );
      }
    }
    function m(e, t, n) {
      if (
        e == null ||
        !o(
          "WAWebBizBroadcastAfterPartyEligibility",
        ).isBizBroadcastAfterPartyEligible(e)
      )
        return { showsOwnConfirmation: !1 };
      var a = e.createdCampaignIds;
      if (a.length === 0) return { showsOwnConfirmation: !1 };
      var i = !0,
        l = !1,
        u = function () {
          ((i = !1), d.close());
        },
        d = o("WDSDialogBridge").openWDSDialogWithLifetime(
          c.jsx(
            o("WAWebBizBroadcastAfterPartyModalLoadable")
              .WAWebBizBroadcastAfterPartyModalLoadable,
            {
              onDismiss: function () {
                d.close();
              },
              onLoadFailure: function () {
                ((i = !1),
                  d.close() &&
                    o("WAWebToastManager").ToastManager.open(
                      c.jsx(o("WAWebToast.react").Toast, {
                        msg: o(
                          "WAWebBizBroadcastsCreationStrings",
                        ).getBroadcastInReviewToastMessage(),
                      }),
                    ));
              },
              onSendToMore: function () {
                (o(
                  "WAWebBusinessBroadcastUserJourneyLogger",
                ).BusinessBroadcastUserJourneyLogger.afterPartySendToMoreClicked(),
                  (i = !1),
                  d.close(),
                  t(a, n).then(
                    function (e) {
                      e === !1 && p();
                    },
                    function (e) {
                      (o("WALogger")
                        .ERROR(
                          s ||
                            (s = babelHelpers.taggedTemplateLiteralLoose([
                              "Business broadcast After Party could not open the composer",
                            ])),
                        )
                        .catching(r("getErrorSafe")(e))
                        .sendLogs(
                          "biz-broadcasts-after-party-send-to-more-failed",
                        ),
                        p());
                    },
                  ));
              },
              onShow: function () {
                ((l = !0),
                  o(
                    "WAWebBusinessBroadcastUserJourneyLogger",
                  ).BusinessBroadcastUserJourneyLogger.afterPartyViewed(
                    a.length,
                  ));
              },
            },
          ),
          function () {
            (n.removeEventListener("abort", u),
              i &&
                (o(
                  "WAWebBizBroadcastAfterPartyCooldown",
                ).recordBizBroadcastAfterPartyDismiss(),
                l &&
                  o(
                    "WAWebBusinessBroadcastUserJourneyLogger",
                  ).BusinessBroadcastUserJourneyLogger.afterPartyDismissed()));
          },
          null,
          { dismissOnWindowResize: !1 },
        );
      return (
        n.addEventListener("abort", u, { once: !0 }),
        { showsOwnConfirmation: !0 }
      );
    }
    function p() {
      o("WAWebToastManager").ToastManager.open(
        c.jsx(o("WAWebToast.react").Toast, {
          msg: o(
            "WAWebBizBroadcastHomeSuggestionStrings",
          ).getReuseBroadcastError(),
        }),
      );
    }
    l.showBizBroadcastAfterParty = d;
  },
  98,
);
