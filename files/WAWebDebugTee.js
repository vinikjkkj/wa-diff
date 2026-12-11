__d(
  "WAWebDebugTee",
  [
    "WAHex",
    "WAWebTEENodeTokenFetcher",
    "WAWebTeePrekeyBundleFetch",
    "WAWebTeeRequestConfig",
    "WAWebTeeTestRequest",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "rc",
      s = "WhatsApp Web TEE test request",
      u = 64;
    async function c(e) {
      var t = await o("WAWebTEENodeTokenFetcher").fetchNodeToken(
          e != null ? e : o("WAWebTeeRequestConfig").DEFAULT_TEE_ENV,
        ),
        n = {
          chipIdHex: t.chipId == null ? null : o("WAHex").toHex(t.chipId),
          fetchedAtMs: t.fetchedAtMs,
          nodeTokenHex: o("WAHex").toHex(t.nodeToken),
          nodeTokenLength: t.nodeToken.length,
          serializedTrustedNodeHex: o("WAHex").toHex(t.serializedTrustedNode),
        };
      return n;
    }
    async function d(t, n, r, a) {
      return o("WAWebTeeTestRequest").sendTeeTestRequest({
        env: t != null ? t : e,
        maxTokens: r != null ? r : u,
        message: n != null ? n : s,
        onPhase: a,
      });
    }
    ((d.doc =
      "RT1 + RA-TLS handshake, then one TEE TestRequest over the session. Optional args: env (default rc), message, maxTokens."),
      (d.paramsToExecute = []));
    async function m(t, n) {
      return o("WAWebTeePrekeyBundleFetch").fetchTeePrekeyBundle({
        deviceIdentityToken:
          n == null
            ? new Uint8Array(0)
            : new Uint8Array(o("WAHex").parseHex(n)),
        env: t != null ? t : e,
      });
    }
    ((m.doc =
      "RT1 last step: fetch the TEE Signal prekey bundle over the RA-TLS session and build the node lease. Optional args: env (rc, debug, prod; default rc), deviceIdentityTokenHex (Web cannot mint one yet; without it the TEE refuses)."),
      (m.paramsToExecute = []));
    var p = { fetchNodeToken: c, fetchPrekeyBundle: m, sendTestRequest: d };
    l.default = p;
  },
  98,
);
