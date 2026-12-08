__d(
  "WAWebHatchOpenBrowserAction",
  [
    "WAWebChatCollection",
    "WAWebHatchBrowserTaskTaps",
    "WAWebHatchBrowserViewerOpener",
    "WAWebHatchCheckoutLogging",
    "WAWebHatchFrontendGating",
    "WAWebHatchLogging",
    "WAWebHatchOpenBrowserLabels",
    "WAWebWamEnumFeatureEntryPoint",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        r = e.browserTaskID,
        a =
          (n = o("WAWebChatCollection").ChatCollection.getActive()) == null
            ? void 0
            : n.id;
      if (
        r == null ||
        a == null ||
        !o("WAWebHatchFrontendGating").isHatchBrowserEnabled(a)
      )
        return null;
      var i = o("WAWebHatchOpenBrowserLabels").hatchOpenBrowserLabels(e);
      return {
        onOpen: function () {
          return t(function () {
            (o("WAWebHatchLogging").logHatchHitlCheckoutPreviewTap(s(e)),
              o("WAWebHatchBrowserTaskTaps").markHatchBrowserTaskTapped(r),
              o("WAWebHatchBrowserViewerOpener").openHatchBrowserViewer(
                r,
                a,
                new AbortController().signal,
              ));
          });
        },
        pillLabel: i.pill,
        plainLabel: i.plain,
      };
    }
    function s(e) {
      return o("WAWebHatchCheckoutLogging").isHatchCheckoutApproval(e)
        ? babelHelpers.extends(
            {},
            o("WAWebHatchCheckoutLogging").getCheckoutApprovalLoggingContext(e),
            { hitlIsMulti: !1 },
          )
        : {
            featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
              .FEATURE_ENTRY_POINT.CHAT,
            hatchUserJourneyMetadata: JSON.stringify({
              approval_id: e.approvalId,
            }),
            hitlIsMulti: !1,
            hitlTypes: e.rawPayloadType,
          };
    }
    l.hatchOpenBrowserAction = e;
  },
  98,
);
