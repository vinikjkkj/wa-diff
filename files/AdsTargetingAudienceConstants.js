__d(
  "AdsTargetingAudienceConstants",
  [
    "fbt",
    "$InternalEnum",
    "AdsHelpTrayUIActions",
    "AdsUniqueMetricsID",
    "GeoLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "__invalid_custom_audience",
      d = "regulated_categories_audience",
      m = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            onClick: function () {
              return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
                o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
              );
            },
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      p = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            onClick: function () {
              return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
                o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
              );
            },
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      _ = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            onClick: function () {
              return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
                o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
              );
            },
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      f = s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GeoLink.react"), {
            onClick: function () {
              return o("AdsHelpTrayUIActions").pushCMSIDToHistory(
                o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
              );
            },
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]),
      g = n("$InternalEnum")({
        GEOGRAPHICAL: "geographical",
        STORE_SET: "store_set",
      }),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = function (t) {
        return s._(/*BTDS*/ "", [s._param("objective", t)]);
      },
      L = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("objective", t),
          s._param("count", n),
        ]);
      },
      E = function (t) {
        return s._(/*BTDS*/ "", [s._param("customAudienceName", t)]);
      },
      k = s._(/*BTDS*/ "");
    ((l.INVALID_AUDIENCE_DATA_SOURCE_KEY = c),
      (l.REGULATED_CATEGORIES_AUDIENCE = d),
      (l.PAGE_MESSAGING_PURCHASE_HEADER = m),
      (l.PAGE_MESSAGING_PURCHASE_BODY = p),
      (l.PAGE_WHATSAPP_DFO_HEADER = _),
      (l.PAGE_WHATSAPP_DFO_BODY = f),
      (l.LocationTargetingValues = g),
      (l.GEPGRAPHICAL_TARGETING_RADIO_ITEM_LABEL = h),
      (l.GEPGRAPHICAL_TARGETING_RADIO_ITEM_DESCRIPTION = y),
      (l.STORE_TARGETING_SET_RADIO_ITEM_LABEL = C),
      (l.STORE_SET_TARGETING_RADIO_ITEM_DESCRIPTION = b),
      (l.SELECTED_POPULATING_AUDIENCE_NOTICE_NEW = v),
      (l.POPULATING_AUDIENCE_NOTICE_TARGET_FREQUENCY_FRICTION_MEDIUM_ROCK = S),
      (l.CA_DEFAULTED_FROM_EXTERNAL_SOURCE_TOAST_HEADER = R),
      (l.MULTIPLE_CA_DEFAULTED_FROM_EXTERNAL_SOURCE_TOAST_HEADER = L),
      (l.CA_DEFAULTED_FROM_EXTERNAL_SOURCE_TOAST_BODY = E),
      (l.MULTIPLE_CA_DEFAULTED_FROM_EXTERNAL_SOURCE_TOAST_BODY = k));
  },
  226,
);
