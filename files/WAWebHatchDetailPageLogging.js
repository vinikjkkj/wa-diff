__d(
  "WAWebHatchDetailPageLogging",
  [
    "WAWebHatchApprovalLoggingCard",
    "WAWebHatchCheckoutLogging",
    "WAWebHatchLogging",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        r = o("WAWebHatchCheckoutLogging").getHatchApprovalLoggingContext(e),
        a = babelHelpers.extends(
          {},
          JSON.parse((n = r.hatchUserJourneyMetadata) != null ? n : "{}"),
          { detail_page: t },
        );
      o("WAWebHatchLogging").logHatchHitlDetailImpression(
        babelHelpers.extends({}, r, {
          hatchUserJourneyMetadata: o(
            "WAWebHatchApprovalLoggingCard",
          ).stringifyHatchHitlMetadata(a),
        }),
      );
    }
    function s(e, t) {
      o("WAWebHatchLogging").logHatchHitlLegalLinkTap(
        t,
        babelHelpers.extends(
          {},
          o("WAWebHatchCheckoutLogging").getHatchApprovalLoggingContext(e),
        ),
      );
    }
    ((l.logHatchHitlDetailPage = e), (l.logHatchHitlApprovalLegalLink = s));
  },
  98,
);
