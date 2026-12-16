__d(
  "WAWebMexContactDiscoveryJob",
  [
    "WAWebBackendErrors",
    "WAWebMexClient",
    "WAWebMexContactDiscoveryJobQuery.graphql",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0 ? e : (e = n("WAWebMexContactDiscoveryJobQuery.graphql")),
      u = 1e3;
    async function c(e) {
      var t = e.contacts,
        n = e.context,
        r = new Map();
      t.forEach(function (e) {
        var t = d(e);
        r.has(t) || r.set(t, e);
      });
      var a = await o("WAWebMexClient").fetchQuery(s, {
          input: { contacts: Array.from(r.values()).map(_), context: n },
        }),
        i = a.xwa2_contact_discovery;
      if (i == null)
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
          500,
          "xwa2_contact_discovery null",
        );
      var l = new Map();
      i.results.forEach(function (e) {
        var t = p(e.detail);
        t != null && l.set(t.key, { result: e, detail: t });
      });
      var c = i.retry_after_seconds;
      return {
        outcomes: t.map(function (e) {
          var t = d(e),
            n = l.get(t);
          return n == null || !m(e, r.get(t))
            ? { type: "failed" }
            : f(e, n.result, n.detail);
        }),
        retryAfterMs: c != null && c > 0 ? c * u : null,
      };
    }
    function d(e) {
      return e.kind === "phone" ? "pn:" + e.rawPn : "un:" + e.rawUsername;
    }
    function m(e, t) {
      var n, r, o, a;
      return e.kind !== "username" || t == null || t.kind !== "username"
        ? !0
        : ((n = e.pin) != null ? n : null) ===
            ((r = t.pin) != null ? r : null) &&
            ((o = e.cachedLid) == null ? void 0 : o.toString()) ===
              ((a = t.cachedLid) == null ? void 0 : a.toString());
    }
    function p(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "XWA2PhoneDiscoveryOutput"
        ) {
          var t = e;
          return {
            key: "pn:" + t.raw_pn,
            status: t.phone_status,
            normalizedPhone: t.normalized_phone,
            displayUsername: null,
            usernameError: null,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "XWA2UsernameDiscoveryOutput"
        ) {
          var n = e;
          return {
            key: "un:" + n.raw_un,
            status: n.username_status,
            normalizedPhone: null,
            displayUsername: n.display_username,
            usernameError: n.error,
          };
        }
        return null;
      })(e);
    }
    function _(e) {
      var t,
        n = e.cachedLid != null ? e.cachedLid.toString() : null;
      return e.kind === "phone"
        ? { phone: { raw_pn: e.rawPn }, client_cached_lid: n }
        : {
            username: {
              raw_un: e.rawUsername,
              pin: (t = e.pin) != null ? t : null,
            },
            client_cached_lid: n,
          };
    }
    function f(e, t, n) {
      if (n.usernameError != null) {
        var r = h(n.usernameError);
        return r != null
          ? { type: "username_error", error: r }
          : { type: "failed" };
      }
      return t.failed
        ? { type: "failed" }
        : n.status === "IN"
          ? t.lid == null
            ? { type: "withheld", normalizedPhone: n.normalizedPhone }
            : g(e, t.lid, n, t.non_e2ee_account_type)
          : n.status === "OUT"
            ? { type: "not_on_whatsapp" }
            : n.status === "INVALID"
              ? { type: "invalid" }
              : { type: "failed" };
    }
    function g(e, t, n, r) {
      var a = o("WAWebWidFactory").asUserLidOrThrow(
          o("WAWebWidFactory").createUserWidOrThrow(t, "lid"),
        ),
        i = e.cachedLid;
      return babelHelpers.extends(
        {
          type: "resolved",
          lid: a,
          lidChanged: i != null && !i.equals(a),
          normalizedPhone: n.normalizedPhone,
          displayUsername: n.displayUsername,
        },
        r === "WORK" ? { isWorkAccount: !0 } : {},
      );
    }
    function h(e) {
      return e === "PIN_REQUIRED"
        ? "PIN_REQUIRED"
        : e === "REQUESTOR_RATE_OVERLIMIT"
          ? "REQUESTOR_RATE_OVERLIMIT"
          : e === "REQUESTEE_RATE_OVERLIMIT"
            ? "REQUESTEE_RATE_OVERLIMIT"
            : null;
    }
    l.mexContactDiscovery = c;
  },
  98,
);
