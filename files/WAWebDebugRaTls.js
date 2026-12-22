__d(
  "WAWebDebugRaTls",
  ["WATheiaRaTls", "WAWebTeeRaTlsConnection"],
  function (t, n, r, o, a, i, l) {
    var e = "rc";
    async function s(t, n, r) {
      return (
        t === void 0 && (t = o("WATheiaRaTls").WATheiaRaTlsClientPolicy.DEBUG),
        n === void 0 && (n = !0),
        r === void 0 && (r = e),
        o("WAWebTeeRaTlsConnection").checkTheiaRaTlsHandshake({
          clientPolicy: t,
          env: r,
          shouldVerifyCert: n,
        })
      );
    }
    ((s.doc =
      "Full flow: fetch a TEE node token through OHAI, then run a browser RA-TLS WASM handshake against the teellm WebSocket endpoint. Run window.Debug.setLogLevel(1) first to show phase and TLS-round details. Optional args: clientPolicy, shouldVerifyCert, env."),
      (s.paramsToExecute = []));
    var u = { runTheiaRaTlsHandshake: s };
    l.default = u;
  },
  98,
);
