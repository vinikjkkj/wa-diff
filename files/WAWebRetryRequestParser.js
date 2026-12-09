__d(
  "WAWebRetryRequestParser",
  ["WADeprecatedWapParser", "WASignalPQTypes", "WAWebJidToWid", "cr:475"],
  function (t, n, r, o, a, i, l) {
    var e = new (r("WADeprecatedWapParser"))("retryRequestParser", function (
        e,
      ) {
        var t;
        e.assertTag("receipt");
        var r = e.attrString("type");
        if (r !== "retry" && r !== "enc_rekey_retry")
          throw e.createParseError(
            'to have type "retry" or "enc_rekey_retry", got "' + r + '"',
          );
        var a = o("WAWebJidToWid").jidWithTypeToWid(e.attrJidWithType("from")),
          i = e.hasAttr("participant")
            ? o("WAWebJidToWid").deviceJidToDeviceWid(
                e.attrDeviceJid("participant"),
              )
            : null,
          l = !1;
        i != null &&
          i.isBot() &&
          e.hasAttr("is_lid") &&
          (l = e.attrString("is_lid") === "true");
        var s = e.hasAttr("recipient")
            ? o("WAWebJidToWid").deviceJidToUserWid(
                e.attrDeviceJid("recipient"),
              )
            : null,
          c = e.child("retry"),
          d = e.maybeChild("keys"),
          m = null;
        if (d != null) {
          var p,
            _,
            f,
            g = d.child("skey"),
            h = (p = d.maybeChild("pqkey")) != null ? p : d.maybeChild("pq"),
            y;
          if (h != null)
            try {
              y = {
                id: h.child("id").contentUint(3),
                publicKey: h
                  .child("value")
                  .contentBytes(o("WASignalPQTypes").KYBER_PUBLIC_KEY_BYTES),
                signature: h.child("signature").contentBytes(64),
              };
            } catch (e) {
              y = void 0;
            }
          var C = {
            identity: d.child("identity").contentBytes(32),
            deviceIdentity:
              (_ = d.maybeChild("device-identity")) == null
                ? void 0
                : _.contentBytes(),
            skey: {
              id: g.child("id").contentUint(3),
              pubkey: g.child("value").contentBytes(32),
              signature: g.child("signature").contentBytes(64),
            },
            kyberKey: y,
            aeaEvidence:
              (f =
                n("cr:475") == null
                  ? void 0
                  : n("cr:475").parseAeaEvidenceFromIdentity(d)) != null
                ? f
                : void 0,
          };
          if (a.isFbidBot() || (a.isGroup() && i != null && i.isFbidBot())) {
            var b = null,
              v = d.maybeChild("key");
            (v != null &&
              (b = {
                id: v.child("id").contentUint(3),
                pubkey: v.child("value").contentBytes(32),
              }),
              (m = babelHelpers.extends({ type: "bot_retry" }, C, { key: b })));
          } else {
            var S = d.child("key");
            m = babelHelpers.extends({ type: "regular_retry" }, C, {
              key: {
                id: S.child("id").contentUint(3),
                pubkey: S.child("value").contentBytes(32),
              },
            });
          }
        }
        return {
          stanzaId: e.attrString("id"),
          originalMsgId: c.attrString("id"),
          ts: u(e, r),
          retryCount: (t = c.maybeAttrInt("count")) != null ? t : 0,
          regId: e.child("registration").contentUint(4),
          offline: e.hasAttr("offline"),
          from: a,
          participant: i,
          isLid: l,
          recipient: s,
          keyBundle: m,
          type: r,
        };
      }),
      s = e;
    function u(e, t) {
      return t === "retry" && e.maybeAttrString("category") === "peer"
        ? e.maybeAttrTime("t")
        : e.attrTime("t");
    }
    l.default = s;
  },
  98,
);
