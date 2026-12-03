__d(
  "WAWebFeedbackModalUtils",
  [
    "WALogger",
    "WAWebFeedbackIntroNuxModalLoadable",
    "WAWebModalManager",
    "WAWebNux",
    "WAWebNuxSync",
    "WAWebSendFeedbackModal.react",
    "WAWebUserPrefsNuxPreferences",
    "WDSDialogBridge",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react"));
    function c(t) {
      if (
        !o("WAWebUserPrefsNuxPreferences").shouldShowNUX(
          o("WAWebNux").NUX.FEEDBACK_INTRO,
        )
      ) {
        d(t);
        return;
      }
      var n = !1,
        a = !1,
        i = function () {
          s.close({ restoreFocus: !1 });
        },
        l = function () {
          (o("WAWebModalManager").ModalManager.off("open_modal", i),
            !(!n || a) &&
              ((a = !0),
              r("WAWebNuxSync")
                .acknowledgeNux(o("WAWebNux").NuxSyncKey.FEEDBACK_INTRO)
                .catch(function (t) {
                  o("WALogger")
                    .ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "Feedback intro acknowledgement failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(t))
                    .sendLogs("feedback-intro-acknowledgement-failed");
                })));
        };
      o("WAWebModalManager").ModalManager.close();
      var s = o("WDSDialogBridge").openWDSDialogWithLifetime(
        u.jsx(
          o("WAWebFeedbackIntroNuxModalLoadable").FeedbackIntroNuxModalLoadable,
          {
            isCurrent: function () {
              return s.isCurrent();
            },
            onClose: function (t) {
              return s.close(t);
            },
            onPresented: function () {
              s.isCurrent() && (n = !0);
            },
            onAcknowledge: function () {
              s.close({ restoreFocus: !1 }) && d(t);
            },
          },
        ),
        l,
      );
      o("WAWebModalManager").ModalManager.on("open_modal", i);
    }
    function d(e) {
      var t = !0,
        n = function () {
          ((t = !1),
            o("WAWebModalManager").ModalManager.off("open_modal", l),
            o("WAWebModalManager").ModalManager.off("close_modal", n));
        },
        a = function () {
          t && (n(), o("WAWebModalManager").ModalManager.close());
        },
        i = u.jsx(r("WAWebSendFeedbackModal.react"), {
          bugReportingEntryPoint: e,
          isCurrent: function () {
            return t;
          },
          onDismiss: a,
          onOwnerUnmount: n,
        }),
        l = function (t) {
          t !== i && n();
        };
      (o("WAWebModalManager").ModalManager.on("open_modal", l),
        o("WAWebModalManager").ModalManager.on("close_modal", n));
      try {
        o("WAWebModalManager").ModalManager.open(i);
      } catch (e) {
        throw (n(), e);
      }
    }
    l.openFeedbackModal = c;
  },
  98,
);
