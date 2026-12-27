__d(
  "GranularInstagramPermissionsContent",
  [
    "fbt",
    "BrandsAppConfigDynamicFields",
    "GeoFlexbox.react",
    "GeoIcon.react",
    "GeoLink.react",
    "GeoText.react",
    "URI",
    "geoMargin",
    "meta-brand-four-dots-three-lines-connected-outline-20",
    "meta-brand-lines-rectangle-horizontal-outline-20",
    "meta-brand-speech-bubble-stacked-outline-20",
    "meta-brand-square-over-dash-dot-square-outline-20",
    "meta-brand-three-people-overlapping-outline-20",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = c.jsxs(r("GeoFlexbox.react"), {
        alignItems: "start",
        defaultMinSize: "auto",
        xstyle: r("geoMargin").vert16,
        children: [
          c.jsx("div", {
            className: "x1r8uery x1iyjqo2",
            children: c.jsxs(r("GeoFlexbox.react"), {
              alignItems: "start",
              defaultMinSize: "auto",
              direction: "column",
              children: [
                c.jsxs(r("GeoFlexbox.react"), {
                  alignItems: "start",
                  defaultMinSize: "auto",
                  children: [
                    c.jsx("div", {
                      className: "xod5an3",
                      children: c.jsx(r("GeoIcon.react"), {
                        color: "default",
                        icon: o(
                          "meta-brand-lines-rectangle-horizontal-outline-20",
                        ).metaBrandLinesRectangleHorizontalPostOutline20,
                        xstyle: r("geoMargin").end8,
                      }),
                    }),
                    c.jsx("div", {
                      children: c.jsx(r("GeoText.react"), {
                        textAlign: "start",
                        children: s._(/*BTDS*/ ""),
                      }),
                    }),
                  ],
                }),
                c.jsxs(r("GeoFlexbox.react"), {
                  alignItems: "start",
                  defaultMinSize: "auto",
                  children: [
                    c.jsx("div", {
                      className: "xod5an3",
                      children: c.jsx(r("GeoIcon.react"), {
                        color: "default",
                        icon: o(
                          "meta-brand-square-over-dash-dot-square-outline-20",
                        ).metaBrandSquareOverDashDotSquareAdOutline20,
                        xstyle: r("geoMargin").end8,
                      }),
                    }),
                    c.jsx("div", {
                      children: c.jsx(r("GeoText.react"), {
                        textAlign: "end",
                        children: s._(/*BTDS*/ ""),
                      }),
                    }),
                  ],
                }),
                c.jsxs(r("GeoFlexbox.react"), {
                  alignItems: "start",
                  defaultMinSize: "auto",
                  children: [
                    c.jsx("div", {
                      children: c.jsx(r("GeoIcon.react"), {
                        color: "default",
                        icon: o(
                          "meta-brand-four-dots-three-lines-connected-outline-20",
                        )
                          .metaBrandFourDotsThreeLinesConnectedLineChartOutline20,
                        xstyle: r("geoMargin").end8,
                      }),
                    }),
                    c.jsx("div", {
                      children: c.jsx(r("GeoText.react"), {
                        textAlign: "center",
                        children: s._(/*BTDS*/ ""),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
          c.jsx("div", {
            className: "x1r8uery x1iyjqo2",
            children: c.jsxs(r("GeoFlexbox.react"), {
              alignItems: "start",
              defaultMinSize: "auto",
              direction: "column",
              children: [
                c.jsxs(r("GeoFlexbox.react"), {
                  alignItems: "start",
                  defaultMinSize: "auto",
                  children: [
                    c.jsx("div", {
                      className: "xod5an3",
                      children: c.jsx(r("GeoIcon.react"), {
                        color: "default",
                        icon: o("meta-brand-speech-bubble-stacked-outline-20")
                          .metaBrandSpeechBubbleStackedMessagesOutline20,
                        xstyle: r("geoMargin").end8,
                      }),
                    }),
                    c.jsx("div", {
                      children: c.jsx(r("GeoText.react"), {
                        textAlign: "center",
                        children: s._(/*BTDS*/ ""),
                      }),
                    }),
                  ],
                }),
                c.jsxs(r("GeoFlexbox.react"), {
                  alignItems: "start",
                  defaultMinSize: "auto",
                  children: [
                    c.jsx("div", {
                      children: c.jsx(r("GeoIcon.react"), {
                        color: "default",
                        icon: o(
                          "meta-brand-three-people-overlapping-outline-20",
                        ).metaBrandThreePeopleOverlappingGroupOutline20,
                        xstyle: r("geoMargin").end8,
                      }),
                    }),
                    c.jsx("div", {
                      children: c.jsx(r("GeoText.react"), {
                        textAlign: "center",
                        children: s._(/*BTDS*/ ""),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      });
    function m(e) {
      return c.jsx(r("GeoText.react"), {
        textAlign: "start",
        xstyle: r("geoMargin").bottom16,
        children: s._(/*BTDS*/ "", [s._param("instagram_user_name", e)]),
      });
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p(e) {
      return c.jsx(r("GeoText.react"), {
        textAlign: "start",
        xstyle: r("geoMargin").bottom16,
        children: s._(/*BTDS*/ "", [s._param("business_name", e)]),
      });
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _(e, t) {
      return c.jsx(r("GeoText.react"), {
        textAlign: "center",
        children: s._(/*BTDS*/ "", [
          s._param("ad_account_name", t),
          s._param("business_name", e),
        ]),
      });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      return c.jsx(r("GeoText.react"), {
        textAlign: "center",
        children: s._(/*BTDS*/ "", [
          s._param("instagram_account_user_name", e),
        ]),
      });
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e, t) {
      var n = (t == null ? void 0 : t.name) || "";
      return c.jsxs("div", {
        children: [
          _(e, n),
          d,
          c.jsx(r("GeoFlexbox.react"), {
            alignItems: "start",
            defaultMinSize: "auto",
            direction: "column",
            xstyle: r("geoMargin").vert16,
            children: p(e),
          }),
        ],
      });
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e, t) {
      return c.jsxs("div", {
        className: "x13fj5qh",
        children: [
          f(e),
          d,
          c.jsxs(r("GeoFlexbox.react"), {
            alignItems: "start",
            defaultMinSize: "auto",
            direction: "column",
            xstyle: r("geoMargin").vert16,
            children: [m(e), p(t)],
          }),
        ],
      });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    var C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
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
      $ = s._(/*BTDS*/ "");
    function P(e, t) {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          c.jsx("strong", {
            children: s._(/*BTDS*/ "", [s._param("owner_business_name", t)]),
          }),
        ),
      ]);
    }
    P.displayName = P.name + " [from " + i.id + "]";
    function N(e) {
      return s._(/*BTDS*/ "", [s._param("instagram_user_name", e)]);
    }
    N.displayName = N.name + " [from " + i.id + "]";
    function M(e) {
      return s._(/*BTDS*/ "", [s._param("instagram_user_name", e)]);
    }
    M.displayName = M.name + " [from " + i.id + "]";
    function w(e) {
      return s._(/*BTDS*/ "", [s._param("instagram_user_name", e)]);
    }
    w.displayName = w.name + " [from " + i.id + "]";
    function A(e) {
      return s._(/*BTDS*/ "", [s._param("instagram_account_user_name", e)]);
    }
    A.displayName = A.name + " [from " + i.id + "]";
    function F(e) {
      return s._(/*BTDS*/ "", [s._param("instagram_user_name", e)]);
    }
    F.displayName = F.name + " [from " + i.id + "]";
    function O(t) {
      var n = r("BrandsAppConfigDynamicFields").businessCapabilities
        .can_see_igpcp_flows
        ? ""
        : c.jsx(r("GeoLink.react"), {
            display: "truncateInline",
            href: new (e || (e = r("URI")))(
              "https://help.instagram.com/502981923235522?helpref=page_content",
            ),
            target: "_blank",
            children: $,
          });
      return s._(/*BTDS*/ "", [
        s._param("instagram_user_name", t),
        s._param("learn_more", n),
      ]);
    }
    ((O.displayName = O.name + " [from " + i.id + "]"),
      (l.GRANULAR_IG_PERMISSIONS_CONTENTS = d),
      (l.getConnectInstagramInstructionWithIGPermsToS = g),
      (l.getReauthInstagramInstructionWithIGPermsToS = h),
      (l.getIGOnboardingDialogHeader = y),
      (l.IG_REAUTH_DIALOG_HEADER = C),
      (l.IG_REAUTH_FAILURE_DIALOG_HEADER = b),
      (l.IG_REAUTH_FAILURE_DIALOG_SUB_HEADER = v),
      (l.IG_REAUTH_LOGIN_BUTTON_LABEL = S),
      (l.IG_REAUTH_FAILURE_DIALOG_TRY_AGAIN_BUTTON_LABEL = R),
      (l.IG_TO_PROFESSIONAL_CONVERT_BUTTON_LABEL = L),
      (l.IG_CLIENT_BANNER_HEADER = E),
      (l.IG_REAUTH_BANNER_HEADER = k),
      (l.IG_REAUTH_SUCCESS_BANNER_HEADER = I),
      (l.IG_CONVERSION_BANNER_HEADER = T),
      (l.IG_REAUTH_TOOLTIP_HEADER = D),
      (l.IG_CONVERSION_TOOLTIP_HEADER = x),
      (l.IGPCP_LEARN_MORE = $),
      (l.getIGClientBannerDescription = P),
      (l.getIGReauthBannerDescription = N),
      (l.getIGReauthSuccessBannerDescription = M),
      (l.getIGConversionBannerDescription = w),
      (l.getIGReauthFailureDialogDescription = A),
      (l.getIGReauthTooltipDescription = F),
      (l.getIGConversionPendingTooltip = O));
  },
  226,
);
