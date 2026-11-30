__d(
  "AdsOptimizationStrings",
  [
    "fbt",
    "AHGHelpTrayLink2.react",
    "AdsBudgetUsabilityGKUtils",
    "AdsDeliveryGrowthDuplicationContentUtils",
    "AdsEventsManagerURIHelper",
    "AdsLearnMore.react",
    "AdsUnificationConversionContent",
    "AdsUniqueMetricsHelpID",
    "AdsUniqueMetricsID",
    "GeoLink.react",
    "GeoText.react",
    "GeoTooltip.react",
    "LeadGenSVConversionLeadsOptimizationSitevarConfig.experimental",
    "geoMargin",
    "react",
    "stylex",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = "235457266642587",
      m = "146070805942156",
      p = "716180208457684",
      _ = "153514848493595",
      f = "1730527393892983",
      g = "417293491972212",
      h = "451202588606868",
      y = "355670007911605",
      C = "742478679120153",
      b = "296463804090290",
      v = "1082085278508457",
      S = "279369167153556",
      R = "1000688343301256",
      L = "Zapier",
      E = "1037425549606837",
      k = "379085200286354";
    function I() {
      return c.jsx(r("AdsLearnMore.react"), { cmsID: f, isStandalone: !0 });
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T() {
      return o(
        "AdsUnificationConversionContent",
      ).getDeliveryTypeTooltipStringOrDefault(
        s._(/*BTDS*/ "", [
          s._param(
            "standard delivery",
            c.jsx("div", { children: s._(/*BTDS*/ "") }),
          ),
          s._param(
            "accelerated delivery",
            c.jsx("div", {
              className: "x1y1aw1k",
              children: s._(/*BTDS*/ "", [
                s._param(
                  "Learn more",
                  c.jsx(
                    "div",
                    babelHelpers.extends(
                      {},
                      (e || (e = r("stylex"))).props(r("geoMargin").top8),
                      {
                        children: c.jsx(r("AdsLearnMore.react"), {
                          cmsID: R,
                          source: "ads_manager_context_preview_learn_more",
                        }),
                      },
                    ),
                  ),
                ),
              ]),
            }),
          ),
        ]),
        R,
      );
    }
    var D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ "");
    function B() {
      return s._(/*BTDS*/ "", [
        s._param("learn more", c.jsx(r("AdsLearnMore.react"), { cmsID: d })),
      ]);
    }
    B.displayName = B.name + " [from " + i.id + "]";
    var W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ ""),
      z = s._(/*BTDS*/ "");
    function j(e) {
      return s._(/*BTDS*/ "", [s._param("result type", e)]);
    }
    j.displayName = j.name + " [from " + i.id + "]";
    function K() {
      return s._(/*BTDS*/ "");
    }
    K.displayName = K.name + " [from " + i.id + "]";
    function Q() {
      return s._(/*BTDS*/ "");
    }
    Q.displayName = Q.name + " [from " + i.id + "]";
    function X() {
      return o(
        "AdsUnificationConversionContent",
      ).getWhenYouGetChargedTooltipStringOrDefault(
        s._(/*BTDS*/ "", [
          s._param(
            "explanation about valid billing events",
            c.jsx("div", { className: "x1y1aw1k", children: s._(/*BTDS*/ "") }),
          ),
          s._param(
            "explanation about the recomended billin event",
            c.jsx("div", { className: "x1y1aw1k", children: s._(/*BTDS*/ "") }),
          ),
          s._param(
            "learn more",
            c.jsx("div", {
              className: "x1y1aw1k",
              children: c.jsx(r("AdsLearnMore.react"), {
                cmsID: m,
                isStandalone: !0,
              }),
            }),
          ),
        ]),
        m,
      );
    }
    function Y(e) {
      return e === !0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    Y.displayName = Y.name + " [from " + i.id + "]";
    function J() {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          c.jsx(r("AHGHelpTrayLink2.react"), {
            helpCenterID: p,
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    J.displayName = J.name + " [from " + i.id + "]";
    function Z(e) {
      return e === !0 ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function ee() {
      return s._(/*BTDS*/ "");
    }
    ee.displayName = ee.name + " [from " + i.id + "]";
    function te() {
      return s._(/*BTDS*/ "");
    }
    te.displayName = te.name + " [from " + i.id + "]";
    function ne() {
      return s._(/*BTDS*/ "", [
        s._param("one day attribution window", 1),
        s._param("seven days attribution window", 7),
      ]);
    }
    ne.displayName = ne.name + " [from " + i.id + "]";
    function re() {
      return s._(/*BTDS*/ "", [
        s._param(
          "explain what is conversion window",
          c.jsx("div", {
            children: s._(/*BTDS*/ "", [
              s._param("one day attribution window", 1),
            ]),
          }),
        ),
        s._param("learn more", c.jsx(I, {})),
      ]);
    }
    re.displayName = re.name + " [from " + i.id + "]";
    function oe() {
      return s._(/*BTDS*/ "", [
        s._param(
          "explain what is conversion window",
          c.jsx("div", {
            children: s._(/*BTDS*/ "", [
              s._param("one day attribution window", 1),
            ]),
          }),
        ),
        s._param("learn more", c.jsx(I, {})),
      ]);
    }
    oe.displayName = oe.name + " [from " + i.id + "]";
    function ae() {
      return s._(/*BTDS*/ "", [
        s._param(
          "explain what is conversion window",
          c.jsx("div", {
            children: s._(/*BTDS*/ "", [
              s._param("one day attribution window", 1),
            ]),
          }),
        ),
        s._param("learn more", c.jsx(I, {})),
      ]);
    }
    ae.displayName = ae.name + " [from " + i.id + "]";
    function ie(e, t) {
      return e === !0 && t === !0
        ? s._(/*BTDS*/ "")
        : o(
              "AdsBudgetUsabilityGKUtils",
            ).isEligibleForH12025UsabilityBudgetSchedulingRenamePreTest({
              shouldLogExposure: !0,
            })
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function le(t) {
      t === void 0 && (t = !1);
      var n = c.jsx(
        "div",
        babelHelpers.extends(
          {},
          (e || (e = r("stylex"))).props(r("geoMargin").top8),
          {
            children: c.jsx(r("AdsLearnMore.react"), {
              cmsID: E,
              source: "ads_manager_context_preview_learn_more",
            }),
          },
        ),
      );
      return t
        ? s._(/*BTDS*/ "", [s._param("Learn more", n)])
        : s._(/*BTDS*/ "", [s._param("Learn more", n)]);
    }
    function se() {
      return s._(/*BTDS*/ "", [
        s._param(
          "Learn more",
          c.jsx(
            "div",
            babelHelpers.extends(
              {},
              (e || (e = r("stylex"))).props(r("geoMargin").top8),
              {
                children: c.jsx(r("AdsLearnMore.react"), {
                  cmsID: E,
                  label: s._(/*BTDS*/ ""),
                  source: "ads_manager_context_preview_learn_more",
                }),
              },
            ),
          ),
        ),
      ]);
    }
    se.displayName = se.name + " [from " + i.id + "]";
    var ue = s._(/*BTDS*/ "");
    function ce() {
      return s._(/*BTDS*/ "");
    }
    ce.displayName = ce.name + " [from " + i.id + "]";
    function de() {
      return s._(/*BTDS*/ "");
    }
    de.displayName = de.name + " [from " + i.id + "]";
    function me() {
      return ce();
    }
    function pe() {
      return s._(/*BTDS*/ "");
    }
    pe.displayName = pe.name + " [from " + i.id + "]";
    function _e(e, t, n, r, o) {
      return s._(/*BTDS*/ "", [
        s._param("ad set(s)", st(e, n)),
        s._param("reset billing event to impression message", at(e, t)),
        s._param("keep same bid for ad set using manual bid message", it(e, r)),
        s._param("turn on pixel tracking message", lt(o)),
      ]);
    }
    _e.displayName = _e.name + " [from " + i.id + "]";
    function fe(e, t, n, a, i) {
      return s._(/*BTDS*/ "", [
        s._param("ad set(s)", st(e, n)),
        s._param("reset billing event to impression message", at(e, t)),
        s._param("keep same bid for ad set using manual bid message", it(e, a)),
        s._param("turn on pixel tracking message", lt(i)),
        s._implicitParam(
          "=m3",
          c.jsx(r("AHGHelpTrayLink2.react"), {
            helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    fe.displayName = fe.name + " [from " + i.id + "]";
    function ge() {
      return s._(/*BTDS*/ "");
    }
    ge.displayName = ge.name + " [from " + i.id + "]";
    function he() {
      return s._(/*BTDS*/ "");
    }
    he.displayName = he.name + " [from " + i.id + "]";
    function ye() {
      return s._(/*BTDS*/ "");
    }
    ye.displayName = ye.name + " [from " + i.id + "]";
    function Ce() {
      return C;
    }
    function be() {
      return s._(/*BTDS*/ "");
    }
    be.displayName = be.name + " [from " + i.id + "]";
    function ve() {
      return s._(/*BTDS*/ "");
    }
    ve.displayName = ve.name + " [from " + i.id + "]";
    function Se() {
      return s._(/*BTDS*/ "");
    }
    Se.displayName = Se.name + " [from " + i.id + "]";
    function Re(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("keep same bid for ad set using manual bid message", it(e, t)),
        s._implicitParam(
          "=m1",
          c.jsx(r("GeoLink.react"), {
            href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    Re.displayName = Re.name + " [from " + i.id + "]";
    function Le() {
      return s._(/*BTDS*/ "");
    }
    Le.displayName = Le.name + " [from " + i.id + "]";
    function Ee() {
      return s._(/*BTDS*/ "");
    }
    Ee.displayName = Ee.name + " [from " + i.id + "]";
    function ke(e, t, n) {
      return s._(/*BTDS*/ "", [
        s._param("reset billing event to impression message", at(e, t)),
        s._param("keep same bid for ad set using manual bid message", it(e, n)),
      ]);
    }
    ke.displayName = ke.name + " [from " + i.id + "]";
    function Ie() {
      return s._(/*BTDS*/ "");
    }
    Ie.displayName = Ie.name + " [from " + i.id + "]";
    function Te() {
      return s._(/*BTDS*/ "");
    }
    Te.displayName = Te.name + " [from " + i.id + "]";
    function De() {
      return s._(/*BTDS*/ "");
    }
    De.displayName = De.name + " [from " + i.id + "]";
    function xe() {
      return g;
    }
    function $e() {
      return h;
    }
    function Pe() {
      return b;
    }
    function Ne() {
      return y;
    }
    function Me() {
      return _;
    }
    function we() {
      return v;
    }
    function Ae() {
      return s._(/*BTDS*/ "");
    }
    Ae.displayName = Ae.name + " [from " + i.id + "]";
    function Fe() {
      return s._(/*BTDS*/ "");
    }
    Fe.displayName = Fe.name + " [from " + i.id + "]";
    function Oe() {
      return s._(/*BTDS*/ "");
    }
    Oe.displayName = Oe.name + " [from " + i.id + "]";
    function Be() {
      return s._(/*BTDS*/ "");
    }
    Be.displayName = Be.name + " [from " + i.id + "]";
    function We(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "Standard event",
          o(
            "AdsDeliveryGrowthDuplicationContentUtils",
          ).getEventNameFromPromotedObjects(e),
        ),
      ]);
    }
    We.displayName = We.name + " [from " + i.id + "]";
    function qe(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "Standard event",
          o(
            "AdsDeliveryGrowthDuplicationContentUtils",
          ).getEventNameFromPromotedObjects(e),
        ),
      ]);
    }
    qe.displayName = qe.name + " [from " + i.id + "]";
    function Ue(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "Standard event",
          o(
            "AdsDeliveryGrowthDuplicationContentUtils",
          ).getEventNameFromPromotedObjects(e),
        ),
      ]);
    }
    Ue.displayName = Ue.name + " [from " + i.id + "]";
    function Ve() {
      return s._(/*BTDS*/ "");
    }
    Ve.displayName = Ve.name + " [from " + i.id + "]";
    function He() {
      return s._(/*BTDS*/ "");
    }
    He.displayName = He.name + " [from " + i.id + "]";
    function Ge(e, t, n) {
      var a = s._(/*BTDS*/ "");
      return (
        e
          ? n
            ? (a = s._(/*BTDS*/ ""))
            : t !== "" && (a = s._(/*BTDS*/ "", [s._param("crm name", t)]))
          : (a = s._(/*BTDS*/ "", [
              s._param(
                "learn more link",
                c.jsx(r("AdsLearnMore.react"), { cmsID: S, isStandalone: !1 }),
              ),
              s._implicitParam(
                "=m1",
                c.jsx(r("AHGHelpTrayLink2.react"), {
                  helpCenterID: o("AdsUniqueMetricsID").AdsUniqueMetricsHelpID,
                  children: s._(/*BTDS*/ ""),
                }),
              ),
            ])),
        a
      );
    }
    function ze() {
      return s._(/*BTDS*/ "");
    }
    ze.displayName = ze.name + " [from " + i.id + "]";
    function je() {
      return s._(/*BTDS*/ "");
    }
    je.displayName = je.name + " [from " + i.id + "]";
    function Ke() {
      return s._(/*BTDS*/ "", [
        s._param(
          "number of cost reduction",
          r("LeadGenSVConversionLeadsOptimizationSitevarConfig.experimental")
            .apps.integrated_cpql_reduction_str_mar_26,
        ),
      ]);
    }
    Ke.displayName = Ke.name + " [from " + i.id + "]";
    function Qe() {
      return s._(/*BTDS*/ "");
    }
    Qe.displayName = Qe.name + " [from " + i.id + "]";
    function Xe() {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          c.jsx(r("GeoLink.react"), {
            href: "https://www.facebook.com/business/help/571704773472628",
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    Xe.displayName = Xe.name + " [from " + i.id + "]";
    function Ye() {
      return s._(/*BTDS*/ "");
    }
    Ye.displayName = Ye.name + " [from " + i.id + "]";
    function Je(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "cpql reduction",
          r("LeadGenSVConversionLeadsOptimizationSitevarConfig.experimental")
            .apps.integrated_cpql_reduction_str_mar_26,
        ),
        s._implicitParam(
          "=m5",
          c.jsx(r("GeoLink.react"), {
            href: e,
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    Je.displayName = Je.name + " [from " + i.id + "]";
    function Ze(e, t, n, r) {
      return e
        ? n
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : t
          ? r === !0
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "")
          : et();
    }
    function et() {
      return s._(/*BTDS*/ "");
    }
    et.displayName = et.name + " [from " + i.id + "]";
    function tt() {
      return s._(/*BTDS*/ "");
    }
    tt.displayName = tt.name + " [from " + i.id + "]";
    function nt() {
      return s._(/*BTDS*/ "", [
        s._param(
          "number of cost reduction",
          r("LeadGenSVConversionLeadsOptimizationSitevarConfig.experimental")
            .apps.integrated_cpql_reduction_str_mar_26,
        ),
      ]);
    }
    nt.displayName = nt.name + " [from " + i.id + "]";
    function rt(e, t, n, r, a) {
      var i,
        l = r.adAccountID,
        s = r.businessID,
        u = r.dataSourceID,
        c = r.navSource,
        d = r.view;
      if (n && u != null)
        i = o("AdsEventsManagerURIHelper").getLeadGenFunnel2URI(u, s);
      else if ((e || t) && u != null) {
        var m = "crm_get_started";
        i = o("AdsEventsManagerURIHelper").getDataSourceURI(
          "CRM",
          babelHelpers.extends(
            {
              businessID: s,
              dataSourceID: u,
              adAccountID: l,
              view: d,
              dialog: m,
              crm_preselected_partner: a === !0 ? L : void 0,
            },
            c != null ? { nav_source: c } : {},
          ),
        );
      } else {
        var p = "crm_get_started";
        i = o("AdsEventsManagerURIHelper").getBaseURI({
          businessID: s,
          adAccountID: l,
          dialog: p,
          navSource: c,
        });
      }
      return i;
    }
    function ot(e, t, n) {
      if (e && t && t.length > 0) {
        var o = n
          ? "You can modify your stages by going to Events Manager."
          : "";
        return s._(/*BTDS*/ "", [
          s._param("link description", o),
          s._implicitParam(
            "=m2",
            c.jsx(r("GeoTooltip.react"), {
              content: t.join("\r\n"),
              "data-testid": void 0,
              heading: "Optimization Stages",
              position: "below",
              whiteSpace: "pre",
              children: s._(/*BTDS*/ "", [
                s._implicitParam(
                  "=m1",
                  c.jsx(r("GeoText.react"), {
                    "data-testid": void 0,
                    children: s._(/*BTDS*/ "", [
                      s._param(
                        "number of stages",
                        c.jsx("u", { children: t.length }),
                      ),
                    ]),
                  }),
                ),
              ]),
            }),
          ),
        ]);
      }
      return null;
    }
    function at(e, t) {
      return t ? s._(/*BTDS*/ "", [s._param("ad set(s)", st(e, !0))]) : null;
    }
    at.displayName = at.name + " [from " + i.id + "]";
    function it(e, t) {
      if (!t) return null;
      var n = e ? 2 : 1;
      return s._(/*BTDS*/ "", [s._plural(n), s._plural(n)]);
    }
    it.displayName = it.name + " [from " + i.id + "]";
    function lt(e) {
      return e ? s._(/*BTDS*/ "") : null;
    }
    lt.displayName = lt.name + " [from " + i.id + "]";
    function st(e, t) {
      return e ? (t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "")) : s._(/*BTDS*/ "");
    }
    st.displayName = st.name + " [from " + i.id + "]";
    function ut() {
      return s._(/*BTDS*/ "", [
        s._implicitParam("=m0", c.jsx("b", { children: s._(/*BTDS*/ "") })),
        s._implicitParam("=m3", c.jsx("b", { children: s._(/*BTDS*/ "") })),
      ]);
    }
    ut.displayName = ut.name + " [from " + i.id + "]";
    function ct() {
      return s._(/*BTDS*/ "", [
        s._implicitParam("=m0", c.jsx("b", { children: s._(/*BTDS*/ "") })),
        s._implicitParam("=m3", c.jsx("b", { children: s._(/*BTDS*/ "") })),
      ]);
    }
    ct.displayName = ct.name + " [from " + i.id + "]";
    function dt() {
      return s._(/*BTDS*/ "", [
        s._implicitParam("=m0", c.jsx("b", { children: s._(/*BTDS*/ "") })),
        s._implicitParam("=m3", c.jsx("b", { children: s._(/*BTDS*/ "") })),
      ]);
    }
    dt.displayName = dt.name + " [from " + i.id + "]";
    function mt() {
      return r("LeadGenSVConversionLeadsOptimizationSitevarConfig.experimental")
        .apps.integrated_cpql_reduction_str_mar_26;
    }
    function pt() {
      return r("LeadGenSVConversionLeadsOptimizationSitevarConfig.experimental")
        .apps.non_integrated_cpql_reduction_str;
    }
    ((l.CMS_SCHEDULE = E),
      (l.OBJECTIVE_EDITOR_ODAX_CMS_ID = k),
      (l.adsDeliveryTypeHelpText = T),
      (l.buyingTypeSectionLabel = D),
      (l.destinationLinkSectionLabel = x),
      (l.destinationSectionLabelConversionLocation = $),
      (l.ageSectionLabel = P),
      (l.genderSectionLabel = N),
      (l.deviceTypeSectionLabel = M),
      (l.deviceTypeSectionDefaultValue = w),
      (l.adFormatSectionLabel = A),
      (l.adsDeliveryTypeLabel = F),
      (l.appEventsFieldTitle = O),
      (l.appEventsHelpText = B),
      (l.appEventsPlaceholder = W),
      (l.appEventsTypeaheadWarning = q),
      (l.NO_VALID_EVENT_SELECTED_TYPEAHEAD_ERROR = U),
      (l.customEventsFieldTitle = V),
      (l.customEventsPlaceholder = H),
      (l.DRIVED_EVENTS_TYPEAHEAD_ERROR = G),
      (l.optimizationForAdAndDeliverySectionTitle = z),
      (l.getBidAmountInfoInCampaignBidStrategy = j),
      (l.getAverageCostOptionLabel = K),
      (l.getBidStrategyLabel = Q),
      (l.getBillingEventHelpText = X),
      (l.getBillingEventLabel = Y),
      (l.getEventBasedBillingDisableBulkEditBillingEventTooltip = J),
      (l.getCostCapOptionShortLabel = Z),
      (l.getHighestValueBidStrategyLabel = ee),
      (l.getOptimizationGoalLabel = te),
      (l.getConversionWindowHelpText = ne),
      (l.getConversionWindowHelpTextForOffsiteConversion = re),
      (l.getConversionWindowHelpTextForMobileAppEvents = oe),
      (l.getConversionWindowHelpTextForMobileAppInstalls = ae),
      (l.getDayPartingLabel = ie),
      (l.getDayPartingHelpText = le),
      (l.getDayPartingHelpTextPgd = se),
      (l.callToActionLabel = ue),
      (l.getReturnOnAdSpendDuplicationOptimizationTipTitle = de),
      (l.getLandingPageViewsDuplicationTipTitle = me),
      (l.getLandingPageViewsDuplicationToggleLabel_DEPRECATE = pe),
      (l.getLandingPageViewsDuplicationUpsellDescription = _e),
      (l.getLandingPageViewsDuplicationDefaultOptInDescription = fe),
      (l.getTurnOnPixelTrackingOptimizationTipTitle = ge),
      (l.getTurnOnPixelTrackingOptimizationTipDescription = he),
      (l.getTurnOnPixelTrackingOptimizationTipToggleLabel = ye),
      (l.getTurnOnPixelTrackingOptimizationTipCMSID = Ce),
      (l.getReturnOnAdSpendDuplicationUpsellDescription = be),
      (l.getReturnOnAdSpendDuplicationDefaultOptInDescription = ve),
      (l.getPostEngagmentDuplicationOptimizationTipTitle = Se),
      (l.getPostEngagmentDuplicationOptimizationTipDescription = Re),
      (l.getPostEngagmentDuplicationOptimizationTipToggleLabel = Le),
      (l.getMessagesMessengerOptimizationTipTitle = Ee),
      (l.getMessagesMessengerOptimizationTipDescription = ke),
      (l.getMessagesMessengerOptimizationTipToggleLabel = Ie),
      (l.getReturnOnAdSpendDuplicationToggleLabel = Te),
      (l.getPCSLinkClicksToConversionToggleLabel = De),
      (l.getLandingPageViewsCMSID = xe),
      (l.getMessageRepliesCMSID = $e),
      (l.getReturnOnAdSpendCMSID = Pe),
      (l.getDefaultOptimizationTipCMSID = Ne),
      (l.getCampaignGroupBudgetCMSID = Me),
      (l.getTrafficLinkClicksToConversionCMSID = we),
      (l.getCampaignGroupBudgetOptimizationTipToggleLabel = Ae),
      (l.getCampaignGroupBudgetOptimizationTipTitleComparisonCopy = Fe),
      (l.getCampaignGroupBudgetOptimizationTipDescriptionComparisonCopy = Oe),
      (l.getTrafficLinkClicksToConversionTipTitle = Be),
      (l.getPCSLinkClicksToConversionTipTitle = We),
      (l.getTrafficLinkClicksToConversionTipDescription = qe),
      (l.getPCSLinkClickToConversionTipDescription = Ue),
      (l.getTrafficLinkClicksToConversionToggleLabel = Ve),
      (l.getCRMDataLabel = He),
      (l.getCRMDataDescription = Ge),
      (l.getCRMDataIncompleteWarning = ze),
      (l.getNewCRMDataIncompleteWarning = je),
      (l.getCRMDataIncompleteHeader = Ke),
      (l.getCRMUpsellHeaderForOffsiteCLO = Qe),
      (l.getCRMUpsellContentForOffsiteCLO = Xe),
      (l.getZapierIncentiveUpsellHeader = Ye),
      (l.getZapierIncentiveUpsellContent = Je),
      (l.getCRMIntegrationFooterButtonLabel = Ze),
      (l.getCRMIntegrationFooterButtonLabelDefault = et),
      (l.getMLGuidanceHeading = tt),
      (l.getMLGuidanceContent = nt),
      (l.getCRMIntegrationButtonRedirectionLink = rt),
      (l.getCRMIntegrationFooterDescription = ot),
      (l.getWebsiteAndInStoreConversionEventTooltip = ut),
      (l.getWebsiteAppAndInStoreConversionEventTooltip = ct),
      (l.getInStoreConversionEventTooltip = dt),
      (l.getLeadAdOnsiteCloIntegratedCpqlReductionStr = mt),
      (l.getLeadAdOnsiteCloNonIntegratedCpqlReductionStr = pt));
  },
  226,
);
