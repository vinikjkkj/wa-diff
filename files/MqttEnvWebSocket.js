__d(
  "MqttEnvWebSocket",
  ["Env"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return new WebSocket(e);
    }
    function u() {
      return (e || (e = r("Env"))).realtime_disabled_for_sandbox_testing === !0;
    }
    ((l.createWebSocket = s), (l.isMqttDisabledByEnv = u));
  },
  98,
);
