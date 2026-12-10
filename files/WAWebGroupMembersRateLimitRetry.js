__d(
  "WAWebGroupMembersRateLimitRetry",
  [
    "InsecureRandom",
    "WAPromiseDelays",
    "WAWebGroupAdminRequestPacer",
    "WAWebMembershipApprovalRequestAction",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 429,
      s = [2e3, 6e3],
      u = 500,
      c = Promise.resolve(),
      d = 0;
    function m(e) {
      return p(e, s);
    }
    async function p(e, t) {
      await f();
      try {
        return await e();
      } catch (a) {
        var n = t[0],
          o = babelHelpers.arrayLikeToArray(t).slice(1);
        if (n == null || !h(a)) throw a;
        return (_(n + r("InsecureRandom").random() * u), p(e, o));
      }
    }
    function _(e) {
      d++;
      var t = o("WAPromiseDelays")
        .delayMs(e)
        .finally(function () {
          d--;
        });
      c = Promise.all([c, t]).then(r("WAWebNoop"));
    }
    async function f() {
      if (
        (await g(),
        await o(
          "WAWebGroupAdminRequestPacer",
        ).joinRequestDecisionPacer.waitForTurn(),
        d > 0)
      )
        return f();
    }
    async function g() {
      var e = c;
      if ((await e, e !== c)) return g();
    }
    function h(t) {
      return (
        t instanceof o("WAWebMembershipApprovalRequestAction").GroupError &&
        t.status === e
      );
    }
    l.sendWithRateLimitRetry = m;
  },
  98,
);
