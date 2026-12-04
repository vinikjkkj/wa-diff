__d(
  "WAWebDigestKeyJob",
  [
    "WACryptoUtils",
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WALogger",
    "WATypedArraysConcat",
    "WAWap",
    "WAWebSignalStoreApi",
    "WAWebUploadPreKeysJob",
    "compactMap",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = r("requireDeferred")("WAWebKyberPreKeyStore").__setRef(
        "WAWebDigestKeyJob",
      ),
      g = 20,
      h = 32,
      y = new (r("WADeprecatedWapParser"))("digestResponseParser", function (
        e,
      ) {
        var t,
          n,
          r,
          o = e.child("digest"),
          a = o.child("skey"),
          i = o.child("hash"),
          l = i.contentBytes();
        return (
          l.length !== g &&
            l.length !== h &&
            i.throw(
              "to be " +
                g +
                " or " +
                h +
                " bytes, but got " +
                l.length +
                " instead",
            ),
          {
            regId: o.child("registration").contentUint(4),
            type: o.child("type").contentUint(1),
            identity: o.child("identity").contentBytes(32),
            skey: {
              id: a.child("id").contentUint(3),
              pubkey: a.child("value").contentBytes(32),
              signature: a.child("signature").contentBytes(64),
            },
            keys: o.child("list").mapChildren(function (e) {
              return e.contentUint(3);
            }),
            pqKeys:
              (t =
                (n = o.maybeChild("pq_list")) == null
                  ? void 0
                  : n.mapChildren(function (e) {
                      return e.contentUint(3);
                    })) != null
                ? t
                : [],
            pqLastResortKeyId:
              (r = o.maybeChild("pq_last_resort_key")) == null
                ? void 0
                : r.child("id").contentUint(3),
            hash: l,
            isPQHash: l.length === h,
          }
        );
      });
    async function C() {
      var t,
        n = (t = o("WAWap")).wap(
          "iq",
          {
            xmlns: "encrypt",
            type: "get",
            to: t.S_WHATSAPP_NET,
            id: t.generateId(),
          },
          t.wap("digest", null),
        ),
        r = await o("WADeprecatedSendIq").deprecatedSendIq(n, y),
        a = !1;
      if (r.success) a = await b(r.result);
      else {
        var i = r.errorCode;
        i === 404
          ? (o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "digestKey: no record found for current user",
                ])),
            ),
            (a = !0))
          : i === 406
            ? o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "digestKey: malformed request",
                  ])),
              )
            : i === 503
              ? o("WALogger").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "digestKey: service unavailable",
                    ])),
                )
              : o("WALogger").WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "digestKey: server error ",
                      "",
                    ])),
                  i,
                );
      }
      if (a)
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "digestKey: validate key bundle failed, upload prekeys again",
              ])),
          ),
          o("WAWebUploadPreKeysJob").uploadPreKeys()
        );
    }
    async function b(e) {
      var t = await Promise.all([
          o("WAWebSignalStoreApi").waSignalStore.getRegistrationInfo(),
          o("WAWebSignalStoreApi").waSignalStore.getSignedPreKey(),
        ]),
        n = t[0],
        r = t[1];
      if (n == null || r == null)
        return (
          o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "digestKey: no local registration info or signed prekey to upload",
              ])),
          ),
          !1
        );
      var a = await v(e, n, r);
      return a == null
        ? (o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "digestKey: key bundle matches",
              ])),
          ),
          !1)
        : (o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "digestKey: key bundle mismatch: ",
                  "",
                ])),
              a,
            )
            .sendLogs("prekey-digest-mismatch"),
          !0);
    }
    async function v(e, t, n) {
      if (e.regId !== t.registrationId) return "RegIdMismatch";
      if (
        !o("WACryptoUtils").uint8ArraysEqual(
          e.identity,
          new Uint8Array(t.identityKeyPair.pubKey),
        )
      )
        return "IdentityMismatch";
      if (e.skey.id !== n.keyId) return "SignedPreKeyIdMismatch";
      var r = await S(e);
      if (r == null) return "UnknownPreKey";
      var a = await self.crypto.subtle.digest(
        e.isPQHash ? "SHA-256" : "SHA-1",
        o("WATypedArraysConcat").concatTypedArrays(
          Uint8Array,
          [
            new Uint8Array(t.identityKeyPair.pubKey),
            new Uint8Array(n.keyPair.pubKey),
            new Uint8Array(n.signature),
          ].concat(r),
        ),
      );
      return o("WACryptoUtils").uint8ArraysEqual(new Uint8Array(a), e.hash)
        ? null
        : "HashMismatch";
    }
    async function S(e) {
      var t = await Promise.all(
          L(e.keys).map(function (e) {
            return o("WAWebSignalStoreApi").waSignalStore.getPreKeyById(e);
          }),
        ),
        n = r("compactMap")(t, function (e) {
          return e == null ? null : new Uint8Array(e.keyPair.pubKey);
        });
      if (n.length !== t.length) return null;
      if (!e.isPQHash) return n;
      var a = await R(e);
      return a == null ? null : [].concat(n, a);
    }
    async function R(e) {
      var t = await f.load(),
        n = t.loadKyberKeysForDigest,
        o = await n(),
        a = o.kyberLastResortKeys,
        i = o.kyberPreKeys,
        l = a.find(function (t) {
          return t.keyId === e.pqLastResortKeyId;
        }),
        s = new Map(
          i.map(function (e) {
            return [e.keyId, e.publicKey];
          }),
        ),
        u = r("compactMap")(L(e.pqKeys), function (e) {
          return s.get(e);
        });
      return l == null || u.length !== e.pqKeys.length
        ? null
        : [l.publicKey, l.signature].concat(u);
    }
    function L(e) {
      return [].concat(e).sort(function (e, t) {
        return e - t;
      });
    }
    l.digestKey = C;
  },
  98,
);
