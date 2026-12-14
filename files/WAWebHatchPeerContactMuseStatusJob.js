__d(
  "WAWebHatchPeerContactMuseStatusJob",
  [
    "WAWebHatchPeerContactMuseStatusJobQuery.graphql",
    "WAWebRelayClient",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebHatchPeerContactMuseStatusJobQuery.graphql"));
    async function u(e) {
      var t = await o("WAWebRelayClient").fetchQuery(
          s,
          {
            contacts: e.map(function (e) {
              var t = e.lid,
                n = e.tcTokenB64;
              return {
                recipient_lid: t.toString(),
                trusted_contact_token: { sensitive_string_value: n },
              };
            }),
          },
          { environmentType: "whatsapp_web", fetchPolicy: "network-only" },
        ),
        n = t == null ? void 0 : t.wa_genai_muse_status_for_wa_contact_invites;
      if (n == null)
        throw r("err")(
          "wa_genai_muse_status_for_wa_contact_invites returned null",
        );
      return n.flatMap(function (e) {
        var t = e.connection_state,
          n = e.invite_proof_b64,
          r = e.recipient_lid,
          o = c(r);
        return o != null
          ? [{ connectionState: m(t), inviteProofB64: n, lid: o }]
          : [];
      });
    }
    function c(e) {
      return e != null && d.test(e)
        ? o("WAWebWidFactory").createUserLidOrThrow(e)
        : null;
    }
    var d = /^[0-9]+@lid$/;
    function m(e) {
      return e === "CONNECTED" ? "CONNECTED" : e === "NONE" ? "NONE" : null;
    }
    l.fetchHatchPeerContactMuseStatus = u;
  },
  98,
);
