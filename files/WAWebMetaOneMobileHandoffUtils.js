__d(
  "WAWebMetaOneMobileHandoffUtils",
  [
    "WAWebMetaOneGating",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebWamEnumWsuaReferral",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        "customer-manager": {
          entrypoint: "wa_web_customer_manager_mobile_handoff",
          referral: (e = o("WAWebWamEnumWsuaReferral")).WSUA_REFERRAL
            .CUSTOMER_MANAGER,
        },
        settings: {
          entrypoint: "wa_web_settings_mobile_handoff",
          referral: e.WSUA_REFERRAL.SETTINGS,
        },
        "business-tools": {
          entrypoint: "wa_web_business_tools_mobile_handoff",
          referral: e.WSUA_REFERRAL.BUSINESS_TOOLS,
        },
        mba: {
          entrypoint: "wa_web_biz_ai_home_mobile_handoff",
          referral: e.WSUA_REFERRAL.BIZ_AI_HOME,
        },
        "chat-pin": {
          entrypoint: "wa_web_chat_pin_mobile_handoff",
          referral: e.WSUA_REFERRAL.CHAT_PIN,
        },
        "quick-promotion": {
          entrypoint: "wa_web_quick_promotion_mobile_handoff",
          referral: e.WSUA_REFERRAL.QUICK_PROMOTION,
        },
        "biz-ai-thread": {
          entrypoint: "wa_web_biz_ai_thread_mobile_handoff",
          referral: e.WSUA_REFERRAL.BIZ_AI_THREAD,
        },
        "biz-ai-agent-thread": {
          entrypoint: "wa_web_biz_ai_agent_thread_mobile_handoff",
          referral: e.WSUA_REFERRAL.BIZ_AI_AGENT_THREAD,
        },
        "meta-one": { entrypoint: "wa_web_meta_one_mobile_handoff" },
      };
    function u(e, t) {
      return t || e === "web_purchase"
        ? "web"
        : e === "mobile_purchase" &&
            o("WAWebMetaOneGating").isMetaOneMobileHandoffEnabled()
          ? "mobile"
          : null;
    }
    function c(e) {
      return s[e].referral;
    }
    function d(e, t, n, r) {
      var o = new URLSearchParams({
        deeplink_params: JSON.stringify({
          product_type: "MP4B",
          skip_pi: r == null ? void 0 : r.skip_pi,
          use_compressed_purchase_flow:
            r == null ? void 0 : r.use_compressed_purchase_flow,
        }),
        entrypoint: s[e].entrypoint,
        session_id: t,
      });
      return (
        e === "quick-promotion" && n != null && n !== "" && o.set("qp_id", n),
        "whatsapp-smb://subscriptions?" + o.toString()
      );
    }
    function m(e) {
      return (
        e != null &&
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          e,
        )
      );
    }
    function p(e) {
      return e != null && m(e) ? e : r("WAWebPonyfillsCryptoRandomUUID")();
    }
    function _(e) {
      var t = null;
      try {
        var n;
        t = JSON.parse((n = e.get("deeplink_params")) != null ? n : "null");
      } catch (e) {
        t = null;
      }
      (t == null || typeof t != "object") && (t = {});
      var r = e.get("skip_pi"),
        o = r === "true" || r === "false" ? r : t.skip_pi,
        a = e.get("use_compressed_purchase_flow"),
        i = a === "true" || a === "false" ? a : t.use_compressed_purchase_flow;
      return {
        skip_pi: o === "true" || o === "false" ? o : void 0,
        use_compressed_purchase_flow:
          i === "true" || i === "false" ? i : void 0,
      };
    }
    ((l.getMetaOnePurchaseRoute = u),
      (l.getMetaOneMobileHandoffReferral = c),
      (l.getMetaOneMobileHandoffUrl = d),
      (l.isValidMetaOneHandoffSessionId = m),
      (l.getMetaOneHandoffSessionId = p),
      (l.getMetaOneQuickPromotionPurchaseParams = _));
  },
  98,
);
