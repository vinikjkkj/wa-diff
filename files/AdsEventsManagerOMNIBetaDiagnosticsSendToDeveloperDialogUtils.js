__d(
  "AdsEventsManagerOMNIBetaDiagnosticsSendToDeveloperDialogUtils",
  [
    "fbt",
    "AdsEventsManagerAssets",
    "AdsEventsManagerOMNIBetaGuidancesStrings",
    "GeoBaseText.react",
    "GeoFlexbox.react",
    "GeoHeading.react",
    "GeoLink.react",
    "GeoText.react",
    "geoMargin",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "https://www.facebook.com/business/help/644889989181423";
    function d(e) {
      var t = e.issueType;
      if (t === null)
        return o("AdsEventsManagerOMNIBetaGuidancesStrings")
          .FBT_WE_DISPLAY_FOR_INVALID_USECASES;
      var n = o(
          "AdsEventsManagerOMNIBetaGuidancesStrings",
        ).FBT_WE_DISPLAY_FOR_INVALID_USECASES,
        a = o(
          "AdsEventsManagerOMNIBetaGuidancesStrings",
        ).FBT_WE_DISPLAY_FOR_INVALID_USECASES;
      switch (t) {
        case "offline_omni_beta_inactive_data_upload_recommendation":
          ((n = o(
            "AdsEventsManagerOMNIBetaGuidancesStrings",
          ).SEND_TO_DEVELOPER_INACTIVE_DATA_UPLOAD_INFO_TITLE),
            (a = o(
              "AdsEventsManagerOMNIBetaGuidancesStrings",
            ).SEND_TO_DEVELOPER_INACTIVE_DATA_UPLOAD_INFO_DESCRIPTION));
          break;
        case "offline_omni_beta_no_purchase_3days_data_upload_recommendation":
          ((n = o(
            "AdsEventsManagerOMNIBetaGuidancesStrings",
          ).SEND_TO_DEVELOPER_INACTIVE_DATA_UPLOAD_INFO_TITLE),
            (a = o(
              "AdsEventsManagerOMNIBetaGuidancesStrings",
            ).SEND_TO_DEVELOPER_INACTIVE_DATA_UPLOAD_INFO_DESCRIPTION));
          break;
        case "offline_omni_beta_zero_purchase_value_recommendation":
          ((n = o(
            "AdsEventsManagerOMNIBetaGuidancesStrings",
          ).SEND_TO_DEVELOPER_ZERO_PURCHASE_VALUE_INFO_TITLE),
            (a = o(
              "AdsEventsManagerOMNIBetaGuidancesStrings",
            ).SEND_TO_DEVELOPER_ZERO_PURCHASE_VALUE_INFO_DESCRIPTION));
          break;
        case "offline_omni_beta_zero_purchase_value_event_coverage":
          ((n = o(
            "AdsEventsManagerOMNIBetaGuidancesStrings",
          ).SEND_TO_DEVELOPER_ZERO_PURCHASE_VALUE_INFO_TITLE),
            (a = o(
              "AdsEventsManagerOMNIBetaGuidancesStrings",
            ).SEND_TO_DEVELOPER_ZERO_PURCHASE_VALUE_INFO_DESCRIPTION));
          break;
        default:
          break;
      }
      return u.jsx(r("GeoFlexbox.react"), {
        direction: "row",
        xstyle: r("geoMargin").vert4,
        children: u.jsxs(r("GeoFlexbox.react"), {
          direction: "column",
          xstyle: [r("geoMargin").end24, r("geoMargin").start4],
          children: [
            u.jsx(r("GeoHeading.react"), {
              level: 2,
              xstyle: r("geoMargin").bottom8,
              children: n,
            }),
            u.jsx(r("GeoText.react"), { children: a }),
          ],
        }),
      });
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
      var t = e.count,
        n = e.datasetsParamInfo,
        a = e.issueType;
      if (a === null) return null;
      var i = s._(/*BTDS*/ "", [s._param("dataset title", "(" + t + "): ")]),
        l = s._(/*BTDS*/ "", [s._param("dataset info", "" + n)]),
        c = s._(/*BTDS*/ "", [
          s._param(
            "eventname",
            o(
              "AdsEventsManagerOMNIBetaGuidancesStrings",
            ).EVENT_TITLE.toString() + ": ",
          ),
        ]);
      return u.jsx(r("GeoFlexbox.react"), {
        direction: "row",
        xstyle: r("geoMargin").vert4,
        children: u.jsxs(r("GeoFlexbox.react"), {
          direction: "column",
          xstyle: [r("geoMargin").end24, r("geoMargin").start4],
          children: [
            u.jsx(r("GeoHeading.react"), {
              level: 2,
              xstyle: r("geoMargin").bottom8,
              children: o("AdsEventsManagerOMNIBetaGuidancesStrings")
                .ADDITIONAL_DETAILS_SECTION,
            }),
            u.jsx(r("GeoFlexbox.react"), {
              alignItems: "start",
              children: u.jsxs(r("GeoBaseText.react"), {
                color: "valueLabel",
                size: "value",
                weight: "bold",
                children: [
                  t > 1
                    ? [
                        o("AdsEventsManagerOMNIBetaGuidancesStrings").DATASETS,
                        i,
                      ].join(" ")
                    : o("AdsEventsManagerOMNIBetaGuidancesStrings").DATASET,
                  u.jsx(r("GeoBaseText.react"), {
                    color: "valueLabel",
                    size: "value",
                    weight: "normal",
                    children: l,
                  }),
                ],
              }),
            }),
            a !== "offline_omni_beta_inactive_data_upload_recommendation" &&
            a !==
              "offline_omni_beta_no_purchase_3days_data_upload_recommendation" &&
            a !== "offline_omni_beta_zero_purchase_value_recommendation" &&
            a !== "offline_omni_beta_zero_purchase_value_event_coverage"
              ? u.jsx(r("GeoFlexbox.react"), {
                  alignItems: "center",
                  xstyle: r("geoMargin").vert4,
                  children: u.jsxs(r("GeoBaseText.react"), {
                    color: "valueLabel",
                    size: "value",
                    weight: "bold",
                    children: [
                      c,
                      u.jsx(r("GeoBaseText.react"), {
                        color: "valueLabel",
                        size: "value",
                        weight: "normal",
                        xstyle: r("geoMargin").start4,
                        children: o("AdsEventsManagerOMNIBetaGuidancesStrings")
                          .PURCHASE_EVENT_NAME,
                      }),
                    ],
                  }),
                })
              : null,
          ],
        }),
      });
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e) {
      var t = e.issueType;
      return t === null
        ? null
        : u.jsx(r("GeoFlexbox.react"), {
            direction: "row",
            xstyle: r("geoMargin").vert4,
            children: u.jsxs(r("GeoFlexbox.react"), {
              direction: "column",
              xstyle: [
                r("geoMargin").end24,
                r("geoMargin").start4,
                r("geoMargin").bottom8,
              ],
              children: [
                u.jsx(r("GeoHeading.react"), {
                  level: 2,
                  xstyle: r("geoMargin").bottom8,
                  children: o("AdsEventsManagerOMNIBetaGuidancesStrings")
                    .SEND_TO_DEVELOPER_INACTIVE_DATA_UPLOAD_LEARN_MORE_TITLE,
                }),
                u.jsx(r("GeoFlexbox.react"), {
                  alignItems: "start",
                  children: u.jsx(r("GeoText.react"), {
                    children: u.jsx(r("GeoLink.react"), {
                      display: "inline",
                      href: c,
                      onClick: function () {},
                      target: "_blank",
                      children: s._(/*BTDS*/ ""),
                    }),
                  }),
                }),
                u.jsxs(r("GeoFlexbox.react"), {
                  alignItems: "start",
                  children: [
                    u.jsx(r("GeoText.react"), {
                      children: u.jsx(r("GeoLink.react"), {
                        display: "inline",
                        href: o("AdsEventsManagerAssets")
                          .SENDING_OFFLINE_EVENTS_USING_CAPI_HELP_CENTER_LINK,
                        onClick: function () {},
                        target: "_blank",
                        children: s._(/*BTDS*/ ""),
                      }),
                    }),
                    "\xA0",
                    " ",
                    u.jsx(r("GeoText.react"), { children: s._(/*BTDS*/ "") }),
                  ],
                }),
                u.jsxs(r("GeoFlexbox.react"), {
                  alignItems: "start",
                  children: [
                    u.jsx(r("GeoText.react"), {
                      children: u.jsx(r("GeoLink.react"), {
                        display: "inline",
                        href: o("AdsEventsManagerAssets")
                          .SENDING_OFFLINE_EVENTS_USING_OCAPI_HELP_CENTER_LINK,
                        onClick: function () {},
                        target: "_blank",
                        children: s._(/*BTDS*/ ""),
                      }),
                    }),
                    "\xA0",
                    " ",
                    u.jsx(r("GeoText.react"), { children: s._(/*BTDS*/ "") }),
                  ],
                }),
              ],
            }),
          });
    }
    ((p.displayName = p.name + " [from " + i.id + "]"),
      (l.GetIssueInfo = d),
      (l.GetDetailsInfo = m),
      (l.GetLearnMoreInfo = p));
  },
  226,
);
