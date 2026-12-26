__d(
  "adsDraftCreateToastCardForPublishEnd",
  [
    "AdsAddToastCardAction",
    "AdsCVCOPublishRecovery",
    "AdsDismissToastCardAction",
    "AdsDraftConstants",
    "AdsDraftDraftShowPublishDetailsDataAction",
    "AdsErrorsCTAStrings",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, l, s) {
      var u = babelHelpers.extends(
        {
          canDismiss: !0,
          "data-testid": "publish-toast",
          dismissButtonTestID: "publish-toast-dismiss-button",
          useCase: o("AdsDraftConstants").BACKGROUND_PUBLISH_USE_CASE,
        },
        e,
      );
      if (
        (l === !0 && (u = babelHelpers.extends({}, u, { dismissTimer: null })),
        l === !0 && t != null)
      )
        u = babelHelpers.extends({}, u, {
          callsToAction: [
            {
              label: r("AdsErrorsCTAStrings").VERIFY_PAYMENT_METHOD_CTA,
              use: "default",
              onClick: function () {
                r("AdsCVCOPublishRecovery")(t, function () {
                  r("AdsDismissToastCardAction").dispatch(
                    { id: e.id },
                    {
                      line: "57",
                      module: "adsDraftCreateToastCardForPublishEnd.js",
                      moduleID: i.id,
                    },
                  );
                });
              },
              testID: "verify_payment_method",
            },
          ],
        });
      else if (
        !(r("isTruthy")(n) && r("isTruthy")(t) && e.cardType === "success")
      ) {
        var c = {
          label: o("AdsDraftConstants").VIEW_DETAILS_CALL_TO_ACTION,
          use: "default",
          onClick: function () {
            (r("AdsDismissToastCardAction").dispatch(
              { id: e.id },
              {
                line: "73",
                module: "adsDraftCreateToastCardForPublishEnd.js",
                moduleID: i.id,
              },
            ),
              r("AdsDraftDraftShowPublishDetailsDataAction").dispatch(
                { areAllDeleting: a },
                {
                  line: "75",
                  module: "adsDraftCreateToastCardForPublishEnd.js",
                  moduleID: i.id,
                },
              ));
          },
          testID: "view_publish",
        };
        u = babelHelpers.extends(
          { callsToAction: s != null ? [s, c] : [c] },
          u,
        );
      }
      return (
        r("AdsAddToastCardAction").dispatch(
          {
            dismissUseCase: o("AdsDraftConstants").BACKGROUND_PUBLISH_USE_CASE,
            toastCard: u,
          },
          {
            line: "94",
            module: "adsDraftCreateToastCardForPublishEnd.js",
            moduleID: i.id,
          },
        ),
        u
      );
    }
    l.default = e;
  },
  98,
);
