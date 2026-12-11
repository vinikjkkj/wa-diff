__d(
  "WAWebBizBroadcastAfterPartyAction",
  [
    "WALogger",
    "WAWebBizBroadcastAfterPartyCooldown",
    "WAWebBizBroadcastAfterPartyEligibility",
    "WAWebBizBroadcastAfterPartyModalLoadable",
    "WAWebBizBroadcastHomeSuggestionStrings",
    "WAWebBizBroadcastsCreationStrings",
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
      var a = e == null ? void 0 : e.createdCampaignIds[0];
      if (
        a == null ||
        !o(
          "WAWebBizBroadcastAfterPartyEligibility",
        ).isBizBroadcastAfterPartyEligible(e)
      )
        return { showsOwnConfirmation: !1 };
      var i = !0,
        l = function () {
          ((i = !1), u.close());
        },
        u = o("WDSDialogBridge").openWDSDialogWithLifetime(
          c.jsx(
            o("WAWebBizBroadcastAfterPartyModalLoadable")
              .WAWebBizBroadcastAfterPartyModalLoadable,
            {
              onDismiss: function () {
                u.close();
              },
              onLoadFailure: function () {
                ((i = !1),
                  u.close() &&
                    o("WAWebToastManager").ToastManager.open(
                      c.jsx(o("WAWebToast.react").Toast, {
                        msg: o(
                          "WAWebBizBroadcastsCreationStrings",
                        ).getBroadcastInReviewToastMessage(),
                      }),
                    ));
              },
              onSendToMore: function () {
                ((i = !1),
                  u.close(),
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
            },
          ),
          function () {
            (n.removeEventListener("abort", l),
              i &&
                o(
                  "WAWebBizBroadcastAfterPartyCooldown",
                ).recordBizBroadcastAfterPartyDismiss());
          },
          null,
          { dismissOnWindowResize: !1 },
        );
      return (
        n.addEventListener("abort", l, { once: !0 }),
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
