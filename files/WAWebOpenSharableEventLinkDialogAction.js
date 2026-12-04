__d(
  "WAWebOpenSharableEventLinkDialogAction",
  [
    "fbt",
    "WAWebSharableEventInviteLinkAction",
    "WAWebSharableEventLinkDialog.react",
    "WAWebSharableEventLinkSharingUserJourneyLogger",
    "WAWebSharableEventQRCodeDialog.react",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebWamEnumEventV2LinkSharingEntryPoint",
    "WDSConfirmDialog.react",
    "WDSDialogBridge",
    "WDSDialogDismissRegistry",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = e.useEffect;
    function d(e, t) {
      t === void 0 &&
        (t = o("WAWebWamEnumEventV2LinkSharingEntryPoint")
          .EVENT_V2_LINK_SHARING_ENTRY_POINT.EVENT_DETAIL);
      var n = new (o(
        "WAWebSharableEventLinkSharingUserJourneyLogger",
      ).SharableEventLinkSharingUserJourney)(e, t);
      (n.start(), m(e, n));
    }
    function m(e, t) {
      o("WDSDialogBridge").openWDSDialog(
        u.jsx(r("WAWebSharableEventLinkDialog.react"), {
          eventId: e,
          journey: t,
          onDismiss: function () {
            (t.dismissed(), o("WDSDialogBridge").closeWDSDialog());
          },
          onReset: function () {
            return p(
              e,
              function () {
                return m(e, t);
              },
              t,
            );
          },
          onSendLink: o("WDSDialogBridge").closeWDSDialog,
          onSendLinkFinished: function () {
            return t.dismissed();
          },
          onShowQRCode: function (r) {
            return f(e, r, t);
          },
        }),
      );
    }
    function p(e, t, n) {
      g(e, "link", !1, t, n);
    }
    function _(e, t, n) {
      g(e, "qrCode", !1, t, n);
    }
    function f(e, t, n) {
      o("WDSDialogBridge").openWDSDialog(
        u.jsx(r("WAWebSharableEventQRCodeDialog.react"), {
          eventId: e,
          journey: n,
          link: t,
          onBack: function () {
            return m(e, n);
          },
          onDismiss: function () {
            (n.dismissed(), o("WDSDialogBridge").closeWDSDialog());
          },
          onReset: function () {
            return _(
              e,
              function (r) {
                return f(e, r != null ? r : t, n);
              },
              n,
            );
          },
          onShare: o("WDSDialogBridge").closeWDSDialog,
          onShareFinished: function () {
            return n.dismissed();
          },
        }),
      );
    }
    function g(e, t, n, r, a) {
      o("WDSDialogBridge").openWDSDialog(
        u.jsx(h, {
          eventId: e,
          isResetting: n,
          journey: a,
          onDone: r,
          target: t,
        }),
      );
    }
    function h(e) {
      var t = e.eventId,
        n = e.isResetting,
        a = e.journey,
        i = e.onDone,
        l = e.target;
      c(
        function () {
          return o("WDSDialogDismissRegistry").registerDialogDismissBlocker(
            function () {
              return n;
            },
          );
        },
        void 0,
      );
      var s = C(l);
      return u.jsx(r("WDSConfirmDialog.react"), {
        confirmLabel: n ? s.resettingLabel : s.confirmLabel,
        confirmLoading: n,
        description: s.description,
        destructive: !0,
        onConfirm: function () {
          n || y(t, l, i, a);
        },
        onDismiss: function () {
          n || i(null);
        },
        open: !0,
        testid: s.testid,
        title: s.title,
      });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    async function y(e, t, n, r) {
      (r == null || r.resetTapped(), g(e, t, !0, n, r));
      var a = C(t),
        i = null;
      try {
        ((i = await o(
          "WAWebSharableEventInviteLinkAction",
        ).resetSharableEventInviteLink(e)),
          r == null || r.resetCompleted());
      } catch (e) {
        (r == null || r.resetFailed(e),
          o("WAWebToastManager").ToastManager.open(
            u.jsx(o("WAWebToast.react").Toast, { msg: a.failureToast }),
          ));
      }
      (i != null &&
        a.successToast != null &&
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, { msg: a.successToast }),
        ),
        n(i));
    }
    function C(e) {
      return e === "link"
        ? {
            confirmLabel: s._(/*BTDS*/ ""),
            description: s._(/*BTDS*/ ""),
            failureToast: s._(/*BTDS*/ ""),
            resettingLabel: s._(/*BTDS*/ ""),
            successToast: null,
            testid: "sharable-event-link-reset-dialog",
            title: s._(/*BTDS*/ ""),
          }
        : e === "qrCode"
          ? {
              confirmLabel: s._(/*BTDS*/ ""),
              description: s._(/*BTDS*/ ""),
              failureToast: s._(/*BTDS*/ ""),
              resettingLabel: s._(/*BTDS*/ ""),
              successToast: s._(/*BTDS*/ ""),
              testid: "sharable-event-qr-code-reset-dialog",
              title: s._(/*BTDS*/ ""),
            }
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    ((l.openSharableEventLinkDialog = d),
      (l.confirmResetSharableEventLink = p),
      (l.confirmResetSharableEventQRCode = _));
  },
  226,
);
