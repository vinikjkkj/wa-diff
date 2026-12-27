__d(
  "AdsEventsManagerDiagnosticsAssets",
  [
    "fbt",
    "invariant",
    "GeoLink.react",
    "GeoTooltip.react",
    "SignalsDiagnosticsUIActionEnum",
    "meta-brand-caret-down-outline-16",
    "meta-brand-clock-outline-16",
    "meta-brand-code-outline-24",
    "meta-brand-exclamation-triangle-outline-16",
    "meta-brand-shallow-v-rectangle-outline-24",
    "meta-brand-two-hands-shake-outline-24",
    "meta-brand-two-intersecting-squares-outline-16",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = "__no_event_name",
      m = "multiple_events",
      p = "__missing_event",
      _ = 3;
    function f() {
      return c.jsx(r("GeoLink.react"), {
        href: "https://www.facebook.com/business/help/metrics-labeling",
        target: "_blank",
        children: s._(/*BTDS*/ ""),
      });
    }
    f.displayName = f.name + " [from " + i.id + "]";
    var g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ "");
    function y() {
      var e = c.jsx(r("GeoTooltip.react"), {
        content: s._(/*BTDS*/ "", [s._param("estimated_metric", f())]),
      });
      return s._(/*BTDS*/ "", [s._param("affected_adsets_tooltip", e)]);
    }
    function C() {
      var e = c.jsx(r("GeoTooltip.react"), { content: s._(/*BTDS*/ "") });
      return s._(/*BTDS*/ "", [
        s._param("since_first_detected_days_tooltip", e),
      ]);
    }
    var b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ "");
    function I() {
      return s._(/*BTDS*/ "");
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T(e) {
      return e === "ACTIVE"
        ? s._(/*BTDS*/ "")
        : e === "IGNORED"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function D(e) {
      var t = c.jsx(r("GeoTooltip.react"), {
        content: s._(/*BTDS*/ "", [s._param("estimated_metric", f())]),
      });
      return e == null || e === d || e === m
        ? s._(/*BTDS*/ "", [s._param("affected_event_tooltip", t)])
        : s._(/*BTDS*/ "", [
            s._param("event_name", e),
            s._param("affected_event_tooltip", t),
          ]);
    }
    function x() {
      var e = c.jsx(r("GeoTooltip.react"), {
        content: s._(/*BTDS*/ "", [s._param("estimated_metric", f())]),
      });
      return s._(/*BTDS*/ "", [s._param("affected_event_tooltip", e)]);
    }
    function $(e) {
      switch (e) {
        case "suppress":
          return s._(/*BTDS*/ "");
        case "expose":
          return s._(/*BTDS*/ "");
        case r("SignalsDiagnosticsUIActionEnum").OPEN_SEND_EMAIL_MODAL:
          return s._(/*BTDS*/ "");
        default:
          u(0, 22448, e);
      }
    }
    function P(e, t) {
      switch (e) {
        case "ACTIVE":
          return t > 0
            ? s._(/*BTDS*/ "", [s._param("count", t)])
            : s._(/*BTDS*/ "");
        case "INACTIVE":
          return s._(/*BTDS*/ "");
        case "IGNORED":
          return s._(/*BTDS*/ "");
      }
      u(0, 22503, e);
    }
    function N(e) {
      return s._(/*BTDS*/ "", [s._plural(e)]);
    }
    var M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ "");
    function U(e) {
      return e === "ACTIVE"
        ? { subTitle: s._(/*BTDS*/ ""), title: s._(/*BTDS*/ "") }
        : e === "IGNORED"
          ? { subTitle: s._(/*BTDS*/ ""), title: s._(/*BTDS*/ "") }
          : { subTitle: s._(/*BTDS*/ ""), title: s._(/*BTDS*/ "") };
    }
    var V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ ""),
      z = s._(/*BTDS*/ ""),
      j = s._(/*BTDS*/ ""),
      K = s._(/*BTDS*/ ""),
      Q = s._(/*BTDS*/ ""),
      X = s._(/*BTDS*/ ""),
      Y = s._(/*BTDS*/ ""),
      J = s._(/*BTDS*/ ""),
      Z = s._(/*BTDS*/ ""),
      ee = s._(/*BTDS*/ ""),
      te = s._(/*BTDS*/ ""),
      ne = s._(/*BTDS*/ ""),
      re = s._(/*BTDS*/ ""),
      oe = s._(/*BTDS*/ ""),
      ae = s._(/*BTDS*/ ""),
      ie = s._(/*BTDS*/ ""),
      le = s._(/*BTDS*/ ""),
      se = s._(/*BTDS*/ ""),
      ue = s._(/*BTDS*/ ""),
      ce =
        'https://teams.microsoft.com/l/chat/0/0?users=""&topicName=""&message=',
      de = s._(/*BTDS*/ ""),
      me = s._(/*BTDS*/ ""),
      pe = s._(/*BTDS*/ ""),
      _e = s._(/*BTDS*/ ""),
      fe = s._(/*BTDS*/ ""),
      ge = "slack://open",
      he = s._(/*BTDS*/ ""),
      ye = s._(/*BTDS*/ ""),
      Ce = s._(/*BTDS*/ "");
    ((l.NO_EVENT_NAME = d),
      (l.MULTIPLE_EVENT_NAMES = m),
      (l.MISSING_EVENT = p),
      (l.MAX_EVENT_NAMES_NUM = _),
      (l.COPY_ICON = o(
        "meta-brand-two-intersecting-squares-outline-16",
      ).metaBrandTwoIntersectingSquaresOutline16),
      (l.PRIMARY_CHEVRON_DOWN_ICON = o(
        "meta-brand-caret-down-outline-16",
      ).metaBrandCaretDownOutline16),
      (l.ENVELOPE_ICON = o(
        "meta-brand-shallow-v-rectangle-outline-24",
      ).metaBrandShallowVRectangleOutline24),
      (l.CODE_ICON = o("meta-brand-code-outline-24").metaBrandCodeOutline24),
      (l.SPONSORED_ICON = o(
        "meta-brand-two-hands-shake-outline-24",
      ).metaBrandTwoHandsShakeSponsoredOutline24),
      (l.ERROR_ICON = o(
        "meta-brand-exclamation-triangle-outline-16",
      ).metaBrandExclamationTriangleCautionTriangleOutline16),
      (l.WARNING_ICON = o(
        "meta-brand-exclamation-triangle-outline-16",
      ).metaBrandExclamationTriangleCautionTriangleOutline16),
      (l.INACTIVE_ICON = o(
        "meta-brand-clock-outline-16",
      ).metaBrandClockOutline16),
      (l.ALL_LABEL = g),
      (l.DEFAULT_EVENT_NAME = h),
      (l.getAffectedCampaignsLabel = y),
      (l.getSinceFirstDetectedLabel = C),
      (l.SINCE_LAST_DETECTED_LABEL = b),
      (l.QUICK_FIX_TITLE = v),
      (l.VERFICATION_TITLE_LABEL = S),
      (l.SOLUTION_TITLE_LABEL_FOR_EXTENDED_VALUE_DIAGNOSTICS = R),
      (l.SOLUTION_TITLE_LABEL = L),
      (l.MARK_AS_RESOLVED_LABEL = E),
      (l.AFFECTED_TIME_METRIC_LABEL = k),
      (l.getMarkAsResolvedText = I),
      (l.getNoErrorTabLabel = T),
      (l.getLabelForAffectedEventsMetric = D),
      (l.getLabelForAffectedCustomAttributionEventsMetric = x),
      (l.getActionLabel = $),
      (l.getTabLabel = P),
      (l.getAffectedURLSubTitle = N),
      (l.REVIEW_SOLUTION_LABEL = M),
      (l.VIEW_DETAILS_LABEL = w),
      (l.VIEW_INSTRUCTIONS_LABEL = A),
      (l.MARKED_AS_RESOLVED_LABEL = F),
      (l.MARKED_AS_RESOLVED_TOOLTIP = O),
      (l.NO_LONGER_DETECTED_LABEL = B),
      (l.NO_LONGER_DETECTED_TOOLTIP = W),
      (l.NO_EDIT_PERMISSION_TOOLTIP = q),
      (l.getTabTitle = U),
      (l.AFFECTED_EVENT_NAMES_LABEL = V),
      (l.VIEW_ALL_EVENTS_LABEL = H),
      (l.EVENT_NAMES_MODAL_BUTTON_LABEL = G),
      (l.EVENTS_MANAGER_DIAGNOSTICS_SOLUTION_MODAL_DONE_BUTTON_LABEL = z),
      (l.VIEW_REPORT_LABEL = j),
      (l.GO_TO_ADS_MANAGER_LABEL = K),
      (l.GO_TO_TEST_EVENTS_LABEL = Q),
      (l.GO_TO_PAYLOAD_HELPER_LABEL = X),
      (l.CONFIGURE_FUNNEL_LABEL = Y),
      (l.SHARE_LABEL = J),
      (l.CAPI_SHARE_LABEL = Z),
      (l.SEND_EMAIL_LABEL = ee),
      (l.TAKE_SCREENSHOT_LABEL = te),
      (l.EXTERNAL_MESSAGE_LABEL = ne),
      (l.SLACK_LABEL = re),
      (l.MICROSOFT_TEAMS_LABEL = oe),
      (l.DOWNLOAD_LABEL = ae),
      (l.SCREENSHOT_DESCRIPTION = ie),
      (l.SCREENSHOT_HEADER = le),
      (l.CAPI_SCREENSHOT_HEADER = se),
      (l.TEAMS_TOAST_DESCRIPTION = ue),
      (l.TEAMS_DEEP_LINK_URL = ce),
      (l.OPEN_TEAMS_LABEL = de),
      (l.SLACK_TOAST_HEADER = me),
      (l.CAPI_SLACK_TOAST_HEADER = pe),
      (l.SLACK_TOAST_DESCRIPTION = _e),
      (l.OPEN_SLACK_LABEL = fe),
      (l.SLACK_DEEP_LINK_URL = ge),
      (l.COPY_LABEL = he),
      (l.COPY_DIAGNOSTIC_HEADER = ye),
      (l.CAPI_COPY_MESSAGE_HEADER = Ce));
  },
  226,
);
