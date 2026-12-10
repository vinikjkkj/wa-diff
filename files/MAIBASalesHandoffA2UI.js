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
      s = "maiba_sales_handoff.cancel",
      u = "sales_handoff_booked",
      c = "sales_handoff_canceled",
      d = "sales_handoff_channel_selected",
      m = "sales-handoff-picker",
      p = "channel",
      _ = "sales-handoff-confirm",
      f = new Set([
        "sales-handoff-booked",
        "sales-handoff-cancel",
        "sales-handoff-existing",
        "sales-handoff-requested",
      ]),
      g = "{phone}",
      h = new Set([d, "sales_handoff_reschedule"]),
      y = [
        ["FULL_NAME", "full_name"],
        ["COMPANY_NAME", "business_name"],
        ["PHONE", "phone"],
        ["EMAIL", "email"],
      ],
      C = y.map(function (e) {
        var t = e[0];
        return t;
      }),
      b = new Set(
        y.map(function (e) {
          var t = e[1];
          return t;
        }),
      ),
      v = {
        entry_point: "ADS_MANAGER_AI",
        lead_source: "ads_manager_ai_in_chat",
        surface: "ADS_MANAGER",
      },
      S = null;
    function R(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return "";
      var n = e[t];
      return typeof n == "string" ? n.trim() : "";
    }
    function L(e) {
      return e === "call_me"
        ? "call_me"
        : e === "chat"
          ? "chat"
          : e === "schedule"
            ? "schedule"
            : null;
    }
    function E(e) {
      return e === "SCHEDULE_CALL"
        ? "SCHEDULE_CALL"
        : e === "TI_LIVE_CALL"
          ? "TI_LIVE_CALL"
          : e === "TI_LIVE_CHAT"
            ? "TI_LIVE_CHAT"
            : null;
    }
    function k(e) {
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
    function I(e) {
      var t = /^(\d+)-(\d+)$/.exec(e);
      if (t == null) return null;
      var n = Number(t[1]),
        r = Number(t[2]);
      return r > n ? { end: r, start: n } : null;
    }
    function T(e) {
      return e === _;
    }
    function D(e) {
      return e != null && h.has(e);
    }
    function x(t, n) {
      var r = t.event,
        o = r == null ? void 0 : r.context;
      if (!T(n) || r == null || o == null || r.name === e) return t;
      var a = {};
      for (var i of Object.keys(o)) b.has(i) || (a[i] = o[i]);
      return { event: babelHelpers.extends({}, r, { context: a }) };
    }
    function $(e) {
      var t = L(R(e, "channel")),
        n = E(R(e, "channel_type")),
        r = R(e, "ad_account_id"),
        o = R(e, "program"),
        a = R(e, "reschedule_connection_id");
      if (t == null || n == null || r === "" || (o === "" && a === ""))
        return null;
      var i = null;
      if (t === "schedule" && ((i = I(R(e, "slot_start"))), i == null))
        return null;
      var l = R(e, "sub_program");
      return {
        adAccountID: r,
        channel: t,
        channelType: n,
        contact: {
          businessName: R(e, "business_name"),
          email: R(e, "email"),
          fullName: R(e, "full_name"),
          phone: R(e, "phone"),
        },
        conversationID: R(e, "conversation_id"),
        program: o,
        rescheduleConnectionID: a === "" ? null : a,
        slot: i,
        subProgram: l === "" ? null : l,
        timezone: R(e, "timezone"),
      };
    }
    function P(e) {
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
    function N(e) {
      return babelHelpers.extends({}, v, {
        sub_lead_source: e === "" ? null : e,
      });
    }
    function M(e) {
      var t = e.slot;
      return t == null ? null : { end_time: t.end, start_time: t.start };
    }
    function w(e, t) {
      return {
        ad_account_id: e.adAccountID,
        advertiser_id: t,
        channel_type: e.channelType,
        contact: P(e),
        program: e.program,
        selected_timezone: e.slot == null ? null : e.timezone,
        source_tracking: N(e.conversationID),
        sub_program: e.subProgram,
        timeframe: M(e),
      };
    }
    function A(e, t) {
      return {
        connection_id: t,
        contact: P(e),
        source_tracking: N(e.conversationID),
        timeframe: M(e),
      };
    }
    function F(e) {
      var t = R(e, "connection_id");
      return t === ""
        ? null
        : { connectionID: t, conversationID: R(e, "conversation_id") };
    }
    function O(e) {
      return {
        connection_id: e.connectionID,
        source_tracking: N(e.conversationID),
      };
    }
    function B(e, t, n) {
      var r,
        o = I(R(e, "slot_start")),
        a = {
          action_name: u,
          context: {
            channel: (r = L(R(e, "channel"))) != null ? r : "call_me",
            connection_id: t != null ? t : "",
            slot_start: o == null ? "" : String(o.start),
          },
          surface_id: n,
          type: "a2ui_action",
        };
      return "[System: A2UI] " + JSON.stringify(a);
    }
    function W(e, t) {
      var n = {
        action_name: c,
        context: { connection_id: e != null ? e : "" },
        surface_id: t,
        type: "a2ui_action",
      };
      return "[System: A2UI] " + JSON.stringify(n);
    }
    function q(e, t) {
      S = t === "" ? null : { connectionID: e, phone: t };
    }
    function U(e) {
      var t;
      if (!f.has((t = e.surfaceId) != null ? t : "")) return null;
      var n = e.dataModel,
        r = n.connection_id,
        o = n.summary_with_phone,
        a = S;
      return a == null || a.connectionID !== r || typeof o != "string"
        ? null
        : babelHelpers.extends({}, e, {
            dataModel: babelHelpers.extends({}, e.dataModel, {
              summary: o.replace(g, a.phone),
            }),
          });
    }
    function V(e, t) {
      var n = babelHelpers.extends({}, e);
      for (var r of y) {
        var o = r[0],
          a = r[1],
          i = t.get(o);
        i != null && i !== "" && (n[a] == null || n[a] === "") && (n[a] = i);
      }
      return n;
    }
    function H(e) {
      return {
        entryPoint: v.entry_point,
        leadSource: v.lead_source,
        subLeadSource: e == null || e === "" ? void 0 : e,
        surface: v.surface,
      };
    }
    function G(e) {
      return e === "" ? null : e;
    }
    function z(e) {
      return JSON.stringify({
        is_reschedule: R(e, "reschedule_connection_id") !== "",
      });
    }
    function j(e) {
      var t,
        n,
        r = [],
        o =
          (t = (n = e.componentMap.get(p)) == null ? void 0 : n.options) != null
            ? t
            : [];
      for (var a of o) {
        var i = typeof a.value == "string" ? L(a.value) : null;
        i != null && r.push(k(i));
      }
      return r;
    }
    function K(t) {
      for (var n of t.componentMap.values()) {
        var r,
          o = (r = n.action) == null ? void 0 : r.event;
        if (o != null && o.name === e) return o.context;
      }
      return null;
    }
    function Q(e, t, n, a, i) {
      var l = e.surfaceId,
        s = l === m;
      if (
        !(
          l == null ||
          (!s && !T(l)) ||
          !o("MAIBAActionabilityBannerImpressionDedup").claimBannerImpression(
            t,
            n,
            a,
            l,
          )
        )
      ) {
        var u = H(t);
        if (s) {
          r("logMetaProEngagementImpression")(u, "banner", {
            ad_account_id: G(i),
            channels: j(e),
          });
          return;
        }
        var c = K(e),
          d = E(R(c, "channel_type"));
        r("logMetaProEngagementImpression")(u, "form", {
          ad_account_id: G(i),
          channels: d == null ? null : [d],
          form_metadata: z(c),
        });
      }
    }
    function X(t, n, o, a) {
      if (t === d) {
        var i = L(R(n, "channel"));
        r("logMetaProEngagementClick")(H(o), "banner", {
          ad_account_id: G(a),
          channels: i == null ? null : [k(i)],
          ui_element: "connect_with_meta_pro",
        });
        return;
      }
      t === e &&
        r("logMetaProEngagementSubmit")(H(o), "form", {
          ad_account_id: G(a),
          channel: E(R(n, "channel_type")),
          form_metadata: z(n),
        });
    }
    ((l.SALES_HANDOFF_COMPLETE_ACTION = e),
      (l.SALES_HANDOFF_CANCEL_ACTION = s),
      (l.SALES_HANDOFF_PREFILL_FIELDS = C),
      (l.isMAIBASalesHandoffConfirmSurface = T),
      (l.isMAIBASalesHandoffFormRequest = D),
      (l.withoutMAIBASalesHandoffContact = x),
      (l.parseMAIBASalesHandoffBooking = $),
      (l.buildMAIBASalesHandoffCreateInput = w),
      (l.buildMAIBASalesHandoffUpdateInput = A),
      (l.parseMAIBASalesHandoffCancellation = F),
      (l.buildMAIBASalesHandoffCancelInput = O),
      (l.buildMAIBASalesHandoffBookedMessage = B),
      (l.buildMAIBASalesHandoffCanceledMessage = W),
      (l.rememberMAIBASalesHandoffPhone = q),
      (l.withMAIBASalesHandoffPhone = U),
      (l.withMAIBASalesHandoffPrefill = V),
      (l.logMAIBASalesHandoffImpression = Q),
      (l.logMAIBASalesHandoffAction = X));
  },
  98,
);
