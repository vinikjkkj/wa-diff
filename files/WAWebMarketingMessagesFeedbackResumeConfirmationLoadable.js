__d(
  "WAWebMarketingMessagesFeedbackResumeConfirmationLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadableWDSDialog.react",
    "WAWebMarketingMessagesUserFeedbackGatingUtils",
    "react",
    "react-loadable",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebMarketingMessagesFeedbackResumeConfirmation.react",
        )
          .__setRef("WAWebMarketingMessagesFeedbackResumeConfirmationLoadable")
          .load();
        return e;
      }, "WAWebMarketingMessagesFeedbackResumeConfirmation"),
      c = r("react-loadable")({
        loader: u,
        loading: function (t) {
          var e = t.error;
          return s.jsx(
            o("WAWebLoadableWDSDialog.react").WAWebLoadableWDSDialogLoading,
            { error: e != null },
          );
        },
      });
    function d(e) {
      o("WAWebMarketingMessagesUserFeedbackGatingUtils").isMMOptOutEnabled() &&
        o("WAWebLoadableWDSDialog.react").openWAWebLoadableWDSDialog(
          s.jsx(c, babelHelpers.extends({}, e)),
        );
    }
    ((l.WAWebMarketingMessagesFeedbackResumeConfirmationLoadable = c),
      (l.openMarketingMessagesFeedbackResumeConfirmation = d));
  },
  98,
);
