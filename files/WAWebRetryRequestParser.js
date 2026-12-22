__d(
  "WAWebRetryRequestParser",
  [
    "WADeprecatedWapParser",
    "WASignalPQTypes",
    "WASmaxParseUtils",
    "WAWebAeaModuleLoadObserver",
    "WAWebJidToWid",
    "cr:475",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
      "KeyResponseRules",
      function () {
        return n("cr:475");
      },
    );
    function s(e, t) {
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
    var u = new (r("WADeprecatedWapParser"))("retryRequestParser", function (
        t,
      ) {
        t.assertTag("receipt");
        var n = t.attrString("type");
        if (n !== "retry" && n !== "enc_rekey_retry")
          throw t.createParseError(
            'to have type "retry" or "enc_rekey_retry", got "' + n + '"',
          );
        var r = o("WAWebJidToWid").jidWithTypeToWid(t.attrJidWithType("from")),
          a = t.hasAttr("participant")
            ? o("WAWebJidToWid").deviceJidToDeviceWid(
                t.attrDeviceJid("participant"),
              )
            : null,
          i = !1;
        a != null &&
          a.isBot() &&
          t.hasAttr("is_lid") &&
          (i = t.attrString("is_lid") === "true");
        var l = t.hasAttr("recipient")
            ? o("WAWebJidToWid").deviceJidToUserWid(
                t.attrDeviceJid("recipient"),
              )
            : null,
          u = s(t, n),
          c = u.originalMsgId,
          m = u.retryCount,
          p = t.maybeChild("keys"),
          _ = null;
        if (p != null) {
          var f,
            g,
            h,
            y,
            C = p.child("skey"),
            b = (f = p.maybeChild("pqkey")) != null ? f : p.maybeChild("pq"),
            v;
          if (b != null)
            try {
              v = {
                id: b.child("id").contentUint(3),
                publicKey: b
                  .child("value")
                  .contentBytes(o("WASignalPQTypes").KYBER_PUBLIC_KEY_BYTES),
                signature: b.child("signature").contentBytes(64),
              };
            } catch (e) {
              v = void 0;
            }
          var S = {
            identity: p.child("identity").contentBytes(32),
            deviceIdentity:
              (g = p.maybeChild("device-identity")) == null
                ? void 0
                : g.contentBytes(),
            skey: {
              id: C.child("id").contentUint(3),
              pubkey: C.child("value").contentBytes(32),
              signature: C.child("signature").contentBytes(64),
            },
            kyberKey: v,
            aeaEvidence:
              (h =
                (y = e()) == null
                  ? void 0
                  : y.parseAeaEvidenceFromIdentity(p)) != null
                ? h
                : void 0,
          };
          if (r.isFbidBot() || (r.isGroup() && a != null && a.isFbidBot())) {
            var R = null,
              L = p.maybeChild("key");
            (L != null &&
              (R = {
                id: L.child("id").contentUint(3),
                pubkey: L.child("value").contentBytes(32),
              }),
              (_ = babelHelpers.extends({ type: "bot_retry" }, S, { key: R })));
          } else {
            var E = p.child("key");
            _ = babelHelpers.extends({ type: "regular_retry" }, S, {
              key: {
                id: E.child("id").contentUint(3),
                pubkey: E.child("value").contentBytes(32),
              },
            });
          }
        }
        var k =
            n === "retry"
              ? o("WASmaxParseUtils").attrString(
                  t.child("retry").getNode(),
                  "session",
                )
              : null,
          I = (k == null ? void 0 : k.success) === !0 && k.value === "new";
        return babelHelpers.extends({}, I ? { requestNewSession: !0 } : {}, {
          stanzaId: t.attrString("id"),
          originalMsgId: c,
          ts: d(t, n),
          retryCount: m,
          regId: t.child("registration").contentUint(4),
          offline: t.hasAttr("offline"),
          from: r,
          participant: a,
          isLid: i,
          recipient: l,
          keyBundle: _,
          type: n,
        });
      }),
      c = u;
    function d(e, t) {
      return t === "retry" && e.maybeAttrString("category") === "peer"
        ? e.maybeAttrTime("t")
        : e.attrTime("t");
    }
    l.default = c;
  },
  98,
);
