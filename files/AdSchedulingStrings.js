__d(
  "AdSchedulingStrings",
  ["fbt", "GeoBadge.react", "GeoLink.react", "gkx", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ "");
    function m(e) {
      return r("gkx")("13145")
        ? e
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "");
    }
    var p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ "");
    function y(e, t, n, r) {
      if (t == null && e == null) return r ? g : f;
      var o = h,
        a = h;
      return (
        e != null &&
          (o = s._(/*BTDS*/ "", [
            s._param("start_date", e == null ? void 0 : e.format("M j, Y")),
          ])),
        t != null &&
          (a = s._(/*BTDS*/ "", [
            s._param("end_date", t == null ? void 0 : t.format("M j, Y")),
          ])),
        e == null &&
          t != null &&
          (o = s._(/*BTDS*/ "", [
            s._param("start_date", n == null ? void 0 : n.format("M j, Y")),
          ])),
        s._(/*BTDS*/ "", [s._param("start_date", o), s._param("end_date", a)])
      );
    }
    y.displayName = y.name + " [from " + i.id + "]";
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
      D = s._(/*BTDS*/ "");
    function x(e, t) {
      return e
        ? s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              u.jsx("div", {
                className: "x1xmf6yo",
                children: s._(/*BTDS*/ "", [
                  s._implicitParam(
                    "=m1",
                    u.jsx(r("GeoLink.react"), {
                      onClick: t,
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ]),
              }),
            ),
          ])
        : s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m1",
              u.jsx("div", {
                className: "x1xmf6yo",
                children: s._(/*BTDS*/ "", [
                  s._implicitParam(
                    "=m1",
                    u.jsx(r("GeoLink.react"), {
                      onClick: t,
                      children: s._(/*BTDS*/ ""),
                    }),
                  ),
                ]),
              }),
            ),
          ]);
    }
    x.displayName = x.name + " [from " + i.id + "]";
    var $ = s._(/*BTDS*/ "");
    function P(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("preview text", t),
        s._implicitParam(
          "=m0",
          u.jsx(r("GeoBadge.react"), {
            label: "number of ads in the group",
            value: e,
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    P.displayName = P.name + " [from " + i.id + "]";
    function N(e) {
      return e
        .filter(function (e) {
          return e != null;
        })
        .map(function (e) {
          return s._(/*BTDS*/ "", [
            s._implicitParam(
              "=m0",
              u.jsx("div", {
                children: s._(/*BTDS*/ "", [s._param("ad name", e)]),
              }),
            ),
          ]);
        });
    }
    var M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ "");
    function O(e) {
      return s._(/*BTDS*/ "", [
        s._param("start/end date month day year", e.format("l, M j, Y")),
        s._param("start/end date time", e == null ? void 0 : e.format("g:ia")),
      ]);
    }
    O.displayName = O.name + " [from " + i.id + "]";
    var B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ "");
    function q(e) {
      return s._(/*BTDS*/ "", [
        s._param("end date", e == null ? void 0 : e.format("M j, Y")),
      ]);
    }
    q.displayName = q.name + " [from " + i.id + "]";
    function U(e, t) {
      return e
        ? s._(/*BTDS*/ "", [
            s._param("end date", t == null ? void 0 : t.format("M j, Y")),
          ])
        : s._(/*BTDS*/ "", [
            s._param("end date", t == null ? void 0 : t.format("M j, Y")),
          ]);
    }
    function V(e, t) {
      return e
        ? s._(/*BTDS*/ "", [
            s._param("end date", t == null ? void 0 : t.format("M j, Y")),
          ])
        : s._(/*BTDS*/ "", [
            s._param("end date", t == null ? void 0 : t.format("M j, Y")),
          ]);
    }
    var H = s._(/*BTDS*/ "");
    ((l.START_DATE_LABEL = c),
      (l.END_DATE_LABEL = d),
      (l.getAdsScheduleFieldDescription = m),
      (l.AD_SCHEDULE_SET_END_DATE_LABEL = p),
      (l.AD_SCHEDULE_REMOVE_SCHEDULE_BUTTON_LABEL = _),
      (l.getAdSchedulePreviewText = y),
      (l.AD_SCHEDULE_EDIT_START_DATE_CTA = C),
      (l.AD_SCHEDULE_EDIT_END_DATE_CTA = b),
      (l.AD_SCHEDULE_START_DATE_DISABLED_REASON = v),
      (l.AD_FLEX_SCHEDULE_WARNING_CARD_HEADER = S),
      (l.AD_FLEX_SCHEDULE_WARNING_CARD_CTA_LABEL = R),
      (l.AD_FLEX_SCHEDULE_WARNING_CARD_TEXT = L),
      (l.AD_FLEX_SCHEDULE_WARNING_CARD_TEXT_WITH_MATCH_CTA = E),
      (l.AD_FLEX_SCHEDULE_MATCH_CTA_LABEL = k),
      (l.AD_FLEX_SCHEDULE_MATCH_SUCCESS_TOAST = I),
      (l.AD_FLEX_BUDGET_SHARING_OFF_SUCCESS_TOAST = T),
      (l.AD_FLEX_BUDGET_SHARING_CHANGES_APPLIED_TOAST_VARIANT = D),
      (l.getAdScheduleCampaignStartOrEndDateEditWarning = x),
      (l.AD_SCHEDULE_EDIT_ALL_ADS_CHECKBOX_LABEL = $),
      (l.getAdScheduleBulkEditGroupHeader = P),
      (l.getAdNamesTooltipContent = N),
      (l.AD_SCHEDULE_SHOW_MORE_SCHEDULES_TEXT = M),
      (l.ONGOING_LABEL = w),
      (l.END_ON_LABEL = A),
      (l.END_DATE_SELECTOR_LABEL = F),
      (l.getAdScheduleReviewViewContent = O),
      (l.AD_SCHEDULE_STARTING_TOO_SOON_ERROR_MESSAGE = B),
      (l.AD_SCHEDULE_ENDING_TOO_SOON_ERROR_MESSAGE = W),
      (l.getAdScheduleStartTimeMustBeBeforeEndTimeError = q),
      (l.getAdScheduleStartTimeOutsideCampaignScheduleError = U),
      (l.getAdScheduleEndTimeOutsideCampaignScheduleError = V),
      (l.AD_SCHEDULE_DURATION_TOO_SHORT_ERROR_MESSAGE = H));
  },
  226,
);
