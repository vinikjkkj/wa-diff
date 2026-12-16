__d(
  "WAWebSignalRegistrationStoreApi",
  [
    "Promise",
    "WAWebSchemaMeta",
    "WAWebSchemaSignedPrekey",
    "WAWebSignalConst",
    "WAWebSignalRegistrationCrypto",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null,
      u = new Map();
    function c() {
      return s != null
        ? (e || (e = n("Promise"))).resolve(s)
        : (e || (e = n("Promise")))
            .all([
              p(o("WAWebSignalConst").META_KEYS.REG_ID),
              p(o("WAWebSignalConst").META_KEYS.STATIC_PUBKEY),
              p(o("WAWebSignalConst").META_KEYS.STATIC_PRIVKEY),
            ])
            .then(function (t) {
              var r = t[0],
                a = t[1],
                i = t[2];
              if (!(!r || !a || !i))
                return (e || (e = n("Promise")))
                  .all([
                    o(
                      "WAWebSignalRegistrationCrypto",
                    ).decryptRegistrationMaterial(a),
                    o(
                      "WAWebSignalRegistrationCrypto",
                    ).decryptRegistrationMaterial(i),
                  ])
                  .then(function (e) {
                    var t = e[0],
                      n = e[1];
                    return (
                      (s = {
                        registrationId: r,
                        identityKeyPair: { pubKey: t, privKey: n },
                      }),
                      s
                    );
                  });
            });
    }
    function d() {
      return p(o("WAWebSignalConst").META_KEYS.LAST_SPK_ID).then(function (e) {
        return m(e);
      });
    }
    function m(t) {
      return u.has(t)
        ? (e || (e = n("Promise"))).resolve(u.get(t))
        : o("WAWebSchemaSignedPrekey")
            .getTable()
            .get(t)
            .then(function (e) {
              return (u.set(t, e), e);
            });
    }
    function p(e) {
      var t = o("WAWebSchemaMeta").getTable();
      return t.get(e).then(function (e) {
        return e ? e.value : null;
      });
    }
    function _() {
      return s;
    }
    function f(e) {
      s = e;
    }
    function g() {
      return u;
    }
    function h() {
      ((s = null), u.clear());
    }
    ((l.getRegistrationInfo = c),
      (l.getSignedPreKey = d),
      (l.getSignedPreKeyById = m),
      (l.getMeta = p),
      (l.getCachedRegistrationInfo = _),
      (l.setCachedRegistrationInfo = f),
      (l.getSignedPreKeyCache = g),
      (l.clearRegistrationCache = h));
  },
  98,
);
