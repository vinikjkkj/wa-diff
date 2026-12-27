__d(
  "CASDBizLinkingDisclosureEventLoggingUtils",
  ["BizlinkingDisclosureEventsFalcoEvent"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      r("BizlinkingDisclosureEventsFalcoEvent").log(function () {
        return babelHelpers.extends(
          {
            event_data: {
              event_location: e,
              event_name: "screen_impression_logging",
              event_type: "ui",
            },
            product_type: t,
          },
          n,
        );
      });
    }
    function s(e, t, n, o) {
      r("BizlinkingDisclosureEventsFalcoEvent").log(function () {
        return babelHelpers.extends(
          {
            event_data: {
              event_location: e,
              event_name: "click_flow",
              event_type: "ui",
              flow_type: t,
            },
            product_type: n,
          },
          o,
        );
      });
    }
    function u(e, t, n, o) {
      r("BizlinkingDisclosureEventsFalcoEvent").log(function () {
        return babelHelpers.extends(
          {
            event_data: {
              event_location: e,
              event_name: "flow_success",
              event_type: "ui",
              flow_type: t,
            },
            product_type: n,
          },
          o,
        );
      });
    }
    function c(e, t, n, o) {
      r("BizlinkingDisclosureEventsFalcoEvent").log(function () {
        return babelHelpers.extends(
          {
            event_data: {
              event_location: e,
              event_name: "flow_failure",
              event_type: "ui",
              flow_type: t,
            },
            product_type: n,
          },
          o,
        );
      });
    }
    ((l.logImpressionEvent = e),
      (l.logClickEvent = s),
      (l.logFlowSuccessEvent = u),
      (l.logFlowFailureEvent = c));
  },
  98,
);
