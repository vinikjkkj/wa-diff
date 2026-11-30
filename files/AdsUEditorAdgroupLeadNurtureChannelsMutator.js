__d(
  "AdsUEditorAdgroupLeadNurtureChannelsMutator",
  [
    "AdsAPIAdAssetFeedLeadNurtureChannelsFields",
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedUtils",
    "AdsClientAdAssetFeedSpecFields",
    "AdsLeadGenB2PMesssagingUtil",
    "adsConvertAdObjectRecordToPlainJS",
    "immutable",
    "isTruthy",
    "qex",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n =
          r("qex")._("3278") === !0
            ? e
            : r("adsConvertAdObjectRecordToPlainJS")(e),
        a = (t = n.creative) == null ? void 0 : t.asset_feed_spec;
      return a == null || o("AdsAssetFeedUtils").isEmptyAssetFeedValue(a)
        ? !1
        : a.lead_nurture_channels != null
          ? r("AdsClientAdAssetFeedSpecFields").every(function (e) {
              return (
                e === "lead_nurture_channels" ||
                o("AdsAssetFeedUtils").isEmptyAssetFeedValue(a[e])
              );
            })
          : !1;
    }
    function s(e, t) {
      if (!r("isTruthy")(t)) return e;
      var n = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        o = n.lead_nurture_channels.get(e);
      if (o == null) return e;
      var a = o.findIndex(function (e) {
        return (
          e.get(r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL) ===
          "b2p_messaging"
        );
      });
      if (a === -1) return e;
      var i = o.get(a);
      if (i == null) return e;
      var l = i.set(
          r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
            .PARTNER_APP_WELCOME_MESSAGE_FLOW_ID,
          t,
        ),
        s = o.set(a, l);
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(s, e);
    }
    function u(e) {
      var t = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        n = t.lead_nurture_channels.get(e);
      if (n == null) return e;
      var o = n.findIndex(function (e) {
        return (
          e.get(r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL) ===
          "b2p_messaging"
        );
      });
      if (o === -1) return e;
      var a = n.get(o);
      if (
        a == null ||
        !a.has(
          r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
            .PARTNER_APP_WELCOME_MESSAGE_FLOW_ID,
        )
      )
        return e;
      var i = a.delete(
          r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
            .PARTNER_APP_WELCOME_MESSAGE_FLOW_ID,
        ),
        l = n.set(o, i);
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(l, e);
    }
    function c(e) {
      return h(e, "b2p_messaging");
    }
    function d(e) {
      var t,
        n = o("AdsLeadGenB2PMesssagingUtil").isChatOnWhatsAppCheckOn(e);
      if (n) return e;
      var a = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        i = a.lead_nurture_channels.get(e) || r("immutable").List(),
        l = i.push(
          r("immutable").Map(
            ((t = {}),
            (t[r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL] =
              "chat_on_whatsapp"),
            t),
          ),
        );
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(l, e);
    }
    function m(e) {
      return h(e, "chat_on_instagram");
    }
    function p(e) {
      return y(e, "b2p_messaging");
    }
    function _(e) {
      return y(e, "chat_on_whatsapp");
    }
    function f(e) {
      return y(e, "chat_on_instagram");
    }
    function g(t) {
      var n =
        r("qex")._("3278") === !0
          ? t
          : r("adsConvertAdObjectRecordToPlainJS")(t);
      return e(n)
        ? r("AdsAdgroupRecordAccessors").creative.asset_feed_spec.delete(t)
        : r(
            "AdsAdgroupRecordAccessors",
          ).creative.asset_feed_spec.lead_nurture_channels.delete(t);
    }
    function h(e, t) {
      var n,
        a =
          t === "in_app_call" &&
          o("AdsLeadGenB2PMesssagingUtil").isInAppCallToggledEnabled(e),
        i =
          t === "b2p_messaging" &&
          o("AdsLeadGenB2PMesssagingUtil").isB2PMessagingCheckOn(e),
        l =
          t === "chat_on_whatsapp" &&
          o("AdsLeadGenB2PMesssagingUtil").isChatOnWhatsAppCheckOn(e),
        s =
          t === "chat_on_instagram" &&
          o("AdsLeadGenB2PMesssagingUtil").isChatOnInstagramCheckOn(e);
      if (a || i || l || s) return e;
      var u = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        c = u.lead_nurture_channels.get(e) || r("immutable").List(),
        d = c.push(
          r("immutable").Map(
            ((n = {}),
            (n[r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL] = t),
            n),
          ),
        );
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(d, e);
    }
    function y(e, t) {
      var n = r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.get(e);
      if (n == null) return e;
      var a =
          t === "in_app_call" &&
          o("AdsLeadGenB2PMesssagingUtil").isInAppCallToggledEnabled(e),
        i =
          t === "b2p_messaging" &&
          o("AdsLeadGenB2PMesssagingUtil").isB2PMessagingCheckOn(e),
        l =
          t === "chat_on_whatsapp" &&
          o("AdsLeadGenB2PMesssagingUtil").isChatOnWhatsAppCheckOn(e),
        s =
          t === "chat_on_instagram" &&
          o("AdsLeadGenB2PMesssagingUtil").isChatOnInstagramCheckOn(e);
      if (a !== !0 && i !== !0 && l !== !0 && s !== !0) return e;
      var u = n.delete(
        n.findIndex(function (e) {
          return e.includes(t);
        }),
      );
      return u.size === 0
        ? g(e)
        : r(
            "AdsAdgroupRecordAccessors",
          ).creative.asset_feed_spec.lead_nurture_channels.set(u, e);
    }
    function C(e, t) {
      if ((r("vulture")("o7EBzw4LV8CIwXwJyFlnaYvVTsg="), t == null)) return e;
      var n = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        o = n.lead_nurture_channels.get(e) || r("immutable").List(),
        a = o.findIndex(function (e) {
          return (
            e.get(r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL) ===
            "chat_on_whatsapp"
          );
        });
      if (a === -1) return e;
      var i = o.get(a);
      if (i == null) return e;
      var l = i.set(
          r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").DESTINATION_ID,
          t,
        ),
        s = o.set(a, l);
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(s, e);
    }
    function b(e, t, n, o) {
      var a,
        i = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        l = i.lead_nurture_channels.get(e) || r("immutable").List(),
        s = l.findIndex(function (e) {
          return (
            e.get(r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL) ===
            "shared_messages"
          );
        });
      if (s !== -1)
        return t == null && o == null && n != null ? v(e, t, n, o) : e;
      var u =
        ((a = {}),
        (a[r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL] =
          "shared_messages"),
        a);
      (t != null &&
        (u[r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").GREETING_MESSAGE] =
          t),
        n != null &&
          (u[r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CALL_TO_ACTION] =
            n),
        (u[r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").ICE_BREAKERS] = o));
      var c = l.push(r("immutable").Map(u));
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(c, e);
    }
    function v(e, t, n, o) {
      var a = r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.get(e);
      if (a == null) return e;
      var i = a.findIndex(function (e) {
        return (
          e.get(r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL) ===
          "shared_messages"
        );
      });
      if (i === -1) return e;
      var l = a.get(i);
      if (l == null) return e;
      var s = [
        t != null
          ? [
              r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").GREETING_MESSAGE,
              t,
            ]
          : null,
        n != null
          ? [r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CALL_TO_ACTION, n]
          : null,
        o != null
          ? [r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").ICE_BREAKERS, o]
          : null,
      ].reduce(function (e, t) {
        return t ? e.set(t[0], t[1]) : e;
      }, l);
      if (s === l) return e;
      var u = a.set(i, s);
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(u, e);
    }
    function S(e, t) {
      var n,
        o = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        a = o.lead_nurture_channels.get(e) || r("immutable").List(),
        i = a.findIndex(function (e) {
          return (
            e.get(r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL) ===
            "shared_messages"
          );
        });
      if (i !== -1) {
        var l = a.get(i);
        if (l == null) return e;
        var s = l.set(
            r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
              .LEAD_NURTURING_AGENT_STATE,
            t ? "enabled" : "disabled",
          ),
          u = a.set(i, s);
        return r(
          "AdsAdgroupRecordAccessors",
        ).creative.asset_feed_spec.lead_nurture_channels.set(u, e);
      }
      var c = r("immutable").Map(
          ((n = {}),
          (n[r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL] =
            "shared_messages"),
          (n[
            r(
              "AdsAPIAdAssetFeedLeadNurtureChannelsFields",
            ).LEAD_NURTURING_AGENT_STATE
          ] = t ? "enabled" : "disabled"),
          n),
        ),
        d = a.push(c);
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(d, e);
    }
    function R(e, t) {
      return e == null && t == null
        ? !0
        : e == null || t == null
          ? !1
          : String(e) === String(t);
    }
    function L(e, t, n, o) {
      if (t == null && n == null) return e;
      var a = r("AdsAdgroupRecordAccessors").creative.asset_feed_spec,
        i = a.lead_nurture_channels.get(e) || r("immutable").List(),
        l = i.findIndex(function (e) {
          return (
            e.get(r("AdsAPIAdAssetFeedLeadNurtureChannelsFields").CHANNEL) ===
            "chat_on_whatsapp"
          );
        });
      if (l === -1) return e;
      var s = i.get(l);
      if (s == null) return e;
      var u =
        t != null
          ? s
              .set(
                r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
                  .PAGE_WHATSAPP_NUMBER_ID,
                t,
              )
              .delete(
                r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
                  .WHATSAPP_BUSINESS_PHONE_NUMBER_ID,
              )
              .delete(
                r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
                  .WHATSAPP_BUSINESS_ASSET_ID,
              )
          : o != null && n != null
            ? s
                .set(
                  r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
                    .WHATSAPP_BUSINESS_ASSET_ID,
                  o,
                )
                .set(
                  r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
                    .WHATSAPP_BUSINESS_PHONE_NUMBER_ID,
                  n,
                )
                .delete(
                  r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
                    .PAGE_WHATSAPP_NUMBER_ID,
                )
            : s
                .set(
                  r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
                    .WHATSAPP_BUSINESS_PHONE_NUMBER_ID,
                  n,
                )
                .delete(
                  r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
                    .PAGE_WHATSAPP_NUMBER_ID,
                );
      if (
        R(
          s.get(
            r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
              .PAGE_WHATSAPP_NUMBER_ID,
          ),
          u.get(
            r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
              .PAGE_WHATSAPP_NUMBER_ID,
          ),
        ) &&
        R(
          s.get(
            r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
              .WHATSAPP_BUSINESS_PHONE_NUMBER_ID,
          ),
          u.get(
            r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
              .WHATSAPP_BUSINESS_PHONE_NUMBER_ID,
          ),
        ) &&
        R(
          s.get(
            r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
              .WHATSAPP_BUSINESS_ASSET_ID,
          ),
          u.get(
            r("AdsAPIAdAssetFeedLeadNurtureChannelsFields")
              .WHATSAPP_BUSINESS_ASSET_ID,
          ),
        )
      )
        return e;
      var c = i.set(l, u);
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.asset_feed_spec.lead_nurture_channels.set(c, e);
    }
    ((l.setB2PMessagingPartnerFlowField = s),
      (l.unsetB2PMessagingPartnerFlowField = u),
      (l.addB2PMessagingLeadNurtureChannelField = c),
      (l.addChatOnWhatsAppLeadNurtureChannelField = d),
      (l.addChatOnInstagramLeadNurtureChannelField = m),
      (l.deleteB2PMessagingLeadNurtureChannelsField = p),
      (l.deleteChatOnWhatsAppLeadNurtureChannelsField = _),
      (l.deleteChatOnInstagramLeadNurtureChannelsField = f),
      (l.cleanLeadNurtureChannelsField = g),
      (l.updateLeadNurtureDestinationIdField = C),
      (l.setSharedMessageChannelFields = b),
      (l.updateSharedMessageChannelFields = v),
      (l.setLeadNurturingAgentStateField = S),
      (l.updateLeadNurtureWhatsAppIdField = L));
  },
  98,
);
