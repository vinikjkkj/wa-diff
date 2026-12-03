__d(
  "WAWebClientPayloadForLoginWorkerCompatible",
  [
    "WALogger",
    "WAWebClientPayload",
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
      var n = self.performance.now();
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
            Math.ceil(self.performance.now() - n),
          )
          .tags("launch-socket-chat"));
      var r = await o(
          "WAWebRegisterPassiveTasksForConnectWorkerCompatible",
        ).shouldConnectAsPassiveMode(),
        a = self.performance.now(),
        i = await o("WAWebClientPayload").getClientPayloadForLogin({
          passive: r,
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
            Math.ceil(self.performance.now() - a),
          )
          .tags("launch-socket-chat"),
        { passive: r, payload: i }
      );
    }
    ((l.setInstance = c), (l.prepareClientPayloadForLogin = d));
  },
  98,
);
