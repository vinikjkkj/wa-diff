__d(
  "AdsEventsManagerPixelAssets",
  ["fbt", "intlSummarizeNumber"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = 2;
    function _(e, t) {
      return t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "", [s._param("number", e)]);
    }
    function f(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function g(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "number of integrations in progress",
          r("intlSummarizeNumber")(e),
        ),
      ]);
    }
    function h(e) {
      return e === 0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function y(e) {
      var t = e.length;
      if (t === 0) return null;
      if (t <= p)
        return e
          .map(function (e, t) {
            return t === 0 ? "" + e : "\u2022 " + e;
          })
          .join(" ");
      var n = e
        .slice(0, p)
        .map(function (e, t) {
          return t === 0 ? "" + e : "\u2022 " + e;
        })
        .join(" ");
      return n + (" +" + (t - p) + " more");
    }
    function C(e) {
      return e === 0
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    var b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ ""),
      z = s._(/*BTDS*/ ""),
      j = s._(/*BTDS*/ ""),
      K = s._(/*BTDS*/ ""),
      Q =
        ((e = {}),
        (e.event_id = s._(/*BTDS*/ "")),
        (e.external_id = s._(/*BTDS*/ "")),
        (e.fbp = s._(/*BTDS*/ "")),
        (e.order_id = s._(/*BTDS*/ "")),
        e);
    ((l.WEBSITES_TITLE = u),
      (l.CRM_TITLE = c),
      (l.MANAGE_INTEGRATIONS = d),
      (l.MANAGE_STATUS = m),
      (l.MAX_NUMBER_OF_INTEGRATIONS_SHOWN = p),
      (l.getSeeMoreButtonLabelWithNumber = _),
      (l.getNumberedWebsites = f),
      (l.getNumberedInProgress = g),
      (l.getNumberedActiveIntegrations = h),
      (l.getActiveIntegrationString = y),
      (l.getNumberedConnectedCatalogs = C),
      (l.CATALOGS_TITLE = b),
      (l.LABEL_BROWSER = v),
      (l.LABEL_SERVER = S),
      (l.EVENT_RECEIVED_FROM_STRING = R),
      (l.BROWSER_EVENT_RECEIVED_NEW = L),
      (l.UPLOADER_EVENT_RECEIVED_NEW = E),
      (l.SERVER_EVENT_RECEIVED_NEW = k),
      (l.SDK_EVENT_RECEIVED_NEW = I),
      (l.ADS_SDK_EVENT_RECEIVED_NEW = T),
      (l.MMP_EVENT_RECEIVED_NEW = D),
      (l.AE_API_EVENT_RECEIVED = x),
      (l.APP_EVENT_RECEIVED = $),
      (l.WEBSITE_EVENT_RECEIVED = P),
      (l.TOTAL_EVENT_RECEIVED_NEW = N),
      (l.TOTAL_CUSTOM_CONVERSIONS = M),
      (l.TOTAL_APP_EVENTS_RECEIVED = w),
      (l.TOTAL_BROWSER_EVENTS_RECEIVED = A),
      (l.TOTAL_SERVER_EVENTS_RECEIVED = F),
      (l.TOTAL_ADVERTISER_CAPI_EVENTS_RECEIVED = O),
      (l.ADVERTISER_CAPI_EVENTS_RECEIVED = B),
      (l.META_HOSTED_CAPI_EVENTS_RECEIVED = W),
      (l.IOS_EVENT_RECEIVED = q),
      (l.ANDROID_EVENT_RECEIVED = U),
      (l.OTHER_EVENT_RECEIVED = V),
      (l.TOTAL_OS_EVENTS_RECEIVED = H),
      (l.MOBILE_OS_BREAKDOWN = G),
      (l.MOBILE_OS_BREAKDOWN_DESCRIPTION = z),
      (l.EVENT_HOVER_CARD_HEADER_DATA_SOURCE_EVENT_COUNT = j),
      (l.EVENT_HOVER_CARD_HEADER_CUSTOM_CONVERSION_EVENT_COUNT = K),
      (l.SSAPIDedupeKeyFbtMap = Q));
  },
  226,
);
