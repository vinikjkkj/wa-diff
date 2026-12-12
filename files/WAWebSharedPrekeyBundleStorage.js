__d(
  "WAWebSharedPrekeyBundleStorage",
  ["WAWebBotUtils", "WAWebSignalConst", "WAWebSignalStoreApi"],
  function (t, n, r, o, a, i, l) {
    async function e() {
      var e = await o("WAWebSignalStoreApi").waSignalStore.getMeta(
        o("WAWebSignalConst").META_KEYS.SHARED_PREKEY_BUNDLE,
      );
      return c(e);
    }
    function s(e) {
      var t = e.keyInfo,
        n = e.timeSec,
        r = {
          deviceIdentity: t.deviceIdentity,
          identity: t.identity,
          key: t.key,
          kyberKey: t.kyberKey,
          regId: t.regId,
          skey: t.skey,
          timeSec: n,
        };
      return o("WAWebSignalStoreApi").waSignalStore.putMeta([
        { key: o("WAWebSignalConst").META_KEYS.SHARED_PREKEY_BUNDLE, value: r },
      ]);
    }
    function u() {
      return o("WAWebSignalStoreApi").waSignalStore.removeMeta(
        o("WAWebSignalConst").META_KEYS.SHARED_PREKEY_BUNDLE,
      );
    }
    function c(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.deviceIdentity,
        n = e.identity,
        r = e.key,
        a = e.kyberKey,
        i = e.regId,
        l = e.skey,
        s = e.timeSec,
        u = d(l);
      return typeof i != "number" ||
        typeof s != "number" ||
        !(n instanceof Uint8Array) ||
        u == null
        ? null
        : {
            keyInfo: {
              deviceIdentity: t instanceof Uint8Array ? t : null,
              identity: n,
              key: m(r),
              kyberKey: p(a),
              regId: i,
              skey: u,
              wid: o("WAWebBotUtils").SHARED_PREKEY_BUNDLE_WID,
            },
            timeSec: s,
          };
    }
    function d(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.id,
        n = e.pubkey,
        r = e.signature;
      return typeof t == "number" &&
        n instanceof Uint8Array &&
        r instanceof Uint8Array
        ? { id: t, pubkey: n, signature: r }
        : null;
    }
    function m(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.id,
        n = e.pubkey;
      return typeof t == "number" && n instanceof Uint8Array
        ? { id: t, pubkey: n }
        : null;
    }
    function p(e) {
      if (e == null || typeof e != "object") return null;
      var t = e.id,
        n = e.publicKey,
        r = e.signature;
      return typeof t == "number" &&
        n instanceof Uint8Array &&
        r instanceof Uint8Array
        ? { id: t, publicKey: n, signature: r }
        : null;
    }
    ((l.readStoredSharedPrekeyBundle = e),
      (l.writeStoredSharedPrekeyBundle = s),
      (l.removeStoredSharedPrekeyBundle = u));
  },
  98,
);
