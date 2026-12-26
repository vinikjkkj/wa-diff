__d(
  "adsDraftCreateToastCardForPublishComplete",
  [
    "errorCode",
    "fbt",
    "AdsAccountStoreNew",
    "AdsCreativeFlexPushModelPublishUtils",
    "AdsDismissToastCardAction",
    "AdsDraftConstants",
    "AdsDraftDraftShowPublishDetailsDataAction",
    "AdsDraftPublishToastLoggingUtils",
    "AdsFragmentsUtils",
    "AdsLoginAs",
    "AdsPLRAlphaBetaCheckUtil",
    "AdsPLRLoggingUtil",
    "AdsPushModelStringConstants",
    "AdsRecommendationCTXHighValueSolutionsConstants",
    "AdsReportBuilderEntryPointEventSources",
    "FBLogger",
    "GeoBaseText.react",
    "GeoLink.react",
    "ODS",
    "adsDraftCreateToastCardForPublishEnd",
    "adsDraftGetLevelsWithCounts",
    "adsDraftObjectDeletedContent",
    "adsDraftObjectLevelName",
    "adsDraftObjectLevelWithCount",
    "adsDraftObjectPublishedContent",
    "adsDraftObjectUpdatedContent",
    "adsDraftSortLevel",
    "cr:13859",
    "cr:16210",
    "cr:242",
    "getErrorSafe",
    "gkx",
    "intlList",
    "isTruthy",
    "navigateToProductInsightsWithDefaultTab",
    "react",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c,
      d,
      m = c || (c = o("react")),
      p = r("requireDeferred")("AdsPreemptiveErrorTourFixErrors").__setRef(
        "adsDraftCreateToastCardForPublishComplete",
      ),
      _ = (e = n("cr:16210")) != null ? e : n("cr:13859"),
      f = String(1899005);
    function g(e) {
      return e.some(function (e) {
        return String(e.error_code) === f;
      });
    }
    function h(e, t, n) {
      try {
        var o;
        return (o = p.getModuleIfRequireable()) == null
          ? void 0
          : o.getPreemptiveErrorTourFixErrorsCallToAction(
              t,
              function () {
                return r("AdsDismissToastCardAction").dispatch(
                  { id: e },
                  {
                    line: "103",
                    module: "adsDraftCreateToastCardForPublishComplete.js",
                    moduleID: i.id,
                  },
                );
              },
              function () {
                return r("AdsDraftDraftShowPublishDetailsDataAction").dispatch(
                  { areAllDeleting: n },
                  {
                    line: "105",
                    module: "adsDraftCreateToastCardForPublishComplete.js",
                    moduleID: i.id,
                  },
                );
              },
            );
      } catch (e) {
        return (
          r("FBLogger")("ads")
            .catching(r("getErrorSafe")(e))
            .warn(
              "Failed to build the Fix errors button for the publish toast",
            ),
          null
        );
      }
    }
    function y() {
      var e = r("AdsAccountStoreNew").getSelectedAccount().getValue();
      (o("AdsPLRLoggingUtil").logPLREvent(function () {
        return {
          ad_account_id: e == null ? void 0 : e.account_id,
          event_severity: "info",
          event: "ui_plr_entry_point_in_ad_publish_toast_click",
        };
      }),
        r("navigateToProductInsightsWithDefaultTab")(
          e == null ? void 0 : e.account_id,
          {
            navState: { tool: "REPORTING", section: "PRODUCTS" },
            eventSource: r("AdsReportBuilderEntryPointEventSources")
              .CLICK_PRODUCT_INSIGHTS_LINK_IN_AD_PUBLISH_TOAST,
          },
          { newWindow: !0 },
        ));
    }
    function C(e) {
      if (!e) return 0;
      var t = 0;
      for (var n of e)
        if (n.values) {
          var r = n.values.find(function (e) {
            return e.field === "creative";
          });
          if (r) {
            var a = o(
              "AdsCreativeFlexPushModelPublishUtils",
            ).getPushMetadataIdsFromJSONString(r.new_value);
            if (a.length !== 0) {
              var i = o(
                "AdsCreativeFlexPushModelPublishUtils",
              ).getPushMetadataIdsFromJSONString(r.old_value);
              t += o(
                "AdsCreativeFlexPushModelPublishUtils",
              ).countNetNewPushMetadataIds(a, i);
            }
          }
        }
      return t;
    }
    function b(e) {
      return e
        ? e.some(function (e) {
            if (!e.values) return !1;
            var t = e.values.find(function (e) {
              return e.field === "creative";
            });
            if (!t) return !1;
            if (t.new_value && t.new_value !== "null")
              try {
                var n = JSON.parse(t.new_value);
                if (n.product_set_id != null) return !0;
              } catch (e) {}
            return !1;
          })
        : !1;
    }
    function v(e) {
      return b(e) || !e
        ? !1
        : e.some(function (e) {
            if (!e.values) return !1;
            var t = e.values.find(function (e) {
              return e.field === "creative";
            });
            if (!t) return !1;
            if (t.new_value && t.new_value !== "null")
              try {
                var n = JSON.parse(t.new_value),
                  r = n.destination_spec,
                  o = n.asset_feed_spec;
                if (r != null && o != null)
                  return (
                    r.destination_type === "WEBSITE_AND_SHOP" &&
                    !o.onsite_destinations
                  );
              } catch (e) {
                return !1;
              }
            return !1;
          });
    }
    function S(e, t, n, a, i, l, s, u, c, d, m) {
      var p = C(a),
        f = r("isTruthy")(c) || E(t, a, u),
        y = v(a) && r("gkx")("7496"),
        b = g(t),
        S = !1;
      if (t.length > 0) {
        var k = L(t, a);
        S = k.areAllDeleting;
      }
      var I = R(
          S && _ != null ? _.relabelCreativeTestingCampaignStatuses(t) : t,
          a,
          f,
          y,
          d,
          m,
          p,
          b,
        ),
        T =
          (I == null ? void 0 : I.cardType) === "error" && !b
            ? h(e, t, S)
            : null,
        D =
          I &&
          r("adsDraftCreateToastCardForPublishEnd")(
            babelHelpers.extends(
              { id: e, canDismiss: !0, shouldFailInteraction: i },
              I,
            ),
            l,
            f,
            S,
            b,
            T,
          );
      return (
        o("AdsDraftPublishToastLoggingUtils").logPublishToastImpression(
          n,
          t,
          D,
        ),
        D
      );
    }
    function R(e, t, a, i, l, s, c, d) {
      var p = l != null ? l : {},
        _ = p.recommendationType,
        f = _ === "ctx_hvs",
        g = b(t),
        h = r("adsDraftGetLevelsWithCounts")(e),
        y = Object.keys(h).sort(r("adsDraftSortLevel")),
        C = y.filter(function (e) {
          return h[e].error;
        }),
        v = y.filter(function (e) {
          return h[e].success;
        });
      if (C.length > 0) {
        var S = C.map(function (e) {
            return r("adsDraftObjectLevelWithCount")(e, h[e].error);
          }),
          R,
          E;
        if (v.length > 0) {
          var k = C.map(function (e) {
            return h[e].error;
          }).reduce(function (e, t) {
            return t + e;
          }, 0);
          ((R = u._(/*BTDS*/ "")),
            (E = u._(/*BTDS*/ "", [
              u._plural(k),
              u._param(
                "List of items with their error count",
                r("intlList")(S),
              ),
            ])));
        } else if (d) ((R = u._(/*BTDS*/ "")), (E = u._(/*BTDS*/ "")));
        else if (t) {
          var I = L(e, t);
          ((R = T(I, f)), (E = D(I, S, f)));
        } else
          ((R = o("AdsDraftConstants").NO_CHANGES_APPLIED_HEADER),
            (E = u._(/*BTDS*/ "")));
        if (
          !d &&
          o("AdsLoginAs").isEmployeeContingentOrUsingLoginAs() &&
          n("cr:242")
        ) {
          var P = m.jsx(
            n("cr:242")
              .AdsManagerPublishingToastCardGuidedInvestigationComponent,
            { fragmentStatuses: e, graphApiError: s },
          );
          E = u._(/*BTDS*/ "", [
            u._param("Render different types of bodyText", E),
            u._param("newLine", m.jsx("div", {})),
            u._param("Publishing error guided investigation instance", P),
          ]);
        }
        return { cardType: "error", header: R, bodyText: E };
      } else if (v.length > 0) {
        var N = L(e, t, c),
          M = v.map(function (e) {
            return r("adsDraftObjectLevelWithCount")(e, h[e].success);
          }),
          A = 7e3;
        return r("isTruthy")(i)
          ? {
              cardType: "success",
              dismissTimer: A,
              header: x(N, !1),
              bodyText: O(),
            }
          : r("isTruthy")(a)
            ? {
                cardType: "success",
                dismissTimer: A,
                header: w(N),
                bodyText: F(),
              }
            : {
                cardType: "success",
                dismissTimer: A,
                header: x(N, f),
                bodyText: $(N, M, f, g, c),
              };
      }
      return null;
    }
    function L(e, t, n) {
      n === void 0 && (n = 0);
      var r = e.length + n,
        a = n > 0;
      return {
        isSingleItem: r === 1,
        isMultipleItems: r > 1,
        itemCount: e.length,
        areAllCreatingNew:
          !a &&
          e.every(function (e) {
            var t = e.action;
            return t === "add";
          }),
        areAllDeleting: !a && k(e, t),
        areAllEditing: I(e, t),
        level: o("AdsFragmentsUtils").getAdObjectLevel(e[0]),
      };
    }
    function E(e, t, n) {
      if (!r("isTruthy")(t) || !r("isTruthy")(n)) return !1;
      var o = e.some(function (e) {
        return e.ad_object_type === "ad";
      });
      if (!o) return !1;
      var a = t.reduce(function (e, t) {
        var n, o;
        if (e) return e;
        var a = t.values
          ? (n = t.values.find(function (e) {
              var t = e.field;
              return t === "promoted_object";
            })) == null
            ? void 0
            : n.new_value
          : null;
        if (!r("isTruthy")(a)) return !1;
        var i = JSON.parse(a);
        return r("isTruthy")(
          i == null ||
            (o = i.omnichannel_object) == null ||
            (o = o.onsite) == null ||
            (o = o.at(0)) == null
            ? void 0
            : o.onboarding_state,
        );
      }, !1);
      return a;
    }
    function k(e, t) {
      return t != null
        ? o("AdsFragmentsUtils").areAllDeleting(t)
        : e.every(function (e) {
            var t = e.action;
            return t === "archive" || t === "delete";
          });
    }
    function I(e, t) {
      return t != null
        ? o("AdsFragmentsUtils").areAllEditing(t)
        : e.every(function (e) {
            var t = e.action;
            return t === "modify";
          });
    }
    function T(e, t) {
      var n = e.areAllCreatingNew,
        a = e.areAllDeleting,
        i = e.areAllEditing,
        l = e.isMultipleItems,
        s = e.isSingleItem,
        c = e.level;
      return t
        ? u._(/*BTDS*/ "")
        : s && n
          ? u._(/*BTDS*/ "", [
              u._param("ad_object_level", r("adsDraftObjectLevelName")(c)),
            ])
          : l && n
            ? u._(/*BTDS*/ "")
            : s && a
              ? u._(/*BTDS*/ "", [
                  u._param("ad_object_level", r("adsDraftObjectLevelName")(c)),
                ])
              : l && a
                ? u._(/*BTDS*/ "")
                : s && i
                  ? u._(/*BTDS*/ "", [
                      u._param(
                        "ad_object_level",
                        r("adsDraftObjectLevelName")(c),
                      ),
                    ])
                  : l && i
                    ? u._(/*BTDS*/ "")
                    : o("AdsDraftConstants").NO_CHANGES_APPLIED_HEADER;
    }
    function D(e, t, n) {
      var o = e.areAllCreatingNew,
        a = e.areAllDeleting,
        i = e.areAllEditing,
        l = e.isMultipleItems;
      return n
        ? u._(/*BTDS*/ "")
        : l && o
          ? u._(/*BTDS*/ "", [
              u._param(
                "List of successfully published items with counts",
                r("intlList")(t),
              ),
            ])
          : l && a
            ? u._(/*BTDS*/ "", [
                u._param(
                  "List of successfully published items with counts",
                  r("intlList")(t),
                ),
              ])
            : l && i
              ? u._(/*BTDS*/ "", [
                  u._param(
                    "List of successfully published items with counts",
                    r("intlList")(t),
                  ),
                ])
              : u._(/*BTDS*/ "");
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x(e, t) {
      var n = e.areAllCreatingNew,
        a = e.areAllDeleting,
        i = e.areAllEditing,
        l = e.isMultipleItems,
        s = e.isSingleItem,
        c = e.level;
      return t
        ? o("AdsRecommendationCTXHighValueSolutionsConstants")
            .CTXHVSPublishToastCardHeader
        : s && n
          ? r("adsDraftObjectPublishedContent")(c)
          : l && n
            ? u._(/*BTDS*/ "")
            : s && a
              ? r("adsDraftObjectDeletedContent")(c)
              : l && a
                ? u._(/*BTDS*/ "")
                : s && i
                  ? r("adsDraftObjectUpdatedContent")(c)
                  : l && i
                    ? u._(/*BTDS*/ "")
                    : u._(/*BTDS*/ "");
    }
    x.displayName = x.name + " [from " + i.id + "]";
    function $(e, t, n, r, a) {
      if (n) return P(t);
      var i = N(e, t, r);
      return a != null && a > 0
        ? o("AdsPushModelStringConstants").getPushModelPublishSuccessBody(i, a)
        : i;
    }
    function P(e) {
      return u._(/*BTDS*/ "", [
        u._param(
          "List of successfully published items with counts",
          r("intlList")(e),
        ),
      ]);
    }
    P.displayName = P.name + " [from " + i.id + "]";
    function N(e, t, n) {
      var a = e.areAllCreatingNew,
        i = e.areAllDeleting,
        l = e.areAllEditing,
        s = e.itemCount;
      if (a)
        if (
          ((d || (d = o("ODS"))).bumpEntityKey(
            68,
            "new_ads_publish_success",
            n === !0 ? "dynamic_ad" : "non_dynamic_ad",
          ),
          n === !0 &&
            o(
              "AdsPLRAlphaBetaCheckUtil",
            ).isAllowedForPlrWithAlphaBetaCheckWithExposure(
              "adsDraftCreateToastCardForPublishComplete",
            ))
        ) {
          (d || (d = o("ODS"))).bumpEntityKey(
            68,
            "new_ads_publish_success_plr_alpha_plus",
            n === !0 ? "dynamic_ad" : "non_dynamic_ad",
          );
          var c = r("AdsAccountStoreNew").getSelectedAccount().getValue();
          return (
            o("AdsPLRLoggingUtil").logPLREvent(function () {
              return {
                ad_account_id: c == null ? void 0 : c.account_id,
                event_severity: "info",
                event: "ui_plr_entry_point_in_ad_publish_toast_show",
              };
            }),
            u._(/*BTDS*/ "", [
              u._plural(s),
              u._param(
                "List of successfully published items with counts",
                r("intlList")(t),
              ),
              u._param(
                "product insights link",
                m.jsx(r("GeoLink.react"), {
                  onClick: y,
                  children: "Product insights",
                }),
              ),
            ])
          );
        } else
          return u._(/*BTDS*/ "", [
            u._plural(s),
            u._param(
              "List of successfully published items with counts",
              r("intlList")(t),
            ),
          ]);
      else {
        if (i)
          return u._(/*BTDS*/ "", [
            u._plural(s),
            u._param(
              "List of successfully published items with counts",
              r("intlList")(t),
            ),
          ]);
        if (l)
          return u._(/*BTDS*/ "", [
            u._plural(s),
            u._param(
              "List of successfully published items with counts",
              r("intlList")(t),
            ),
          ]);
      }
      return u._(/*BTDS*/ "", [
        u._plural(s),
        u._param("Successfully published item", r("intlList")(t)),
      ]);
    }
    N.displayName = N.name + " [from " + i.id + "]";
    function M() {
      return u._(/*BTDS*/ "");
    }
    M.displayName = M.name + " [from " + i.id + "]";
    function w(e) {
      var t = e.itemCount;
      return u._(/*BTDS*/ "", [u._plural(t)]);
    }
    w.displayName = w.name + " [from " + i.id + "]";
    function A(e, t) {
      var n = e.itemCount,
        o;
      return (
        (o = u._plural(n)),
        u._(/*BTDS*/ "", [
          o,
          u._param(
            "List of successfully published items with counts",
            r("intlList")(t),
          ),
          u._implicitParam(
            "=m5",
            m.jsx(r("GeoBaseText.react"), {
              color: "value",
              size: "value",
              weight: "bold",
              children: u._(/*BTDS*/ "", [o]),
            }),
          ),
        ])
      );
    }
    A.displayName = A.name + " [from " + i.id + "]";
    function F() {
      return u._(/*BTDS*/ "");
    }
    F.displayName = F.name + " [from " + i.id + "]";
    function O() {
      return u._(/*BTDS*/ "");
    }
    ((O.displayName = O.name + " [from " + i.id + "]"), (l.default = S));
  },
  226,
);
