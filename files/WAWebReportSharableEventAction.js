__d(
  "WAWebReportSharableEventAction",
  [
    "fbt",
    "WAWebFaqUrl",
    "WAWebFbtCommon",
    "WAWebLeaveSharableEventAction",
    "WAWebSharableEventFailureLogger",
    "WAWebSharableEventInviteeUserJourneyLogger",
    "WAWebSharableEventReportJob",
    "WAWebToast.react",
    "WAWebToastManager",
    "WDSButtonGroup.react",
    "WDSDialog.react",
    "WDSDialogBridge",
    "WDSText.react",
    "WDSTextualLink.react",
    "WDSToastImperativeHost",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e, t, n) {
      var a = {
          label: s._(/*BTDS*/ ""),
          onPress: function () {
            (o("WDSDialogBridge").closeWDSDialog(), d(e));
          },
          testid: "sharable-event-report-dialog-report",
          type: "destructive",
          variant: "filled",
        },
        i = {
          label: r("WAWebFbtCommon")("Cancel"),
          onPress: o("WDSDialogBridge").closeWDSDialog,
          testid: "sharable-event-report-dialog-cancel",
          variant: "borderless",
        };
      o("WDSDialogBridge").openWDSDialog(
        u.jsx(r("WDSDialog.react"), {
          closeButton: !1,
          description: s._(/*BTDS*/ ""),
          footer: t
            ? u.jsx(r("WDSButtonGroup.react"), {
                orientation: "stacked",
                primaryButtonProps: a,
                secondaryButtonProps: {
                  label: s._(/*BTDS*/ ""),
                  onPress: function () {
                    (o("WDSDialogBridge").closeWDSDialog(), m(e, n));
                  },
                  testid: "sharable-event-report-dialog-report-and-leave",
                  type: "destructive",
                  variant: "outline",
                },
                tertiaryButtonProps: i,
                width: "fill",
              })
            : u.jsx(r("WDSButtonGroup.react"), {
                orientation: "stacked",
                primaryButtonProps: a,
                secondaryButtonProps: i,
                width: "fill",
              }),
          headerType: "expressive",
          layoutType: "expressive",
          onDismiss: o("WDSDialogBridge").closeWDSDialog,
          open: !0,
          size: "sm",
          testid: "sharable-event-report-dialog",
          title: r("WAWebFbtCommon")("Report to WhatsApp"),
          children: t
            ? u.jsx(r("WDSText.react"), {
                colorName: "contentDeemphasized",
                type: "Body2",
                children: s._(/*BTDS*/ "", [
                  s._implicitParam(
                    "=m2",
                    u.jsx(r("WDSTextualLink.react"), {
                      href: o("WAWebFaqUrl").getEventsHowToReportFaqUrl(),
                      testid: "sharable-event-report-dialog-learn-more",
                      textConfig: "Body2",
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ]),
              })
            : null,
        }),
      );
    }
    async function d(e) {
      (o(
        "WAWebSharableEventInviteeUserJourneyLogger",
      ).logSharableEventInviteeReportTapped(e),
        (await p(e)) &&
          (o(
            "WAWebSharableEventInviteeUserJourneyLogger",
          ).logSharableEventInviteeReportCompleted(e),
          o("WAWebToastManager").ToastManager.open(
            u.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          )));
    }
    async function m(e, t) {
      var n = o(
        "WAWebSharableEventInviteeUserJourneyLogger",
      ).logSharableEventInviteeLeaveAndReportTapped(e);
      (await p(e, n)) &&
        (await o("WAWebLeaveSharableEventAction").leaveSharableEventAfterReport(
          e,
          t,
          n,
        ));
    }
    async function p(e, t) {
      try {
        await o("WAWebSharableEventReportJob").reportSharableEvent(e);
      } catch (n) {
        return (
          o("WAWebSharableEventFailureLogger").logSharableEventFailure(
            "report",
            n,
          ),
          t === void 0
            ? o(
                "WAWebSharableEventInviteeUserJourneyLogger",
              ).logSharableEventInviteeReportFailed(e, n)
            : o(
                "WAWebSharableEventInviteeUserJourneyLogger",
              ).logSharableEventInviteeReportFailed(e, n, t),
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "error",
            message: s._(/*BTDS*/ ""),
          }),
          !1
        );
      }
      return !0;
    }
    l.confirmReportSharableEvent = c;
  },
  226,
);
