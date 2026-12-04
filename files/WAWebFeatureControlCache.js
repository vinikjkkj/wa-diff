__d(
  "WAWebFeatureControlCache",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebAgentTransitionUtils",
    "WAWebBackendApi",
    "WAWebUserPrefsIndexedDBStorage",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "WAAuthorizedAgentFeatureControlPolicy";
    function u() {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(s);
    }
    function c() {
      var e;
      return (e = u()) == null ? void 0 : e.policy;
    }
    function d() {
      var e;
      return (e = u()) == null ? void 0 : e.lastFetchedAt;
    }
    function m() {
      var e;
      return ((e = u()) == null ? void 0 : e.isUserAA) === !0;
    }
    async function p(e) {
      var t = {
        policy: e,
        lastFetchedAt: o("WATimeUtils").unixTimeMs(),
        isUserAA: !0,
      };
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(s, t);
    }
    async function _() {
      var e,
        t,
        n = u();
      if ((n == null ? void 0 : n.isUserAA) !== !0) {
        var r = {
          policy: (e = n == null ? void 0 : n.policy) != null ? e : null,
          lastFetchedAt:
            (t = n == null ? void 0 : n.lastFetchedAt) != null ? t : null,
          isUserAA: !0,
        };
        await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(s, r);
      }
    }
    async function f() {
      await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.remove(s);
    }
    async function g() {
      var t = o("WAWebAgentTransitionUtils").getMeSmbOffboardingState();
      if (!(!m() && !t)) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[AAFC] account is no longer an authorized agent, clearing local state",
            ])),
        );
        try {
          await Promise.all([
            f(),
            o("WAWebAgentTransitionUtils").clearMeSmbOffboardingState(),
          ]);
        } finally {
          t &&
            o("WAWebBackendApi").frontendFireAndForget(
              "agentSmbOffboardingStateCleared",
              {},
            );
        }
      }
    }
    ((l.getPolicy = c),
      (l.getPolicyLastFetchedAt = d),
      (l.getUserIsAA = m),
      (l.setPolicy = p),
      (l.markUserAsAA = _),
      (l.clearPolicy = f),
      (l.clearLeftoverAuthAgentState = g));
  },
  98,
);
