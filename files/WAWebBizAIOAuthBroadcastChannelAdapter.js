__d(
  "WAWebBizAIOAuthBroadcastChannelAdapter",
  ["WAWebBizAIOAuthCallbackEventBus"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "wa_web_biz_ai_oauth_complete",
      s = "wa_web_biz_ai_oauth_channel",
      u = "https://b.whatsapp.com/oauth/biz_ai_redirect",
      c = "access_denied",
      d = "zoho_bookings_no_account",
      m = !1;
    function p(t) {
      var n = t.data;
      if (
        !(
          typeof n != "object" ||
          n == null ||
          n.message !== e ||
          t.origin !== window.location.origin
        )
      ) {
        var r = n.bizaiNonce,
          a = n.code,
          i = n.connectionId,
          l = n.error,
          s = n.errorData,
          u = n.pluginId,
          c = n.state;
        if (!(typeof c != "string" || !c)) {
          var d = null,
            m = _({
              bizaiNonce: r,
              connectionId: i,
              error: l,
              errorData: s,
              pluginId: u,
              state: c,
            });
          (m != null
            ? (d = { callbackUrl: m, code: null, error: null, state: c })
            : typeof l == "string" && l !== ""
              ? (d = { code: null, error: l, state: c })
              : typeof a == "string" && a !== ""
                ? (d = { code: a, error: null, state: c })
                : typeof u == "string" &&
                  u !== "" &&
                  (d = {
                    code: null,
                    error: "brokered_callback_incomplete",
                    state: c,
                  }),
            d != null &&
              o(
                "WAWebBizAIOAuthCallbackEventBus",
              ).WAWebBizAIOAuthCallbackEventBus.trigger(
                o("WAWebBizAIOAuthCallbackEventBus").BizAIOAuthCallbackEvent
                  .BIZ_AI_OAUTH_CALLBACK,
                d,
              ));
        }
      }
    }
    function _(e) {
      var t = e.bizaiNonce,
        n = e.connectionId,
        r = e.error,
        o = e.errorData,
        a = e.pluginId,
        i = e.state;
      if (typeof a != "string" || a === "" || typeof n != "string" || n === "")
        return null;
      var l = typeof r == "string" && r !== "";
      if (((typeof t != "string" || t === "") && !l) || (r === c && f(o) !== d))
        return null;
      var s = new URL(u);
      return (
        s.searchParams.set("state", i),
        s.searchParams.set("plugin_id", a),
        typeof t == "string" &&
          t !== "" &&
          s.searchParams.set("bizai_nonce", t),
        s.searchParams.set("connectionId", n),
        typeof r == "string" &&
          r !== "" &&
          (s.searchParams.set("error", r),
          typeof o == "string" &&
            o !== "" &&
            s.searchParams.set("errorData", o)),
        s.toString()
      );
    }
    function f(e) {
      if (typeof e != "string" || e === "") return null;
      try {
        var t = JSON.parse(e);
        return t != null && typeof t == "object" && typeof t.key == "string"
          ? t.key
          : null;
      } catch (e) {
        return null;
      }
    }
    function g() {
      if (!m && self.BroadcastChannel != null) {
        var e = new self.BroadcastChannel(s);
        (e.addEventListener("message", p), (m = !0));
      }
    }
    ((l.handleBizAIOAuthMessage = p), (l.ensureInstalled = g));
  },
  98,
);
