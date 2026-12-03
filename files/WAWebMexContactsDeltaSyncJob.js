__d(
  "WAWebMexContactsDeltaSyncJob",
  [
    "WAWebBackendErrors",
    "WAWebMexClient",
    "WAWebMexContactsDeltaSyncJobMutation.graphql",
    "WAWebWidFactory",
    "uniqueBy",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebMexContactsDeltaSyncJobMutation.graphql")),
      u = 1e3;
    async function c(e) {
      var t,
        n = e.context,
        a = e.phoneAdds,
        i = e.removes,
        l = e.usernameAdds,
        c = [].concat(
          r("uniqueBy")(a, function (e) {
            return e;
          }).map(d),
          r("uniqueBy")(l, function (e) {
            return e.toString();
          }).map(p),
        ),
        g = await o("WAWebMexClient").fetchQuery(s, {
          input: {
            primary_contacts_add: c.length > 0 ? c : null,
            primary_contacts_remove: i.length > 0 ? i.map(_) : null,
            context: n,
          },
        }),
        y = g.xwa2_contacts_delta_sync;
      if (y == null)
        throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
          500,
          "xwa2_contacts_delta_sync null",
        );
      var C = new Map(),
        b = new Map(),
        v = !1;
      ((t = y.results) != null ? t : []).forEach(function (e) {
        var t = e.detail;
        e: {
          var n = t;
          if (
            ((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.__typename === "XWA2PrimaryContactPhoneSyncOutput"
          ) {
            var r = n;
            C.set(r.raw_pn, e);
            break e;
          }
          if (
            ((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.__typename === "XWA2UsernameSyncOutput"
          ) {
            e.client_cached_lid != null && b.set(e.client_cached_lid, e);
            break e;
          }
          {
            v = v || e.failed;
            break e;
          }
        }
      });
      var S = y.retry_after_seconds;
      return {
        phoneOutcomes: a.map(function (e) {
          return f(C.get(m(e)));
        }),
        usernameOutcomes: new Map(
          l.map(function (e) {
            return [e, h(b.get(e.toString()))];
          }),
        ),
        removeFailed: v,
        retryAfterMs: S != null && S > 0 ? S * u : null,
      };
    }
    function d(e) {
      return { phone: { raw_pn: m(e) } };
    }
    function m(e) {
      return e.startsWith("+") ? e : "+" + e;
    }
    function p(e) {
      return { username: { client_cached_lid: e.toString() } };
    }
    function _(e) {
      return {
        lid: e.lid != null ? e.lid.toString() : null,
        normalized_phone: e.normalizedPhone,
      };
    }
    function f(e) {
      return e == null || e.failed
        ? { type: "failed" }
        : (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "XWA2PrimaryContactPhoneSyncOutput"
            ) {
              var t = e;
              return g(t.phone_status, t.lid, t.normalized_phone);
            }
            return { type: "failed" };
          })(e.detail);
    }
    function g(e, t, n) {
      return e === "IN"
        ? t == null
          ? { type: "on_whatsapp_without_lid" }
          : {
              type: "resolved",
              lid: o("WAWebWidFactory").asUserLidOrThrow(
                o("WAWebWidFactory").createUserWidOrThrow(t, "lid"),
              ),
              normalizedPhone: n,
            }
        : e === "OUT"
          ? { type: "not_on_whatsapp" }
          : e === "INVALID"
            ? { type: "invalid" }
            : { type: "failed" };
    }
    function h(e) {
      return e == null || e.failed
        ? "failed"
        : (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "XWA2UsernameSyncOutput"
            ) {
              var t = e;
              return y(t.username_status);
            }
            return "failed";
          })(e.detail);
    }
    function y(e) {
      return e === "IN"
        ? "on_whatsapp"
        : e === "OUT"
          ? "not_on_whatsapp"
          : "failed";
    }
    l.mexContactsDeltaSync = c;
  },
  98,
);
