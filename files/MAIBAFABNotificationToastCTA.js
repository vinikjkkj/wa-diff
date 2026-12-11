__d(
  "MAIBAFABNotificationToastCTA",
  [
    "fbt",
    "AYMTClientSideLogging",
    "AdsHelpTrayUILogger",
    "JSResource",
    "MAIBAChatAppUIActions",
    "MAIBAFABNotificationToastStore",
    "MAIBAFabAYMTLogging",
    "getMAIBAProactiveNotificationKind",
    "openMAIBAFABLandingPage",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = r("JSResource")("MAIBAFabToastPageRules").__setRef(
      "MAIBAFABNotificationToastCTA",
    );
    function u(e, t, n, r) {
      if (
        e.isIssue === !0 ||
        r !==
          o("MAIBAFABNotificationToastStore").isProactiveOnlineOfferToastType(
            e.toastType,
          )
      )
        return !1;
      var a = e.isOrdinaryMBSNotification === !0;
      return !(t && !a) && !(n && a);
    }
    function c(e) {
      var t,
        n =
          e.toastType === "Recommendation"
            ? (t = e.notificationCategory) != null
              ? t
              : e.trigger === "delivery-error"
                ? "delivery_issue"
                : null
            : null,
        r = o(
          "getMAIBAProactiveNotificationKind",
        ).getMAIBAProactiveNotificationKind({
          notificationCategory: n,
          tipName: e.tipName,
          trigger: e.trigger,
        }),
        a = r === "delivery_issue",
        i =
          o("MAIBAFABNotificationToastStore").isPromoToastType(e.toastType) ||
          e.toastType ===
            o("MAIBAFABNotificationToastStore").PROACTIVE_PROMO_TOAST_TYPE ||
          e.toastType === "Recommendation" ||
          e.activateOnClick === !0 ||
          a,
        l = i && e.isIssue !== !0 ? r : null,
        s = l != null;
      return {
        hasBrandedAppearance: i && !s,
        hasPromoAppearance: i,
        isTaskNotification:
          e.actionNeeded != null &&
          e.toastType !==
            o("MAIBAFABNotificationToastStore").PROACTIVE_PROMO_TOAST_TYPE &&
          !a &&
          !s,
        isUnreadMessage:
          o("MAIBAFABNotificationToastStore").isProactiveOnlineOfferToastType(
            e.toastType,
          ) ||
          (!i &&
            e.isIssue !== !0 &&
            e.actionNeeded == null &&
            (e.toastType == null || e.toastType === "Conversation")),
        proactiveKind: l,
      };
    }
    function d(t, n, a, i, l, u, c, d, m, p) {
      var _ =
        t.ctaText != null && t.ctaText !== ""
          ? t.ctaText
          : n
            ? s._(/*BTDS*/ "")
            : t.actionNeeded != null
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "");
      return {
        label: _,
        onClick: function () {
          var n = function () {
              var e;
              o("AdsHelpTrayUILogger").logMAIBANotificationToastClick(
                t.externalConversationId,
                (e = t.botResponseId) != null ? e : "",
                t.isHumanAgentResponse,
                "fab",
                a,
                t.toastType,
                t.trigger,
              );
              var n = o("MAIBAFabAYMTLogging").parseMAIBAFabAYMTData(
                  t.aymtTrackingData,
                ),
                r = o(
                  "MAIBAFabAYMTLogging",
                ).getMAIBAFabNotificationLoggingContext(t);
              r == null
                ? o("AYMTClientSideLogging").logClickNew(n)
                : o("AYMTClientSideLogging").logClickNew(n, r);
            },
            s = t.landingPageUrl;
          if (
            o("MAIBAFABNotificationToastStore").isProactiveOnlineOfferToastType(
              t.toastType,
            ) &&
            s != null &&
            s !== ""
          ) {
            var _;
            (_ = e.getModuleIfRequired()) == null ||
              _.clickMAIBAFabOffer(t, s, {
                logClick: n,
                onBeforeOpenChat: u,
                onDone: function () {
                  return o(
                    "MAIBAFABNotificationToastStore",
                  ).dismissMAIBAFABNotificationToast(t);
                },
                onOpenChatFailure: c,
              });
            return;
          }
          n();
          var f = t.activateOnClick === !0;
          f ||
            o(
              "MAIBAFABNotificationToastStore",
            ).dismissMAIBAFABNotificationToast(t);
          var g =
            t.externalConversationId !== "" &&
            (t.toastType ===
              o("MAIBAFABNotificationToastStore").PROACTIVE_PROMO_TOAST_TYPE ||
              t.activateOnClick === !0);
          if (!g && s != null && s !== "") {
            r("openMAIBAFABLandingPage")(s);
            return;
          }
          var h = function () {
              var e = !1;
              try {
                e = o("MAIBAChatAppUIActions").openMAIBAChatThread(
                  {
                    externalConversationId: t.externalConversationId,
                    linkedAdAccountId: t.adAccountId,
                  },
                  { isFullScreen: (m == null ? void 0 : m()) === !0 },
                  i,
                  void 0,
                  u,
                );
              } finally {
                e || c == null || c();
              }
              return e;
            },
            y = function () {
              var e;
              (f &&
                (l
                  ? (t.onAcknowledge == null || t.onAcknowledge(),
                    t.onRead == null || t.onRead(),
                    o(
                      "MAIBAFABNotificationToastStore",
                    ).dismissMAIBAFABNotificationToast(t))
                  : d == null
                    ? o(
                        "MAIBAFABNotificationToastStore",
                      ).dismissMAIBAFABNotificationToast(t)
                    : d(function () {
                        o(
                          "MAIBAFABNotificationToastStore",
                        ).dismissMAIBAFABNotificationToast(t);
                      })),
                o("AdsHelpTrayUILogger").logMAIBAOpenChatThreadSuccess(
                  t.externalConversationId,
                  (e = t.botResponseId) != null ? e : "",
                  "toast",
                  t.isHumanAgentResponse,
                  "fab",
                  a,
                ));
            };
          if (p != null) {
            p(h, y);
            return;
          }
          h() && y();
        },
      };
    }
    ((l.isRenderedByOrdinaryToast = u),
      (l.getToastAppearance = c),
      (l.getToastCTA = d));
  },
  226,
);
