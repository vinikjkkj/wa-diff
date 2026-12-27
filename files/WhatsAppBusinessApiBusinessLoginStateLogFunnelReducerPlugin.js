__d(
  "WhatsAppBusinessApiBusinessLoginStateLogFunnelReducerPlugin",
  ["DateTime", "QPLE2E", "WhatsAppBizxPlatformLoggerUtils", "qpl", "uniqueID"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1,
      s = o("WhatsAppBizxPlatformLoggerUtils").getUniqueLoggingID(
        "SU-" + Date.now(),
      ),
      u = {
        reduce: function (n, o) {
          var t,
            a,
            i,
            l,
            u,
            c,
            d,
            m,
            p,
            _,
            f,
            g,
            h,
            y,
            C,
            b,
            v = o.action,
            S = o.actionPayload,
            R =
              (t =
                (a = o.sessionKey) != null
                  ? a
                  : (i = n.funnelLog) == null
                    ? void 0
                    : i.sessionKey) != null
                ? t
                : r("uniqueID")(),
            L = [].concat(
              (l = (u = n.funnelLog) == null ? void 0 : u.actions) != null
                ? l
                : [],
              [v],
            ),
            E = !!((c = S == null ? void 0 : S.isMobile) != null
              ? c
              : (d = n.funnelLog) != null && d.isMobile),
            k =
              (m =
                (p = S == null ? void 0 : S.appID) != null
                  ? p
                  : (_ = n.funnelLog) == null
                    ? void 0
                    : _.appID) != null
                ? m
                : null,
            I =
              (f =
                (g = S == null ? void 0 : S.appName) != null
                  ? g
                  : (h = n.funnelLog) == null
                    ? void 0
                    : h.appName) != null
                ? f
                : null,
            T =
              (y =
                (C = S == null ? void 0 : S.appBusinessID) != null
                  ? C
                  : (b = n.funnelLog) == null
                    ? void 0
                    : b.appBusinessID) != null
                ? y
                : null,
            D = { string: {}, int: {}, bool: {}, string_array: { actions: L } },
            x = {
              sessionKey: R,
              appID: String(k),
              appName: String(I),
              appBusinessID: String(T),
              sessionUUID: s,
            },
            $ = {},
            P = { isMobile: E },
            N = { string: x, int: $, bool: P };
          ((D.string.sessionKey = R),
            S != null &&
              Object.entries(S).forEach(function (e) {
                var t = e[0],
                  n = e[1];
                typeof n == "string"
                  ? ((D.string[t] = n), (x[t] = n))
                  : typeof n == "number"
                    ? ((D.int[t] = n), ($[t] = n))
                    : typeof n == "boolean" && ((D.bool[t] = n), (P[t] = n));
              }),
            (S == null || S.appID == null || S.appBusinessID == null) &&
              (k != null && (D.string.appID = String(k)),
              I != null && (D.string.appName = String(I)),
              T != null && (D.string.appBusinessID = String(T))));
          var M =
            v === "WHATSAPP_SIGNUP_WELCOME_STEP"
              ? "start"
              : v === "FINISH"
                ? "end"
                : "none";
          return (
            r("QPLE2E").logPointDeprecated(
              r("qpl")._(777338387, "7273"),
              v,
              R,
              {
                timestamp: r("DateTime").now(e).getUnixTimestamp(),
                annotations: N,
                pointData: D,
                sessionMarker: M,
              },
            ),
            babelHelpers.extends({}, n, {
              funnelLog: {
                sessionKey: R,
                actions: L,
                appID: k != null ? String(k) : null,
                appName: I != null ? String(I) : null,
                appBusinessID: T != null ? String(T) : null,
                isMobile: E,
              },
            })
          );
        },
      },
      c = u;
    l.default = c;
  },
  98,
);
