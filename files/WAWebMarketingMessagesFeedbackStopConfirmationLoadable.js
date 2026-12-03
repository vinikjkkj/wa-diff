__d(
  "WAWebMarketingMessagesFeedbackStopConfirmationLoadable",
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
          "WAWebMarketingMessagesFeedbackStopConfirmation.react",
        )
          .__setRef("WAWebMarketingMessagesFeedbackStopConfirmationLoadable")
          .load();
        return e;
      }, "WAWebMarketingMessagesFeedbackStopConfirmation"),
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
    ((l.WAWebMarketingMessagesFeedbackStopConfirmationLoadable = c),
      (l.openMarketingMessagesFeedbackStopConfirmation = d));
  },
  98,
);
