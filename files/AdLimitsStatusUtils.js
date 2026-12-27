__d(
  "AdLimitsStatusUtils",
  [
    "errorCode",
    "errorDesc",
    "fbt",
    "AdLimitsAdLimitStatusEnum",
    "AdLimitsAdsManagerLoggingUtils",
    "AdLimitsAllocToolConstants",
    "AdLimitsButtonStrings",
    "AdLimitsErrorCardStrings",
    "AdsAPIAdgroupPaths",
    "AdsAdLimitsRedirectionUtils",
    "AdsEditingAdgroupEditorContext",
    "AdsError",
    "AdsLearnMore.react",
    "AdsLimitsNoticePluginResolver",
    "AdsLimitsNoticePluginType",
    "AdsStackedErrorsCardUtils",
    "DateTime",
    "isTruthy",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e,
      d = e || (e = o("react")),
      m = c._(/*BTDS*/ ""),
      p = function () {
        return d.jsx(r("AdsLearnMore.react"), {
          cmsID: "766697140509126",
          label: c._(/*BTDS*/ ""),
        });
      },
      _ = [
        r("AdLimitsAdLimitStatusEnum").AT_LIMIT,
        r("AdLimitsAdLimitStatusEnum").ABOVE,
      ],
      f = [
        r("AdLimitsAdLimitStatusEnum").APPROACHING,
        r("AdLimitsAdLimitStatusEnum").AT_LIMIT,
        r("AdLimitsAdLimitStatusEnum").ABOVE,
      ],
      g = -1,
      h = -1;
    function y(e) {
      var t = e.accountID,
        n = e.pageIDs,
        a = n || [],
        i = a.map(function (e) {
          return "above";
        }),
        l = r("AdsEditingAdgroupEditorContext").hostID,
        s = {
          accountID: t,
          clickedButton: "review_ad_volume",
          eventName: "click",
          pageIDs: a,
          checkResults: i,
          component: "error_guidance_card",
          hostID: l,
        };
      o("AdLimitsAdsManagerLoggingUtils").log(s);
      var u = a.length > 0 ? a[0] : null;
      o("AdsAdLimitsRedirectionUtils").openAccountOverview(t, u);
    }
    function C(e) {
      return _.includes(e);
    }
    function b(e) {
      return f.includes(e);
    }
    function v(e) {
      var t,
        n,
        r = S(
          (t = e.scopeVolume) != null ? t : h,
          (n = e.scopeLimit) != null ? n : g,
        ),
        o = S(e.pageVolume, e.pageLimit);
      ((e.pageLimitStatus = o), (e.scopeLimitStatus = r), (e.level = R(r, o)));
    }
    function S(e, t) {
      return t < 0
        ? r("AdLimitsAdLimitStatusEnum").BELOW
        : e > t
          ? r("AdLimitsAdLimitStatusEnum").ABOVE
          : e === t
            ? r("AdLimitsAdLimitStatusEnum").AT_LIMIT
            : e >= t * o("AdLimitsAllocToolConstants").APPROACHING_LIMIT
              ? r("AdLimitsAdLimitStatusEnum").APPROACHING
              : r("AdLimitsAdLimitStatusEnum").BELOW;
    }
    function R(e, t) {
      var n = Array.from(r("AdLimitsAdLimitStatusEnum").members()),
        o = n.indexOf(e),
        a = n.indexOf(t);
      return a > o ? t : e;
    }
    function L(e, t) {
      var n = Array.from(r("AdLimitsAdLimitStatusEnum").members()),
        a = n.indexOf(e),
        i = n.indexOf(t);
      return i === a
        ? o("AdsLimitsNoticePluginType").AdsLimitsScopeLevel.PAGE
        : a > i
          ? o("AdsLimitsNoticePluginType").AdsLimitsScopeLevel.ACCOUNT
          : o("AdsLimitsNoticePluginType").AdsLimitsScopeLevel.PAGE;
    }
    var E = r("AdsError").createError(3253001, m, {
      level: r("AdsError").Level.WARN,
      customCTA: y,
      customCTAType: o("AdsStackedErrorsCardUtils").AdsErrorCustomCTAType.LINK,
      helpCenterID: "661294713344948",
    });
    function k(e) {
      return r("isTruthy")(e.isSinglePage) && e.adAccount != null
        ? {
            level: r("AdsError").Level.WARN,
            path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.PAGE_ID,
            cta: o("AdLimitsButtonStrings").VIEW_PAGE_SELECTION,
            helpCenterID: "661294713344948",
          }
        : {
            level: r("AdsError").Level.WARN,
            path: r("AdsAPIAdgroupPaths").CREATIVE.OBJECT_STORY_SPEC.PAGE_ID,
            cta: o("AdLimitsButtonStrings").MANAGE_AD_VOLUME,
            customCTA: y,
            customCTAType: o("AdsStackedErrorsCardUtils").AdsErrorCustomCTAType
              .LINK,
            helpCenterID: "661294713344948",
          };
    }
    function I(e) {
      return r("AdsError").createError(
        3253001,
        o("AdLimitsErrorCardStrings").errorCardOverLimit(e),
        k(e),
      );
    }
    var T = r("AdsError").createError(
      3253002,
      u._(function (e, t) {
        return e._(/*BTDS*/ "");
      }, {}),
      { level: r("AdsError").Level.RECOMMEND },
    );
    function D() {
      var e = p();
      return c._(/*BTDS*/ "", [c._param("Learn More link", e)]);
    }
    D.displayName = D.name + " [from " + i.id + "]";
    var x = r("AdsError").createError(3253001, D(), {
      level: r("AdsError").Level.WARN,
      cta: o("AdLimitsButtonStrings").MANAGE_AD_VOLUME,
      customCTA: y,
      customCTAType: o("AdsStackedErrorsCardUtils").AdsErrorCustomCTAType.LINK,
      helpCenterID: "661294713344948",
    });
    function $(e) {
      return e.map(function (e) {
        return e.key.valueOf() === 3253001 ? x : e;
      });
    }
    function P(e, t) {
      return e
        .filter(function (e) {
          return !t.some(function (t) {
            return t.key === e.key;
          });
        })
        .concat(t);
    }
    function N(e) {
      return e.toLocaleString();
    }
    function M(e) {
      var t, n;
      if (!C(e.level)) return g;
      var o = C(
        (t = e.pageLimitStatus) != null
          ? t
          : r("AdLimitsAdLimitStatusEnum").BELOW,
      );
      return o ? e.pageLimit : (n = e.scopeLimit) != null ? n : g;
    }
    function w(e) {
      return e === r("AdsError").Level.WARN ? "error" : "warning";
    }
    function A(e) {
      return e.mapValue(function (e) {
        if (b(e.level)) {
          var t,
            n,
            o,
            a = L(
              (t = e.scopeLimitStatus) != null
                ? t
                : r("AdLimitsAdLimitStatusEnum").BELOW,
              (n = e.pageLimitStatus) != null
                ? n
                : r("AdLimitsAdLimitStatusEnum").BELOW,
            ),
            i = F(e, a);
          if (i == null) return e;
          var l = r("AdsLimitsNoticePluginResolver").resolve({
            scope: a,
            level: i,
            isAdmin: (o = e.isAdmin) != null ? o : !1,
          });
          if (l != null)
            return (
              (e.plugin = babelHelpers.extends({}, l, {
                pageID: e.pageID,
                pageName: e.pageName,
              })),
              e
            );
        }
        return e;
      });
    }
    function F(e, t) {
      return t === o("AdsLimitsNoticePluginType").AdsLimitsScopeLevel.ACCOUNT &&
        e.scopeLimit === 0
        ? "AD_LIMIT_IS_ZERO"
        : O(e.level);
    }
    function O(e) {
      switch (e) {
        case r("AdLimitsAdLimitStatusEnum").AT_LIMIT:
        case r("AdLimitsAdLimitStatusEnum").ABOVE:
          return "AD_LIMIT_REACHED";
        case r("AdLimitsAdLimitStatusEnum").APPROACHING:
          return "NEAR_AD_LIMIT";
        case r("AdLimitsAdLimitStatusEnum").BELOW:
          return null;
      }
    }
    function B(e) {
      return e === "NEAR_AD_LIMIT" ? 3253002 : 3253001;
    }
    function W(e, t) {
      if (!e.hasValueWithoutError()) return null;
      var n = e.getValueEnforcing().date;
      return n != null ? r("DateTime").create(n, t).format("F d, Y") : null;
    }
    ((l.adLimitLearnMoreLink = p),
      (l.REACHED_LIMIT_STATUSES = _),
      (l.isAtOrAboveLimitStatus = C),
      (l.isAtRiskStatus = b),
      (l.computeAndUpdateLimitStatus = v),
      (l.overAdLimitError = E),
      (l.overAdLimitParamError = I),
      (l.nearAdLimitError = T),
      (l.overrideAdLimitsDeliveryIssueError = $),
      (l.mergeIssuesInfoWithAdLimitsErrors = P),
      (l.formatLimit = N),
      (l.getProblematicLimit = M),
      (l.getAdLimitsStatusFromAdsError = w),
      (l.setPluginInEnforcementDataLoadObject = A),
      (l.getErrorCodeFromPermissionStatus = B),
      (l.getLastDeliveryDateForAdLimitLoadObject = W));
  },
  226,
);
