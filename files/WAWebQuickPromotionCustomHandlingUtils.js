__d(
  "WAWebQuickPromotionCustomHandlingUtils",
  [
    "WALogger",
    "WAWebActiveAccountInfoContext.react",
    "WAWebActiveSubscriptionProductTypes",
    "WAWebApi",
    "WAWebApiParse",
    "WAWebBannerEventWamEvent",
    "WAWebBizAiHubDeeplinkScheme",
    "WAWebBizAiMetaOneDialogRequestStore",
    "WAWebBizBroadcastDeviceCapabilityCommon",
    "WAWebBizBroadcastNewBroadcastFlowLoadable",
    "WAWebBizNativeAdsEntryPointUtils",
    "WAWebBizNativeAdsWamLogger",
    "WAWebBizToolsFlowLoadable",
    "WAWebBizToolsFlowSteps",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebCTWAConstants",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebExecApiCmd",
    "WAWebExternalLink.react",
    "WAWebInsetPanesGatingUtils",
    "WAWebKeyboardTabUtils",
    "WAWebMAIBAPrimaryRedirectPopupLoadable",
    "WAWebMetaOneEntryPointLogger",
    "WAWebMetaOneGating",
    "WAWebMetaOneMobileHandoffUtils",
    "WAWebMobilePlatforms",
    "WAWebNavBarTypes",
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumBannerOperations",
    "WAWebWamEnumBusinessToolsEntryPointType",
    "WAWebWamEnumEntryPoint",
    "WAWebWamEnumSmbFeatureNameEnum",
    "WAWebWamEnumSurfaceType",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = u || (u = o("react"));
    function d(e) {
      var t,
        n,
        r = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
      if (r != null && r.startsWith("https://"))
        return {
          type: "universalLink",
          onPrimaryClick: function () {
            o("WAWebExternalLink.react").openExternalLink(r);
          },
        };
      if (r == null) {
        var a = (n = e.data.primaryAction) == null ? void 0 : n.universalLink;
        if (a != null)
          return {
            type: "universalLink",
            onPrimaryClick: function () {
              o("WAWebExternalLink.react").openExternalLink(a);
            },
          };
      }
    }
    function m(e) {
      var t,
        n = e.surfaceId;
      if (
        !(
          n !== o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP &&
          n !== o("WAWebCTWAConstants").QP_SURFACE_BUSINESS_HOME_TOP_CARD
        )
      ) {
        var a = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
        if (a != null) {
          var i = o("WAWebApiParse").parseAPICmd(a);
          if (i.resultType === "ADVERTISE") {
            var l = function (t) {
              new (o("WAWebBannerEventWamEvent").BannerEventWamEvent)({
                bannerType: o(
                  "WAWebBizNativeAdsEntryPointUtils",
                ).getBannerTypeFromSurfaceId(n),
                bannerOperation: t,
                bannerId: i.data.campaignId,
              }).commit();
            };
            return {
              type: "adCreateBanner",
              onPrimaryClick: function () {
                (i.resultType,
                  r("WAWebExecApiCmd")({ cmdData: i, isExternal: !1 }),
                  l(o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.CLICK));
              },
              onImpression: function () {
                var e = o(
                  "WAWebActiveAccountInfoContext.react",
                ).getActiveAccountInfo();
                (e != null &&
                  o("WAWebBizNativeAdsWamLogger").logAdCreationImpression(
                    o(
                      "WAWebBizNativeAdsEntryPointUtils",
                    ).getLwiEntryPointFromSurfaceId(n),
                    e !== "not-linked" && e.hasFacebookPage,
                  ),
                  l(o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.SHOWN));
              },
              onDismiss: function () {
                l(o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.DISMISS);
              },
            };
          }
        }
      }
    }
    function p(e) {
      var t,
        n = e.surfaceId;
      if (n === o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP) {
        var a = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
        if (a != null) {
          var i = o("WAWebApiParse").parseAPICmd(a);
          if ((i.resultType, i.resultType === "MANAGE_ADS"))
            return {
              type: "manageAdsBanner",
              onPrimaryClick: function () {
                r("WAWebExecApiCmd")({ cmdData: i, isExternal: !1 });
              },
            };
        }
      }
    }
    function _(e) {
      var t,
        n = e.surfaceId;
      if (n === o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP) {
        var a = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
        if (a != null) {
          var i = o("WAWebApiParse").parseAPICmd(a);
          if ((i.resultType, i.resultType === "OPEN_CATALOG"))
            return {
              type: "openCatalogBanner",
              onPrimaryClick: function () {
                (r("WAWebExecApiCmd")({ cmdData: i, isExternal: !1 }),
                  k(
                    n,
                    i.data.campaignId,
                    o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.CLICK,
                  ));
              },
              onImpression: function () {
                k(
                  n,
                  i.data.campaignId,
                  o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.SHOWN,
                );
              },
              onDismiss: function () {
                k(
                  n,
                  i.data.campaignId,
                  o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.DISMISS,
                );
              },
            };
        }
      }
    }
    function f(e) {
      var t,
        n = e.surfaceId;
      if (n === o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP) {
        var a = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
        if (a != null) {
          var i = o("WAWebApiParse").parseAPICmd(a);
          if (i.resultType === "BRAZIL_PAYMENTS")
            return {
              type: "paymentsBanner",
              onPrimaryClick: function () {
                (i.data.subType ===
                o("WAWebApi").BrazilPaymentResultSubtype.PIX_ONBOARDING
                  ? r("WAWebExecApiCmd")({ cmdData: i, isExternal: !1 })
                  : o("WAWebExternalLink.react").openExternalLink(a),
                  k(
                    n,
                    i.data.campaignId,
                    o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.CLICK,
                  ));
              },
              onImpression: function () {
                k(
                  n,
                  i.data.campaignId,
                  o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.SHOWN,
                );
              },
              onDismiss: function () {
                k(
                  n,
                  i.data.campaignId,
                  o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.DISMISS,
                );
              },
            };
        }
      }
    }
    function g(e) {
      var t,
        n = e.surfaceId;
      if (n === o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP) {
        var a = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
        if (a != null) {
          var i = o("WAWebApiParse").parseAPICmd(a);
          if (i.resultType === "BIZ_BROADCAST_AUDIENCE_MODAL")
            return {
              type: "bizBroadcastAudienceModal",
              onPrimaryClick: function () {
                r("WAWebExecApiCmd")({ cmdData: i, isExternal: !1 });
              },
            };
        }
      }
    }
    function h(e) {
      var t,
        n = e.surfaceId;
      if (
        !(
          n !== o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP &&
          n !== o("WAWebCTWAConstants").QP_SURFACE_ID_BB_HOME &&
          n !== o("WAWebCTWAConstants").QP_SURFACE_BUSINESS_HOME_TOP_CARD
        )
      ) {
        var a = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
        if (a != null) {
          var i = o("WAWebApiParse").parseAPICmd(a);
          if (i.resultType === "BIZ_BROADCAST_HOME") {
            var l =
                n === o("WAWebCTWAConstants").QP_SURFACE_BUSINESS_HOME_TOP_CARD,
              s = l
                ? o("WAWebWamEnumEntryPoint").ENTRY_POINT.BUSINESS_HOME
                : void 0,
              u = l
                ? o("WAWebWamEnumSurfaceType").SURFACE_TYPE.BUSINESS_HOME_PAGE
                : void 0;
            return {
              type: "bizBroadcastHome",
              onPrimaryClick: function () {
                (r("WAWebExecApiCmd")({
                  cmdData: i,
                  isExternal: !1,
                  preserveAttribution:
                    n === o("WAWebCTWAConstants").QP_SURFACE_ID_BB_HOME,
                }),
                  n === o("WAWebCTWAConstants").QP_SURFACE_ID_BB_HOME &&
                    k(
                      n,
                      e.id,
                      o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.CLICK,
                    ));
              },
              onImpression: function () {
                (o(
                  "WAWebBusinessBroadcastUserJourneyLogger",
                ).BusinessBroadcastUserJourneyLogger.qpBannerViewed(
                  void 0,
                  s,
                  u,
                ),
                  n === o("WAWebCTWAConstants").QP_SURFACE_ID_BB_HOME &&
                    k(
                      n,
                      e.id,
                      o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS.SHOWN,
                    ));
              },
              onDismiss: function () {
                (o(
                  "WAWebBusinessBroadcastUserJourneyLogger",
                ).BusinessBroadcastUserJourneyLogger.qpBannerDismissed(
                  void 0,
                  s,
                  u,
                ),
                  n === o("WAWebCTWAConstants").QP_SURFACE_ID_BB_HOME &&
                    k(
                      n,
                      e.id,
                      o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS
                        .DISMISS,
                    ));
              },
            };
          }
        }
      }
    }
    var y = /^whatsapp-smb:\/\/biz-broadcast-create\/?(?:\?.*)?$/i;
    function C(t) {
      var n;
      if (
        o("WAWebMobilePlatforms").isSMB() &&
        o(
          "WAWebBizBroadcastDeviceCapabilityCommon",
        ).isBizBroadcastEnabledAndDeviceSupported(!1)
      ) {
        var r = t.surfaceId;
        if (r === o("WAWebCTWAConstants").QP_SURFACE_BUSINESS_HOME_TOP_CARD) {
          var a = (n = t.data.primaryAction) == null ? void 0 : n.deepLink;
          if (!(a == null || !a.match(y))) {
            var i = new URL(a),
              l = i.searchParams.get("source");
            return (
              l == null &&
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[QP] biz-broadcast-create: missing source ",
                        "",
                      ])),
                    a,
                  )
                  .sendLogs("qp-biz-broadcast-create-missing-source"),
              {
                type: "bizBroadcastCreate",
                onPrimaryClick: function () {
                  (o(
                    "WAWebSMBUserJourneyLogger",
                  ).SMBUserJourneyLogger.setEntryPoint(
                    o("WAWebWamEnumEntryPoint").ENTRY_POINT.BUSINESS_TOOLS,
                    o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
                      .BUSINESS_BROADCAST,
                  ),
                    l != null &&
                      o(
                        "WAWebSMBUserJourneyLogger",
                      ).SMBUserJourneyLogger.setEntryPointDetails(
                        l,
                        o("WAWebWamEnumSmbFeatureNameEnum")
                          .SMB_FEATURE_NAME_ENUM.BUSINESS_BROADCAST,
                      ),
                    o("WAWebDrawerManager").DrawerManager.openDrawerFullscreen(
                      c.jsx(
                        o("WAWebBizBroadcastNewBroadcastFlowLoadable")
                          .WAWebBizBroadcastNewBroadcastFlowLoadable,
                        {
                          entryPoint: o("WAWebWamEnumEntryPoint").ENTRY_POINT
                            .BUSINESS_TOOLS,
                          onBack: function () {
                            return o(
                              "WAWebDrawerManager",
                            ).DrawerManager.closeDrawerFullscreen();
                          },
                        },
                      ),
                      {
                        focusType: o("WAWebKeyboardTabUtils").FocusType
                          .TABBABLE,
                      },
                    ));
                },
              }
            );
          }
        }
      }
    }
    function b(e) {
      var t,
        n = e.id,
        r = e.surfaceId;
      if (
        !(
          r !== o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP &&
          r !== o("WAWebCTWAConstants").QP_SURFACE_BUSINESS_HOME_TOP_CARD
        )
      ) {
        var a = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
        if (
          !(
            a == null ||
            !a.startsWith(
              o("WAWebBizAiHubDeeplinkScheme").BIZ_AI_HUB_DEEPLINK_SCHEME,
            )
          )
        )
          return {
            type: "bizAi",
            onPrimaryClick: function () {
              (o("WAWebCmd").Cmd.setActiveNavBarItem(
                o("WAWebNavBarTypes").NavBarItems.BizTools,
              ),
                o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
                  c.jsx(o("WAWebBizToolsFlowLoadable").BizToolsFlowLoadable, {
                    entryPoint: o("WAWebWamEnumBusinessToolsEntryPointType")
                      .BUSINESS_TOOLS_ENTRY_POINT_TYPE.ENTRY_DEEPLINK,
                    autoSelectStep: o("WAWebBizToolsFlowSteps").BizToolsSteps
                      .BusinessAI,
                    bizAiQrHandoffQpId: n,
                  }),
                  babelHelpers.extends(
                    {
                      focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
                      transition: "pop-drawer-fast",
                    },
                    o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
                  ),
                ));
            },
          };
      }
    }
    var v = "MP4B";
    function S(e) {
      var t,
        n = (t = e.data.primaryAction) == null ? void 0 : t.deepLink;
      if (!(!o("WAWebMobilePlatforms").isSMB() || n == null || !L(n))) {
        var r = new URL(n).searchParams;
        return {
          type: "metaOneSubscription",
          onPrimaryClick: function () {
            var t = o(
                "WAWebMetaOneMobileHandoffUtils",
              ).getMetaOneHandoffSessionId(r.get("session_id")),
              n = r.get("qp_id") || e.id;
            if (
              (o("WAWebMetaOneEntryPointLogger").logMetaOneQuickPromotionClick(
                e.id,
                t,
                o(
                  "WAWebActiveSubscriptionProductTypes",
                ).getActiveSubscriptionProductTypes(),
              ),
              !o("WAWebMetaOneGating").isMetaOneRolloutEnabled())
            ) {
              R();
              return;
            }
            o(
              "WAWebBizAiMetaOneDialogRequestStore",
            ).requestMetaOneDialogForAnyBusiness(t, R, {
              origin: "quick-promotion",
              quickPromotionId: n,
              purchaseParams: o(
                "WAWebMetaOneMobileHandoffUtils",
              ).getMetaOneQuickPromotionPurchaseParams(r),
            });
          },
          replacesDefaultAction: !0,
          hidesAfterPrimaryClick:
            e.surfaceId === o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP,
        };
      }
    }
    function R() {
      o("WDSDialogBridge").openWDSDialog(
        c.jsx(r("WAWebMAIBAPrimaryRedirectPopupLoadable"), {}),
      );
    }
    function L(e) {
      if (e == null) return !1;
      try {
        var t = new URL(e);
        if (
          t.protocol !== "https:" ||
          t.hostname !== "wa.me" ||
          t.pathname !== "/subscriptions"
        )
          return !1;
        var n = t.searchParams.get("deeplink_params");
        if (n == null) return !1;
        var r = JSON.parse(n);
        return typeof r == "object" && r != null && r.product_type === v;
      } catch (e) {
        return !1;
      }
    }
    function E(e) {
      var t = S(e);
      if (t != null) return [t];
      var n = [],
        r = d(e);
      r && n.push(r);
      var o = m(e);
      o && n.push(o);
      var a = p(e);
      a && n.push(a);
      var i = _(e);
      i && n.push(i);
      var l = f(e);
      l && n.push(l);
      var s = g(e);
      s && n.push(s);
      var u = h(e);
      u && n.push(u);
      var c = C(e);
      c && n.push(c);
      var y = b(e);
      return (y && n.push(y), n);
    }
    function k(e, t, n) {
      new (o("WAWebBannerEventWamEvent").BannerEventWamEvent)({
        bannerType: o(
          "WAWebBizNativeAdsEntryPointUtils",
        ).getBannerTypeFromSurfaceId(e),
        bannerOperation: n,
        bannerId: t,
      }).commit();
    }
    function I(e, t) {
      var n = E(e);
      T(e, t, n);
      var r = !1,
        o = !1;
      return (
        n.forEach(function (e) {
          switch (t) {
            case "primaryActionClick":
              e.onPrimaryClick != null &&
                (e.onPrimaryClick(),
                e.replacesDefaultAction === !0 && (r = !0),
                e.hidesAfterPrimaryClick === !0 && (o = !0));
              break;
            case "dismiss":
              e.onDismiss != null && e.onDismiss();
              break;
            default:
              e.onImpression != null && e.onImpression();
          }
        }),
        { replacedDefaultAction: r, hidesPromotion: o }
      );
    }
    function T(e, t, n) {
      var r;
      if (
        !(
          t !== "primaryActionClick" ||
          e.surfaceId !== o("WAWebCTWAConstants").QP_SURFACE_ID_CHAT_LIST_TOP ||
          n.length !== 0
        )
      ) {
        var a = (r = e.data.primaryAction) != null ? r : {},
          i = a.deepLink,
          l = i == null ? null : o("WAWebApiParse").parseAPICmd(i).resultType;
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[QP] primary action has no handler promotionId=",
                " resultType=",
                "",
              ])),
            e.id,
            l,
          )
          .sendLogs("quick-promotion-primary-action-unhandled");
      }
    }
    l.maybeExecuteQuickPromotionCustomHandlingSpec = I;
  },
  98,
);
