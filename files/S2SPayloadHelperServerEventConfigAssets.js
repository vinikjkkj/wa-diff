__d(
  "S2SPayloadHelperServerEventConfigAssets",
  [
    "fbt",
    "AdsPixelDocsStrings",
    "DateConsts",
    "ServerTimeData",
    "URI",
    "XDeveloperDocumentationControllerRouteBuilder",
    "nullthrows",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f = _ || (_ = o("react")),
      g = Math.floor(
        r("ServerTimeData").serverTime / o("DateConsts").MS_PER_SEC,
      ).toString(),
      h = Object.freeze({
        APP_ATE_REFERENCE_EXAMPLE_LINK:
          "https://github.com/facebook/facebook-ios-sdk/blob/7fe08877ea773dc35a5e4d6d9d305fae57c513b6/src/Core/FBUtility.m?fbclid=IwAR2vpJ1JTf5Ka3mtOk3ON_3N0LuH_9pOlL7dkzVGtHfXCsBMD7tl-D47d-o#L334-L357",
        APP_ATE_REFERENCE_EXAMPLE_LINK_STRING: s._(/*BTDS*/ ""),
        APP_EVENTS_API_REFERENCE: r("nullthrows")(
          (e = r("XDeveloperDocumentationControllerRouteBuilder").buildUri({
            path1: "marketing-api",
            path2: "app-event-api",
          })) == null ||
            (e = e.getQualifiedUri()) == null ||
            (e = e.setDomain("www.facebook.com")) == null
            ? void 0
            : e.setSubDomain("developers"),
        ),
        APP_EVENTS_API_REFERENCE_STRING: s._(/*BTDS*/ ""),
        CONTENT_TYPE_PRODUCT: "product",
        CONTENT_TYPE_PRODUCT_GROUP: "product_group",
        CURRENT_TIME_STAMP: g,
        CUSTOM_EVENT_REFERENCE: r("nullthrows")(
          (u = r("XDeveloperDocumentationControllerRouteBuilder").buildUri({
            path1: r("AdsPixelDocsStrings").FACEBOOK_PIXEL_DEV_DOCS,
            path2: "implementation",
            path3: "conversion-tracking",
          })) == null ||
            (u = u.setFragment("custom-events")) == null ||
            (u = u.getQualifiedUri()) == null ||
            (u = u.setDomain("www.facebook.com")) == null
            ? void 0
            : u.setSubDomain("developers"),
        ),
        CUSTOM_EVENT_REFERENCE_STRING: s._(/*BTDS*/ ""),
        CUSTOM_PARAM_TITLE: "Custom Parameter",
        EVENT_SOURCE_CUSTOM_PARAM_TITLE: "Event source Custom Parameter",
        EXTERNAL_ID_REFERENCE: r("nullthrows")(
          (c = r("XDeveloperDocumentationControllerRouteBuilder").buildUri({
            path1: "marketing-api",
            path2: "offline-conversions",
          })) == null ||
            (c = c.setFragment("extern-id")) == null ||
            (c = c.getQualifiedUri()) == null ||
            (c = c.setDomain("www.facebook.com")) == null
            ? void 0
            : c.setSubDomain("developers"),
        ),
        EXTERNAL_ID_REFERENCE_STRING: s._(/*BTDS*/ ""),
        FBC_AND_FBP_REFERENCE: r("nullthrows")(
          (d = r("XDeveloperDocumentationControllerRouteBuilder").buildUri({
            path1: "marketing-api",
            path2: r("AdsPixelDocsStrings").FACEBOOK_PIXEL_DEV_DOCS,
            path3: r("AdsPixelDocsStrings").SERVER_API_DEV_DOCS,
            path4: "parameters",
          })) == null ||
            (d = d.setFragment("fbc")) == null ||
            (d = d.getQualifiedUri()) == null ||
            (d = d.setDomain("www.facebook.com")) == null
            ? void 0
            : d.setSubDomain("developers"),
        ),
        FBC_AND_FBP_REFERENCE_STRING: s._(/*BTDS*/ ""),
        GENDER_FEMALE: "f",
        GENDER_MALE: "m",
        ISO_4217_CURRENCY_CODES: new (p || (p = r("URI")))(
          "https://www.iso.org",
        ).setPath("/iso-4217-currency-codes.html"),
        ISO_4217_CURRENCY_CODES_STRING: "ISO 4217",
        LEAD_EVENT_SOURCE_CUSTOM_PARAM_TITLE:
          "Lead event source Custom Parameter",
        REQUIRED_FOR_APP_EVENTS: s._(/*BTDS*/ ""),
        SELECTOR_LABEL_FALSE: s._(/*BTDS*/ ""),
        SELECTOR_LABEL_TRUE: s._(/*BTDS*/ ""),
        STANDARD_EVENT_REFERENCE: r("nullthrows")(
          (m = r("XDeveloperDocumentationControllerRouteBuilder").buildUri({
            path1: r("AdsPixelDocsStrings").FACEBOOK_PIXEL_DEV_DOCS,
            path2: "implementation",
            path3: "conversion-tracking",
          })) == null ||
            (m = m.setFragment("standard-events")) == null ||
            (m = m.getQualifiedUri()) == null ||
            (m = m.setDomain("www.facebook.com")) == null
            ? void 0
            : m.setSubDomain("developers"),
        ),
        STANDARD_EVENT_REFERENCE_STRING: s._(/*BTDS*/ ""),
        TYPE_ARRAY_OF_OBJECT: s._(/*BTDS*/ ""),
        TYPE_ARRAY_OF_STRING: s._(/*BTDS*/ ""),
        TYPE_BOOLEAN: s._(/*BTDS*/ ""),
        TYPE_FLOAT: s._(/*BTDS*/ ""),
        TYPE_INT: s._(/*BTDS*/ ""),
        TYPE_OBJECT: s._(/*BTDS*/ ""),
        TYPE_STRING: s._(/*BTDS*/ ""),
        TYPE_STRING_AND_DO_NOT_HASH: s._(/*BTDS*/ ""),
        TYPE_STRING_AND_MUST_BE_HASHED: s._(/*BTDS*/ ""),
        getAppEventsReference: function (t) {
          return s._(/*BTDS*/ "", [s._param("app events API reference", t)]);
        },
        getATEReference: function (t) {
          return s._(/*BTDS*/ "", [s._param("app events API reference", t)]);
        },
        getCurrencyCodeReference: function (t) {
          return s._(/*BTDS*/ "", [s._param("iso4217", t)]);
        },
        getEventNameReference: function (t, n) {
          return s._(/*BTDS*/ "", [
            s._param("standard_event_reference_link", t),
            s._param("custom_event_reference_link", n),
          ]);
        },
        getExternalIDReference: function (t) {
          return s._(/*BTDS*/ "", [s._param("external_id_reference_link", t)]);
        },
        getFbcReference: function (t) {
          return s._(/*BTDS*/ "", [s._param("fbt reference", t)]);
        },
        getFbpReference: function (t) {
          return s._(/*BTDS*/ "", [s._param("fbt reference", t)]);
        },
      });
    l.default = h;
  },
  226,
);
