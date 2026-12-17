__d(
  "WAWebBizAiRelayClient",
  [
    "JSResourceForInteraction",
    "WAWebFetchAdAccountToken",
    "WAWebFetchWithAdAccountToken",
    "WAWebRelayEnvironment",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["signal"],
      s = null;
    async function u() {
      var e = await Promise.all([
          o("WAWebRelayEnvironment").requireRelayRuntime(),
          o("WAWebFetchAdAccountToken").fetchToken(),
          r("JSResourceForInteraction")("WAWebBizAiGraphQLQpl")
            .__setRef("WAWebBizAiRelayClient")
            .load(),
        ]),
        t = e[0],
        n = e[1],
        a = e[2].logBizAiGraphQLRequest;
      if (n.type !== "success")
        throw new (o("WAWebFetchWithAdAccountToken").FetchAdAccountTokenError)(
          n,
        );
      var i = n.token.bp_id;
      if (i == null || i === "")
        throw r("err")("The ad-account token has no business person ID");
      var l = s;
      if (l != null && l.actorID === i) return l.environment;
      var u = o("WAWebRelayEnvironment").createRelayEnvironment(t, {
        actorID: i,
        environmentType: "facebook",
        log: a,
        withAccessToken: function (t) {
          return o("WAWebFetchWithAdAccountToken").fetchWithAdAccountToken(
            function (e) {
              return t(e.token);
            },
          );
        },
      });
      return ((s = { actorID: i, environment: u }), u);
    }
    async function c(t, n, r) {
      r === void 0 && (r = {});
      var a = r,
        i = a.signal,
        l = babelHelpers.objectWithoutPropertiesLoose(a, e),
        s = await Promise.all([
          o("WAWebRelayEnvironment").requireRelayRuntime(),
          u(),
        ]),
        c = s[0].fetchQuery,
        d = s[1],
        m = c(d, t, n, l);
      return i == null
        ? m.toPromise()
        : new Promise(function (e, t) {
            var n = m.subscribe({
              complete: function () {
                return e(null);
              },
              error: t,
              next: e,
            });
            i.aborted
              ? n.unsubscribe()
              : i.addEventListener("abort", function () {
                  return n.unsubscribe();
                });
          });
    }
    async function d(e, t, n) {
      n === void 0 && (n = {});
      var r = await Promise.all([
          o("WAWebRelayEnvironment").requireRelayRuntime(),
          u(),
        ]),
        a = r[0].commitMutation,
        i = r[1];
      return new Promise(function (r, o) {
        a(
          i,
          babelHelpers.extends({ mutation: e, variables: t }, n, {
            onCompleted: r,
            onError: o,
          }),
        );
      });
    }
    ((l.getBizAiRelayEnvironment = u),
      (l.fetchQuery = c),
      (l.commitMutation = d));
  },
  98,
);
