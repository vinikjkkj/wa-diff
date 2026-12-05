__d(
  "WAWebMexUsync",
  [
    "WAWebBackendErrors",
    "WAWebMexClient",
    "WAWebMexUsyncQuery.graphql",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e !== void 0 ? e : (e = n("WAWebMexUsyncQuery.graphql"));
    async function u(e) {
      try {
        var t = e.users.filter(function (e) {
          var t = e.jid;
          return o("WAWebWidFactory").createWid(t).isEligibleForUSync();
        });
        if (t.length) {
          var n = c(e.withoutRetry),
            r = await n(s, {
              input: { query_input: t, telemetry: e.telemetry },
              include_username: e.fetch.username === !0,
              include_country_code: e.fetch.country_code === !0,
              include_orgs: e.fetch.orgs === !0,
            });
          if (r.xwa2_fetch_wa_users != null)
            return { response: r.xwa2_fetch_wa_users, error: null };
        }
        return {
          response: null,
          error: d({
            backoffMs: null,
            code: 500,
            retryable: !0,
            text: "xwa2_fetch_wa_users null",
          }),
        };
      } catch (e) {
        if (e instanceof o("WAWebBackendErrors").ServerStatusCodeError) {
          var a =
            e instanceof o("WAWebBackendErrors").MexServerStatusCodeError
              ? { backoffMs: e.backoffMs, retryable: e.retryable !== !1 }
              : { backoffMs: null, retryable: !0 };
          return {
            response: null,
            error: d({
              backoffMs: a.backoffMs,
              code: e.statusCode,
              retryable: a.retryable,
              text: e.message,
            }),
          };
        }
        throw e;
      }
    }
    function c(e) {
      return e === !0
        ? o("WAWebMexClient").fetchQueryWithoutRetry
        : o("WAWebMexClient").fetchQuery;
    }
    function d(e) {
      var t = e.backoffMs,
        n = e.code,
        r = e.retryable,
        o = e.text;
      return { backoffMs: t, code: n, retryable: r, text: o };
    }
    l.mexUsyncQuery = u;
  },
  98,
);
