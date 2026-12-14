__d(
  "WAWebClientPayloadForLoginWorkerCompatible",
  [
    "WALogger",
    "WAWebClientPayload",
    "WAWebLoginTimings",
    "WAWebRegisterPassiveTasksForConnectWorkerCompatible",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = null;
    function c(e) {
      u = e;
    }
    function d(e) {
      var t = e.pull;
      return u != null ? u.prepareClientPayloadForLogin({ pull: t }) : m(t);
    }
    async function m(t) {
      var n = o("WAWebLoginTimings").crossRealmNow(),
        r = self.performance.now();
      (await o(
        "WAWebRegisterPassiveTasksForConnectWorkerCompatible",
      ).registerPassiveTasksForConnect(),
        o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[comms] getClientPayloadForLogin reg passive tasks ",
                "ms",
              ])),
            Math.ceil(self.performance.now() - r),
          )
          .tags("launch-socket-chat"));
      var a = await o(
          "WAWebRegisterPassiveTasksForConnectWorkerCompatible",
        ).shouldConnectAsPassiveMode(),
        i = self.performance.now(),
        l = await o("WAWebClientPayload").getClientPayloadForLogin({
          passive: a,
          pull: t,
        });
      return (
        o("WALogger")
          .LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[comms] getClientPayloadForLogin generated payload in ",
                "ms",
              ])),
            Math.ceil(self.performance.now() - i),
          )
          .tags("launch-socket-chat"),
        {
          passive: a,
          payload: l,
          timing: {
            mainReceivedAt: n,
            mainDoneAt: o("WAWebLoginTimings").crossRealmNow(),
          },
        }
      );
    }
    ((l.setInstance = c), (l.prepareClientPayloadForLogin = d));
  },
  98,
);
