__d(
  "WAWebRetryRequestParser",
  [
    "WADeprecatedWapParser",
    "WASignalPQTypes",
    "WASmaxParseUtils",
    "WAWebJidToWid",
    "cr:475",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n;
      if (t === "enc_rekey_retry") {
        var r,
          o = e.child("enc_rekey");
        return {
          originalMsgId: o.attrString("call-id"),
          retryCount: (r = o.maybeAttrInt("count")) != null ? r : 0,
        };
      }
      var a = e.child("retry");
      return {
        originalMsgId: a.attrString("id"),
        retryCount: (n = a.maybeAttrInt("count")) != null ? n : 0,
      };
    }
    var s = new (r("WADeprecatedWapParser"))("retryRequestParser", function (
        t,
      ) {
        t.assertTag("receipt");
        var r = t.attrString("type");
        if (r !== "retry" && r !== "enc_rekey_retry")
          throw t.createParseError(
            'to have type "retry" or "enc_rekey_retry", got "' + r + '"',
          );
        var a = o("WAWebJidToWid").jidWithTypeToWid(t.attrJidWithType("from")),
          i = t.hasAttr("participant")
            ? o("WAWebJidToWid").deviceJidToDeviceWid(
                t.attrDeviceJid("participant"),
              )
            : null,
          l = !1;
        i != null &&
          i.isBot() &&
          t.hasAttr("is_lid") &&
          (l = t.attrString("is_lid") === "true");
        var s = t.hasAttr("recipient")
            ? o("WAWebJidToWid").deviceJidToUserWid(
                t.attrDeviceJid("recipient"),
              )
            : null,
          u = e(t, r),
          d = u.originalMsgId,
          m = u.retryCount,
          p = t.maybeChild("keys"),
          _ = null;
        if (p != null) {
          var f,
            g,
            h,
            y = p.child("skey"),
            C = (f = p.maybeChild("pqkey")) != null ? f : p.maybeChild("pq"),
            b;
          if (C != null)
            try {
              b = {
                id: C.child("id").contentUint(3),
                publicKey: C.child("value").contentBytes(
                  o("WASignalPQTypes").KYBER_PUBLIC_KEY_BYTES,
                ),
                signature: C.child("signature").contentBytes(64),
              };
            } catch (e) {
              b = void 0;
            }
          var v = {
            identity: p.child("identity").contentBytes(32),
            deviceIdentity:
              (g = p.maybeChild("device-identity")) == null
                ? void 0
                : g.contentBytes(),
            skey: {
              id: y.child("id").contentUint(3),
              pubkey: y.child("value").contentBytes(32),
              signature: y.child("signature").contentBytes(64),
            },
            kyberKey: b,
            aeaEvidence:
              (h =
                n("cr:475") == null
                  ? void 0
                  : n("cr:475").parseAeaEvidenceFromIdentity(p)) != null
                ? h
                : void 0,
          };
          if (a.isFbidBot() || (a.isGroup() && i != null && i.isFbidBot())) {
            var S = null,
              R = p.maybeChild("key");
            (R != null &&
              (S = {
                id: R.child("id").contentUint(3),
                pubkey: R.child("value").contentBytes(32),
              }),
              (_ = babelHelpers.extends({ type: "bot_retry" }, v, { key: S })));
          } else {
            var L = p.child("key");
            _ = babelHelpers.extends({ type: "regular_retry" }, v, {
              key: {
                id: L.child("id").contentUint(3),
                pubkey: L.child("value").contentBytes(32),
              },
            });
          }
        }
        var E =
            r === "retry"
              ? o("WASmaxParseUtils").attrString(
                  t.child("retry").getNode(),
                  "session",
                )
              : null,
          k = (E == null ? void 0 : E.success) === !0 && E.value === "new";
        return babelHelpers.extends({}, k ? { requestNewSession: !0 } : {}, {
          stanzaId: t.attrString("id"),
          originalMsgId: d,
          ts: c(t, r),
          retryCount: m,
          regId: t.child("registration").contentUint(4),
          offline: t.hasAttr("offline"),
          from: a,
          participant: i,
          isLid: l,
          recipient: s,
          keyBundle: _,
          type: r,
        });
      }),
      u = s;
    function c(e, t) {
      return t === "retry" && e.maybeAttrString("category") === "peer"
        ? e.maybeAttrTime("t")
        : e.attrTime("t");
    }
    l.default = u;
  },
  98,
);
