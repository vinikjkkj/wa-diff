__d(
  "MAIBASalesHandoffA2UI",
  [
    "MAIBAActionabilityBannerImpressionDedup",
    "logMetaProEngagementClick",
    "logMetaProEngagementImpression",
    "logMetaProEngagementSubmit",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "maiba_sales_handoff.complete",
      s = "sales_handoff_booked",
      u = "sales_handoff_channel_selected",
      c = "sales-handoff-picker",
      d = "channel",
      m = "sales-handoff-confirm",
      p = new Set([
        "sales-handoff-booked",
        "sales-handoff-existing",
        "sales-handoff-requested",
      ]),
      _ = "{phone}",
      f = new Set([u, "sales_handoff_reschedule"]),
      g = [
        ["FULL_NAME", "full_name"],
        ["COMPANY_NAME", "business_name"],
        ["PHONE", "phone"],
        ["EMAIL", "email"],
      ],
      h = g.map(function (e) {
        var t = e[0];
        return t;
      }),
      y = new Set(
        g.map(function (e) {
          var t = e[1];
          return t;
        }),
      ),
      C = {
        entry_point: "ADS_MANAGER_AI",
        lead_source: "ads_manager_ai_in_chat",
        surface: "ADS_MANAGER",
      },
      b = null;
    function v(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return "";
      var n = e[t];
      return typeof n == "string" ? n.trim() : "";
    }
    function S(e) {
      return e === "call_me"
        ? "call_me"
        : e === "chat"
          ? "chat"
          : e === "schedule"
            ? "schedule"
            : null;
    }
    function R(e) {
      return e === "SCHEDULE_CALL"
        ? "SCHEDULE_CALL"
        : e === "TI_LIVE_CALL"
          ? "TI_LIVE_CALL"
          : e === "TI_LIVE_CHAT"
            ? "TI_LIVE_CHAT"
            : null;
    }
    function L(e) {
      return e === "call_me"
        ? "TI_LIVE_CALL"
        : e === "chat"
          ? "TI_LIVE_CHAT"
          : e === "schedule"
            ? "SCHEDULE_CALL"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function E(e) {
      var t = /^(\d+)-(\d+)$/.exec(e);
      if (t == null) return null;
      var n = Number(t[1]),
        r = Number(t[2]);
      return r > n ? { end: r, start: n } : null;
    }
    function k(e) {
      return e === m;
    }
    function I(e) {
      return e != null && f.has(e);
    }
    function T(t, n) {
      var r = t.event,
        o = r == null ? void 0 : r.context;
      if (!k(n) || r == null || o == null || r.name === e) return t;
      var a = {};
      for (var i of Object.keys(o)) y.has(i) || (a[i] = o[i]);
      return { event: babelHelpers.extends({}, r, { context: a }) };
    }
    function D(e) {
      var t = S(v(e, "channel")),
        n = R(v(e, "channel_type")),
        r = v(e, "ad_account_id"),
        o = v(e, "program"),
        a = v(e, "reschedule_connection_id");
      if (t == null || n == null || r === "" || (o === "" && a === ""))
        return null;
      var i = null;
      if (t === "schedule" && ((i = E(v(e, "slot_start"))), i == null))
        return null;
      var l = v(e, "sub_program");
      return {
        adAccountID: r,
        channel: t,
        channelType: n,
        contact: {
          businessName: v(e, "business_name"),
          email: v(e, "email"),
          fullName: v(e, "full_name"),
          phone: v(e, "phone"),
        },
        conversationID: v(e, "conversation_id"),
        program: o,
        rescheduleConnectionID: a === "" ? null : a,
        slot: i,
        subProgram: l === "" ? null : l,
        timezone: v(e, "timezone"),
      };
    }
    function x(e) {
      var t = e.contact,
        n = t.businessName,
        r = t.email,
        o = t.fullName,
        a = t.phone;
      return {
        business_name: n,
        email_address: r === "" ? null : r,
        name: o,
        phone_number: a === "" ? null : a,
      };
    }
    function $(e) {
      return babelHelpers.extends({}, C, {
        sub_lead_source: e.conversationID === "" ? null : e.conversationID,
      });
    }
    function P(e) {
      var t = e.slot;
      return t == null ? null : { end_time: t.end, start_time: t.start };
    }
    function N(e, t) {
      return {
        ad_account_id: e.adAccountID,
        advertiser_id: t,
        channel_type: e.channelType,
        contact: x(e),
        program: e.program,
        selected_timezone: e.slot == null ? null : e.timezone,
        source_tracking: $(e),
        sub_program: e.subProgram,
        timeframe: P(e),
      };
    }
    function M(e, t) {
      return {
        connection_id: t,
        contact: x(e),
        source_tracking: $(e),
        timeframe: P(e),
      };
    }
    function w(e, t, n) {
      var r,
        o = E(v(e, "slot_start")),
        a = {
          action_name: s,
          context: {
            channel: (r = S(v(e, "channel"))) != null ? r : "call_me",
            connection_id: t != null ? t : "",
            slot_start: o == null ? "" : String(o.start),
          },
          surface_id: n,
          type: "a2ui_action",
        };
      return "[System: A2UI] " + JSON.stringify(a);
    }
    function A(e, t) {
      b = t === "" ? null : { connectionID: e, phone: t };
    }
    function F(e) {
      var t;
      if (!p.has((t = e.surfaceId) != null ? t : "")) return null;
      var n = e.dataModel,
        r = n.connection_id,
        o = n.summary_with_phone,
        a = b;
      return a == null || a.connectionID !== r || typeof o != "string"
        ? null
        : babelHelpers.extends({}, e, {
            dataModel: babelHelpers.extends({}, e.dataModel, {
              summary: o.replace(_, a.phone),
            }),
          });
    }
    function O(e, t) {
      var n = babelHelpers.extends({}, e);
      for (var r of g) {
        var o = r[0],
          a = r[1],
          i = t.get(o);
        i != null && i !== "" && (n[a] == null || n[a] === "") && (n[a] = i);
      }
      return n;
    }
    function B(e) {
      return {
        entryPoint: C.entry_point,
        leadSource: C.lead_source,
        subLeadSource: e == null || e === "" ? void 0 : e,
        surface: C.surface,
      };
    }
    function W(e) {
      return e === "" ? null : e;
    }
    function q(e) {
      return JSON.stringify({
        is_reschedule: v(e, "reschedule_connection_id") !== "",
      });
    }
    function U(e) {
      var t,
        n,
        r = [],
        o =
          (t = (n = e.componentMap.get(d)) == null ? void 0 : n.options) != null
            ? t
            : [];
      for (var a of o) {
        var i = typeof a.value == "string" ? S(a.value) : null;
        i != null && r.push(L(i));
      }
      return r;
    }
    function V(t) {
      for (var n of t.componentMap.values()) {
        var r,
          o = (r = n.action) == null ? void 0 : r.event;
        if (o != null && o.name === e) return o.context;
      }
      return null;
    }
    function H(e, t, n, a, i) {
      var l = e.surfaceId,
        s = l === c;
      if (
        !(
          l == null ||
          (!s && !k(l)) ||
          !o("MAIBAActionabilityBannerImpressionDedup").claimBannerImpression(
            t,
            n,
            a,
            l,
          )
        )
      ) {
        var u = B(t);
        if (s) {
          r("logMetaProEngagementImpression")(u, "banner", {
            ad_account_id: W(i),
            channels: U(e),
          });
          return;
        }
        var d = V(e),
          m = R(v(d, "channel_type"));
        r("logMetaProEngagementImpression")(u, "form", {
          ad_account_id: W(i),
          channels: m == null ? null : [m],
          form_metadata: q(d),
        });
      }
    }
    function G(t, n, o, a) {
      if (t === u) {
        var i = S(v(n, "channel"));
        r("logMetaProEngagementClick")(B(o), "banner", {
          ad_account_id: W(a),
          channels: i == null ? null : [L(i)],
          ui_element: "connect_with_meta_pro",
        });
        return;
      }
      t === e &&
        r("logMetaProEngagementSubmit")(B(o), "form", {
          ad_account_id: W(a),
          channel: R(v(n, "channel_type")),
          form_metadata: q(n),
        });
    }
    ((l.SALES_HANDOFF_COMPLETE_ACTION = e),
      (l.SALES_HANDOFF_PREFILL_FIELDS = h),
      (l.isMAIBASalesHandoffConfirmSurface = k),
      (l.isMAIBASalesHandoffFormRequest = I),
      (l.withoutMAIBASalesHandoffContact = T),
      (l.parseMAIBASalesHandoffBooking = D),
      (l.buildMAIBASalesHandoffCreateInput = N),
      (l.buildMAIBASalesHandoffUpdateInput = M),
      (l.buildMAIBASalesHandoffBookedMessage = w),
      (l.rememberMAIBASalesHandoffPhone = A),
      (l.withMAIBASalesHandoffPhone = F),
      (l.withMAIBASalesHandoffPrefill = O),
      (l.logMAIBASalesHandoffImpression = H),
      (l.logMAIBASalesHandoffAction = G));
  },
  98,
);
