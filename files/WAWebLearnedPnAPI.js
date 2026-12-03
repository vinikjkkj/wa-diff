__d(
  "WAWebLearnedPnAPI",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebApiContactUsernameFields",
    "WAWebApiVerifiedBusinessName",
    "WAWebFetchLearnedPnStateJob",
    "WAWebLearnedPnState",
    "WAWebLearnedPnStateCache",
    "WAWebLidAwareContactsDB",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map();
    async function u(e) {
      if (
        !o("WAWebABProps").getABPropConfigValue(
          "username_pn_sharing_receiver_enabled",
        )
      )
        return null;
      var t = o("WAWebLearnedPnStateCache").getLearnedPnStateCacheEntry(e);
      if (t != null) return t.state;
      var n = await r("WAWebLidAwareContactsDB").get(e.toString());
      return n == null
        ? null
        : ((await d(n)) && m(e, n.learnedPnState), n.learnedPnState);
    }
    async function c(e) {
      var t, n;
      if (
        o("WAWebABProps").getABPropConfigValue(
          "username_pn_sharing_receiver_enabled",
        )
      ) {
        if (s.has(e)) {
          s.set(e, !0);
          return;
        }
        var a = await r("WAWebLidAwareContactsDB").get(e.toString());
        a == null ||
          !(await d(a)) ||
          s.has(e) ||
          p(
            e,
            (t =
              (n = o("WAWebLearnedPnStateCache").getLearnedPnStateCacheEntry(
                e,
              )) == null
                ? void 0
                : n.state) != null
              ? t
              : a.learnedPnState,
          );
      }
    }
    async function d(e) {
      var t = o("WAWebWidFactory").createUserLidOrThrow(e.id);
      return (
        !o("WAWebUserUtils").isMeAccount(t) &&
        o("WAWebApiContactUsernameFields").hasActiveUsername(e) &&
        (await o(
          "WAWebApiVerifiedBusinessName",
        ).getVerifiedBusinessNameRecordLidAware(t)) == null
      );
    }
    function m(e, t) {
      s.has(e) ||
        o("WAWebLearnedPnStateCache").getLearnedPnStateCacheEntry(e) != null ||
        p(e, t);
    }
    function p(e, t) {
      (s.set(e, !1),
        o("WAWebFetchLearnedPnStateJob")
          .fetchLearnedPnStateJob(e)
          .then(function (n) {
            f(e, t, n);
          })
          .catch(_)
          .finally(function () {
            var t = s.get(e) === !0;
            (s.delete(e), t && c(e).catch(_));
          }));
    }
    function _(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[pn-sharing] fetching the learned phone number state failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("pn-sharing-fetch-learned-state-failed", { sampling: 0.01 });
    }
    function f(e, t, n) {
      if (n.success) {
        o("WAWebLearnedPnStateCache").setLearnedPnStateCacheEntry(
          e,
          o("WAWebLearnedPnState").learnedPnStateFromFetch(n.value),
        );
        return;
      }
      o("WAWebLearnedPnStateCache").setLearnedPnStateCacheEntry(
        e,
        t != null ? t : o("WAWebLearnedPnState").LearnedPnState.Hidden,
      );
    }
    ((l.getLearnedPnStateAndRefetchIfStale = u),
      (l.forceFetchLearnedPnState = c));
  },
  98,
);
