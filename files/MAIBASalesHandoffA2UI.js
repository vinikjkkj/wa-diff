__d(
  "MAIBASalesHandoffA2UI",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "maiba_sales_handoff.complete",
      l = "sales_handoff_booked",
      s = "sales-handoff-confirm",
      u = new Set([
        "sales-handoff-booked",
        "sales-handoff-existing",
        "sales-handoff-requested",
      ]),
      c = "{phone}",
      d = new Set([
        "sales_handoff_channel_selected",
        "sales_handoff_reschedule",
      ]),
      m = [
        ["FULL_NAME", "full_name"],
        ["COMPANY_NAME", "business_name"],
        ["PHONE", "phone"],
        ["EMAIL", "email"],
      ],
      p = m.map(function (e) {
        var t = e[0];
        return t;
      }),
      _ = new Set(
        m.map(function (e) {
          var t = e[1];
          return t;
        }),
      ),
      f = {
        entry_point: "ADS_MANAGER_AI",
        lead_source: "ads_manager_ai_in_chat",
        surface: "ADS_MANAGER",
      },
      g = null;
    function h(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return "";
      var n = e[t];
      return typeof n == "string" ? n.trim() : "";
    }
    function y(e) {
      return e === "call_me"
        ? "call_me"
        : e === "chat"
          ? "chat"
          : e === "schedule"
            ? "schedule"
            : null;
    }
    function C(e) {
      return e === "SCHEDULE_CALL"
        ? "SCHEDULE_CALL"
        : e === "TI_LIVE_CALL"
          ? "TI_LIVE_CALL"
          : e === "TI_LIVE_CHAT"
            ? "TI_LIVE_CHAT"
            : null;
    }
    function b(e) {
      var t = /^(\d+)-(\d+)$/.exec(e);
      if (t == null) return null;
      var n = Number(t[1]),
        r = Number(t[2]);
      return r > n ? { end: r, start: n } : null;
    }
    function v(e) {
      return e === s;
    }
    function S(e) {
      return e != null && d.has(e);
    }
    function R(t, n) {
      var r = t.event,
        o = r == null ? void 0 : r.context;
      if (!v(n) || r == null || o == null || r.name === e) return t;
      var a = {};
      for (var i of Object.keys(o)) _.has(i) || (a[i] = o[i]);
      return { event: babelHelpers.extends({}, r, { context: a }) };
    }
    function L(e) {
      var t = y(h(e, "channel")),
        n = C(h(e, "channel_type")),
        r = h(e, "ad_account_id"),
        o = h(e, "program"),
        a = h(e, "reschedule_connection_id");
      if (t == null || n == null || r === "" || (o === "" && a === ""))
        return null;
      var i = null;
      if (t === "schedule" && ((i = b(h(e, "slot_start"))), i == null))
        return null;
      var l = h(e, "sub_program");
      return {
        adAccountID: r,
        channel: t,
        channelType: n,
        contact: {
          businessName: h(e, "business_name"),
          email: h(e, "email"),
          fullName: h(e, "full_name"),
          phone: h(e, "phone"),
        },
        conversationID: h(e, "conversation_id"),
        program: o,
        rescheduleConnectionID: a === "" ? null : a,
        slot: i,
        subProgram: l === "" ? null : l,
        timezone: h(e, "timezone"),
      };
    }
    function E(e) {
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
    function k(e) {
      return babelHelpers.extends({}, f, {
        sub_lead_source: e.conversationID === "" ? null : e.conversationID,
      });
    }
    function I(e) {
      var t = e.slot;
      return t == null ? null : { end_time: t.end, start_time: t.start };
    }
    function T(e, t) {
      return {
        ad_account_id: e.adAccountID,
        advertiser_id: t,
        channel_type: e.channelType,
        contact: E(e),
        program: e.program,
        selected_timezone: e.slot == null ? null : e.timezone,
        source_tracking: k(e),
        sub_program: e.subProgram,
        timeframe: I(e),
      };
    }
    function D(e, t) {
      return {
        connection_id: t,
        contact: E(e),
        source_tracking: k(e),
        timeframe: I(e),
      };
    }
    function x(e, t, n) {
      var r,
        o = b(h(e, "slot_start")),
        a = {
          action_name: l,
          context: {
            channel: (r = y(h(e, "channel"))) != null ? r : "call_me",
            connection_id: t != null ? t : "",
            slot_start: o == null ? "" : String(o.start),
          },
          surface_id: n,
          type: "a2ui_action",
        };
      return "[System: A2UI] " + JSON.stringify(a);
    }
    function $(e, t) {
      g = t === "" ? null : { connectionID: e, phone: t };
    }
    function P(e) {
      var t;
      if (!u.has((t = e.surfaceId) != null ? t : "")) return null;
      var n = e.dataModel,
        r = n.connection_id,
        o = n.summary_with_phone,
        a = g;
      return a == null || a.connectionID !== r || typeof o != "string"
        ? null
        : babelHelpers.extends({}, e, {
            dataModel: babelHelpers.extends({}, e.dataModel, {
              summary: o.replace(c, a.phone),
            }),
          });
    }
    function N(e, t) {
      var n = babelHelpers.extends({}, e);
      for (var r of m) {
        var o = r[0],
          a = r[1],
          i = t.get(o);
        i != null && i !== "" && (n[a] == null || n[a] === "") && (n[a] = i);
      }
      return n;
    }
    ((i.SALES_HANDOFF_COMPLETE_ACTION = e),
      (i.SALES_HANDOFF_PREFILL_FIELDS = p),
      (i.isMAIBASalesHandoffConfirmSurface = v),
      (i.isMAIBASalesHandoffFormRequest = S),
      (i.withoutMAIBASalesHandoffContact = R),
      (i.parseMAIBASalesHandoffBooking = L),
      (i.buildMAIBASalesHandoffCreateInput = T),
      (i.buildMAIBASalesHandoffUpdateInput = D),
      (i.buildMAIBASalesHandoffBookedMessage = x),
      (i.rememberMAIBASalesHandoffPhone = $),
      (i.withMAIBASalesHandoffPhone = P),
      (i.withMAIBASalesHandoffPrefill = N));
  },
  66,
);
