__d(
  "WAWebGroupRootKeyCrypto",
  ["WACryptoDependencies", "WACryptoHkdf", "WACryptoPrimitives", "err"],
  function (t, n, r, o, a, i, l) {
    var e = 32,
      s = 32,
      u = 4294967295,
      c = "group_root_key_public_v1";
    function d() {
      var t = new Uint8Array(e);
      return (o("WACryptoDependencies").getCrypto().getRandomValues(t), t);
    }
    async function m(e) {
      var t = await _(e, c, s),
        n = f(t),
        r = n.privateKey,
        o = n.publicKey;
      return (r.fill(0), o);
    }
    async function p(e, t) {
      return t != null && g(await m(e), new Uint8Array(t));
    }
    async function _(t, n, o) {
      if (t.length !== e)
        throw r("err")("GroupRootKey: invalid root key length " + t.length);
      if (n.length === 0 || o <= 0)
        throw r("err")(
          "GroupRootKey: derivation needs an info string and a length",
        );
      return y(t, n, o);
    }
    function f(e) {
      try {
        var t = o("WACryptoPrimitives").keypairFromSecretKey(e),
          n = t.publicKey,
          r = t.secretKey;
        return { publicKey: n, privateKey: r };
      } finally {
        e.fill(0);
      }
    }
    function g(e, t) {
      return (
        e.length > 0 &&
        e.length === t.length &&
        o("WACryptoPrimitives").verify(e, t)
      );
    }
    function h(e) {
      return typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= u;
    }
    async function y(e, t, n) {
      return new Uint8Array(await o("WACryptoHkdf").extractAndExpand(e, t, n));
    }
    ((l.GROUP_ROOT_KEY_BYTES = e),
      (l.X25519_KEY_BYTES = s),
      (l.MAX_KEY_ID = u),
      (l.generateRootKey = d),
      (l.deriveGroupPublicKey = m),
      (l.derivesGroupPublicKey = p),
      (l.deriveFromRootKey = _),
      (l.x25519KeyPairFromSeed = f),
      (l.constantTimeEqual = g),
      (l.isValidKeyId = h),
      (l.hkdfSha256 = y));
  },
  98,
);
