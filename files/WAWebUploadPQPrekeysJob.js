__d(
  "WAWebUploadPQPrekeysJob",
  [
    "WALogger",
    "WASignalKeys",
    "WASignalPQTypes",
    "WAWebABProps",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebKyberPreKeyStore",
    "WAWebPQGatingUtils",
    "WAWebReleaseToEventLoop",
    "WAWebSignalStoreApi",
    "getErrorSafe",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C = r("requireDeferred")("WAPQUploadPreKeysProtocol").__setRef(
        "WAWebUploadPQPrekeysJob",
      ),
      b = r("requireDeferred")("WASignalPQKeys").__setRef(
        "WAWebUploadPQPrekeysJob",
      ),
      v = 100;
    function S(e, t) {
      return (
        (e + t) % o("WASignalPQTypes").PQ_PRE_KEY_NON_INCLUSIVE_UPPER_BORDER
      );
    }
    function R(e) {
      var t = r("getErrorSafe")(e).name;
      return (
        t === "DbClosedOnTakeover" ||
        t === "DbNotFoundOnTakeover" ||
        t === "DbOnLogoutAbort"
      );
    }
    function L(e) {
      return {
        keyId: e.id,
        keyPair: {
          pubKey: e.keyPair.publicKey.buffer,
          privKey: e.keyPair.secretKey.buffer,
        },
        signature: e.signature.buffer,
        timestamp: e.timestamp,
        sentToServer: !1,
      };
    }
    function E(e) {
      return {
        keyId: e.id,
        keyPair: {
          pubKey: e.keyPair.publicKey.buffer,
          privKey: e.keyPair.secretKey.buffer,
        },
        signature: e.signature.buffer,
        timestamp: e.timestamp,
      };
    }
    async function k(t, n, a) {
      try {
        await Promise.all(
          [].concat(
            t.map(function (e) {
              return o("WAWebKyberPreKeyStore").removeKyberPreKey(e.id);
            }),
            [o("WAWebKyberPreKeyStore").removeKyberLastResortKey(n.id)],
          ),
        );
      } catch (t) {
        if (R(t)) return;
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "generateAndUploadPQPreKeys: failed to remove initial SET PQ keys after ",
                " failure",
              ])),
            a,
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("pq-prekeys-set-cleanup-failed");
      }
    }
    var I = 0;
    function T() {
      return I > 0;
    }
    async function D() {
      var e = !1;
      try {
        if (!o("WAWebPQGatingUtils").isPqKeysUploadEnabled()) {
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "generateAndUploadPQPreKeys: PQ upload not enabled, skipping",
              ])),
          );
          return;
        }
        var t = await o("WAWebKyberPreKeyStore").isPQMigrated();
        if (t) {
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "generateAndUploadPQPreKeys: already PQ migrated, skipping",
              ])),
          );
          return;
        }
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "generateAndUploadPQPreKeys: starting PQ prekey generation/upload",
            ])),
        );
        var n = await o(
          "WAWebSignalStoreApi",
        ).waSignalStore.getRegistrationInfo();
        if (n == null) {
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "generateAndUploadPQPreKeys: no registration info available",
              ])),
          );
          return;
        }
        var r = o("WASignalKeys").makeKeyPairFromArrayBuffers(
            n.identityKeyPair.pubKey,
            n.identityKeyPair.privKey,
          ),
          a = await Promise.all([C.load(), b.load()]),
          i = a[0].uploadPQPreKeysProtocol,
          l = a[1],
          _ = l.generateKyberLastResortKey,
          f = l.generateKyberPreKeys,
          g = Math.max(
            1,
            o("WAWebABProps").getABPropConfigValue("pq_batch_upload_size"),
          ),
          h = o("WAWebABProps").getABPropConfigValue("pq_max_keys_on_server"),
          y = Number.isFinite(h)
            ? Math.min(
                Math.max(1, h),
                o("WASignalPQTypes").PQ_PRE_KEY_NON_INCLUSIVE_UPPER_BORDER - 1,
              )
            : v,
          R = await o("WAWebKyberPreKeyStore").reserveKyberPreKeyIds(y + 1),
          T = S(R, y);
        o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "generateAndUploadPQPreKeys: generating ",
              " PQ prekeys starting at ID ",
              "",
            ])),
          y,
          R,
        );
        var D = await _(T, r),
          P = Math.min(g, y);
        await o("WAWebReleaseToEventLoop").releaseToEventLoop();
        var N = await f(R, P, r),
          M = E(D);
        try {
          (await o("WAWebKyberPreKeyStore").saveKyberLastResortKey(M),
            await o("WAWebKyberPreKeyStore").saveKyberPreKeys(N.map(L)));
        } catch (e) {
          throw (await k(N, D, "storage"), e);
        }
        var w = await i(N, D);
        if (!w.success) {
          (o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "generateAndUploadPQPreKeys: initial PQ prekey upload failed",
                ])),
            )
            .sendLogs("pq-prekeys-set-upload-failed"),
            await k(N, D, "set"));
          return;
        }
        (I++,
          (e = !0),
          await o("WAWebKyberPreKeyStore").setPQMigrated(!0),
          await o("WAWebKyberPreKeyStore").markKyberPreKeysAsSent(
            N.map(function (e) {
              return e.id;
            }),
          ),
          (e = !1),
          x(S(R, P), g, y - P, N.length, y, r));
      } catch (t) {
        (e && I--, $(t));
      }
    }
    async function x(e, t, n, r, a, i) {
      try {
        n > 0 &&
          (await o(
            "WAWebEventsWaitForOfflineDeliveryEnd",
          ).waitForOfflineDeliveryEnd({ ignoreInit: !0 }));
        var l = await P(e, t, n, i),
          s = r + l;
        if (s < a) {
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "generateAndUploadPQPreKeys: PQ migration incomplete, ",
                  "/",
                  " prekeys uploaded",
                ])),
              s,
              a,
            )
            .sendLogs("pq-prekeys-partial-upload");
          return;
        }
        o("WALogger").LOG(
          f ||
            (f = babelHelpers.taggedTemplateLiteralLoose([
              "generateAndUploadPQPreKeys: PQ migration complete, ",
              " prekeys uploaded",
            ])),
          s,
        );
      } catch (e) {
        $(e);
      } finally {
        I--;
      }
    }
    function $(e) {
      R(e) ||
        o("WALogger")
          .ERROR(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "generateAndUploadPQPreKeys: error during PQ key generation/upload",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("pq-prekeys-upload-failed");
    }
    async function P(e, t, n, r) {
      var a = await Promise.all([C.load(), b.load()]),
        i = a[0].addPQPreKeysProtocol,
        l = a[1].generateKyberPreKeys,
        s = Array.from({ length: Math.ceil(n / t) }, function (e, n) {
          return n * t;
        }),
        u = 0;
      for (var c of s) {
        await o("WAWebReleaseToEventLoop").releaseToEventLoop();
        var d = Math.min(t, n - c),
          m = S(e, c),
          p = await l(m, d, r);
        await o("WAWebKyberPreKeyStore").saveKyberPreKeys(p.map(L));
        var _ = await i(p);
        if (_.success)
          (await o("WAWebKyberPreKeyStore").markKyberPreKeysAsSent(
            p.map(function (e) {
              return e.id;
            }),
          ),
            (u += p.length));
        else {
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "generateAndUploadPQPreKeys: PQ prekey ADD upload failed: ",
                  " (",
                  ")",
                ])),
              _.error.category,
              _.error.code,
            )
            .sendLogs("pq-prekeys-add-upload-failed", { sampling: 0.01 });
          var f = await Promise.allSettled(
            p.map(function (e) {
              return o("WAWebKyberPreKeyStore").removeKyberPreKey(e.id);
            }),
          );
          f.some(function (e) {
            return e.status === "rejected";
          }) &&
            o("WALogger")
              .WARN(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "generateAndUploadPQPreKeys: failed to remove some rejected PQ prekeys",
                  ])),
              )
              .sendLogs("pq-prekeys-add-cleanup-failed");
          break;
        }
      }
      return u;
    }
    ((l.isPQMigrationInProgress = T), (l.generateAndUploadPQPreKeys = D));
  },
  98,
);
