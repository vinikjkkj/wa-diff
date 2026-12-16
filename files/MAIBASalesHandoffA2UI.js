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
      m = "sales-handoff-",
      p = "sales-handoff-picker",
      _ = "channel",
      f = "sales-handoff-confirm",
      g = new Set([
        "sales-handoff-booked",
        "sales-handoff-cancel",
        "sales-handoff-existing",
        "sales-handoff-requested",
      ]),
      h = "{phone}",
      y = new Set([d, "sales_handoff_reschedule"]),
      C = [
        ["FULL_NAME", "full_name"],
        ["COMPANY_NAME", "business_name"],
        ["PHONE", "phone"],
        ["EMAIL", "email"],
      ],
      b = C.map(function (e) {
        var t = e[0];
        return t;
      }),
      v = new Set(
        C.map(function (e) {
          var t = e[1];
          return t;
        }),
      ),
      S = {
        entry_point: "ADS_MANAGER_AI",
        lead_source: "ads_manager_ai_in_chat",
        surface: "ADS_MANAGER",
      },
      R = null;
    function L(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return "";
      var n = e[t];
      return typeof n == "string" ? n.trim() : "";
    }
    function E(e) {
      return e === "call_me"
        ? "call_me"
        : e === "chat"
          ? "chat"
          : e === "schedule"
            ? "schedule"
            : null;
    }
    function k(e) {
      return e === "SCHEDULE_CALL"
        ? "SCHEDULE_CALL"
        : e === "TI_LIVE_CALL"
          ? "TI_LIVE_CALL"
          : e === "TI_LIVE_CHAT"
            ? "TI_LIVE_CHAT"
            : null;
    }
    function I(e) {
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
    function T(e) {
      var t = /^(\d+)-(\d+)$/.exec(e);
      if (t == null) return null;
      var n = Number(t[1]),
        r = Number(t[2]);
      return r > n ? { end: r, start: n } : null;
    }
    function D(e) {
      return e != null && e.startsWith(m);
    }
    function x(e) {
      return e === f;
    }
    function $(e) {
      return e != null && y.has(e);
    }
    function P(t, n) {
      var r = t.event,
        o = r == null ? void 0 : r.context;
      if (!x(n) || r == null || o == null || r.name === e) return t;
      var a = {};
      for (var i of Object.keys(o)) v.has(i) || (a[i] = o[i]);
      return { event: babelHelpers.extends({}, r, { context: a }) };
    }
    function N(e) {
      var t = E(L(e, "channel")),
        n = k(L(e, "channel_type")),
        r = L(e, "ad_account_id"),
        o = L(e, "program"),
        a = L(e, "reschedule_connection_id");
      if (t == null || n == null || r === "" || (o === "" && a === ""))
        return null;
      var i = null;
      if (t === "schedule" && ((i = T(L(e, "slot_start"))), i == null))
        return null;
      var l = L(e, "sub_program");
      return {
        adAccountID: r,
        channel: t,
        channelType: n,
        contact: {
          businessName: L(e, "business_name"),
          email: L(e, "email"),
          fullName: L(e, "full_name"),
          phone: L(e, "phone"),
        },
        conversationID: L(e, "conversation_id"),
        program: o,
        rescheduleConnectionID: a === "" ? null : a,
        slot: i,
        subProgram: l === "" ? null : l,
        timezone: L(e, "timezone"),
      };
    }
    function M(e) {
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
    function w(e) {
      return babelHelpers.extends({}, S, {
        sub_lead_source: e === "" ? null : e,
      });
    }
    function A(e) {
      var t = e.slot;
      return t == null ? null : { end_time: t.end, start_time: t.start };
    }
    function F(e, t) {
      return {
        ad_account_id: e.adAccountID,
        advertiser_id: t,
        channel_type: e.channelType,
        contact: M(e),
        program: e.program,
        selected_timezone: e.slot == null ? null : e.timezone,
        source_tracking: w(e.conversationID),
        sub_program: e.subProgram,
        timeframe: A(e),
      };
    }
    function O(e, t) {
      return {
        connection_id: t,
        contact: M(e),
        source_tracking: w(e.conversationID),
        timeframe: A(e),
      };
    }
    function B(e) {
      var t = L(e, "connection_id");
      return t === ""
        ? null
        : { connectionID: t, conversationID: L(e, "conversation_id") };
    }
    function W(e) {
      return {
        connection_id: e.connectionID,
        source_tracking: w(e.conversationID),
      };
    }
    function q(e, t, n) {
      var r,
        o = T(L(e, "slot_start")),
        a = {
          action_name: u,
          context: {
            channel: (r = E(L(e, "channel"))) != null ? r : "call_me",
            connection_id: t != null ? t : "",
            slot_start: o == null ? "" : String(o.start),
          },
          surface_id: n,
          type: "a2ui_action",
        };
      return "[System: A2UI] " + JSON.stringify(a);
    }
    function U(e, t) {
      var n = {
        action_name: c,
        context: { connection_id: e != null ? e : "" },
        surface_id: t,
        type: "a2ui_action",
      };
      return "[System: A2UI] " + JSON.stringify(n);
    }
    function V(e, t) {
      R = t === "" ? null : { connectionID: e, phone: t };
    }
    function H(e) {
      var t;
      if (!g.has((t = e.surfaceId) != null ? t : "")) return null;
      var n = e.dataModel,
        r = n.connection_id,
        o = n.summary_with_phone,
        a = R;
      return a == null || a.connectionID !== r || typeof o != "string"
        ? null
        : babelHelpers.extends({}, e, {
            dataModel: babelHelpers.extends({}, e.dataModel, {
              summary: o.replace(h, a.phone),
            }),
          });
    }
    function G(e, t) {
      var n = babelHelpers.extends({}, e);
      for (var r of C) {
        var o = r[0],
          a = r[1],
          i = t.get(o);
        i != null && i !== "" && (n[a] == null || n[a] === "") && (n[a] = i);
      }
      return n;
    }
    function z(e) {
      return {
        entryPoint: S.entry_point,
        leadSource: S.lead_source,
        subLeadSource: e == null || e === "" ? void 0 : e,
        surface: S.surface,
      };
    }
    function j(e) {
      return e === "" ? null : e;
    }
    function K(e) {
      return JSON.stringify({
        is_reschedule: L(e, "reschedule_connection_id") !== "",
      });
    }
    function Q(e) {
      var t,
        n,
        r = [],
        o =
          (t = (n = e.componentMap.get(_)) == null ? void 0 : n.options) != null
            ? t
            : [];
      for (var a of o) {
        var i = typeof a.value == "string" ? E(a.value) : null;
        i != null && r.push(I(i));
      }
      return r;
    }
    function X(t) {
      for (var n of t.componentMap.values()) {
        var r,
          o = (r = n.action) == null ? void 0 : r.event;
        if (o != null && o.name === e) return o.context;
      }
      return null;
    }
    function Y(e, t, n, a, i) {
      var l = e.surfaceId,
        s = l === p;
      if (
        !(
          l == null ||
          (!s && !x(l)) ||
          !o("MAIBAActionabilityBannerImpressionDedup").claimBannerImpression(
            t,
            n,
            a,
            l,
          )
        )
      ) {
        var u = z(t);
        if (s) {
          r("logMetaProEngagementImpression")(u, "banner", {
            ad_account_id: j(i),
            channels: Q(e),
          });
          return;
        }
        var c = X(e),
          d = k(L(c, "channel_type"));
        r("logMetaProEngagementImpression")(u, "form", {
          ad_account_id: j(i),
          channels: d == null ? null : [d],
          form_metadata: K(c),
        });
      }
    }
    function J(t, n, o, a) {
      if (t === d) {
        var i = E(L(n, "channel"));
        r("logMetaProEngagementClick")(z(o), "banner", {
          ad_account_id: j(a),
          channels: i == null ? null : [I(i)],
          ui_element: "connect_with_meta_pro",
        });
        return;
      }
      t === e &&
        r("logMetaProEngagementSubmit")(z(o), "form", {
          ad_account_id: j(a),
          channel: k(L(n, "channel_type")),
          form_metadata: K(n),
        });
    }
    ((l.SALES_HANDOFF_COMPLETE_ACTION = e),
      (l.SALES_HANDOFF_CANCEL_ACTION = s),
      (l.SALES_HANDOFF_PREFILL_FIELDS = b),
      (l.isMAIBASalesHandoffSurface = D),
      (l.isMAIBASalesHandoffConfirmSurface = x),
      (l.isMAIBASalesHandoffFormRequest = $),
      (l.withoutMAIBASalesHandoffContact = P),
      (l.parseMAIBASalesHandoffBooking = N),
      (l.buildMAIBASalesHandoffCreateInput = F),
      (l.buildMAIBASalesHandoffUpdateInput = O),
      (l.parseMAIBASalesHandoffCancellation = B),
      (l.buildMAIBASalesHandoffCancelInput = W),
      (l.buildMAIBASalesHandoffBookedMessage = q),
      (l.buildMAIBASalesHandoffCanceledMessage = U),
      (l.rememberMAIBASalesHandoffPhone = V),
      (l.withMAIBASalesHandoffPhone = H),
      (l.withMAIBASalesHandoffPrefill = G),
      (l.logMAIBASalesHandoffImpression = Y),
      (l.logMAIBASalesHandoffAction = J));
  },
  98,
);
