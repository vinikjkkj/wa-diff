__d(
  "WAWebHandlePreKeyLow",
  [
    "WADeprecatedWapParser",
    "WALogger",
    "WASignalKeys",
    "WAWap",
    "WAWebABProps",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebPQGatingUtils",
    "WAWebReleaseToEventLoop",
    "WAWebSignalStoreApi",
    "WAWebUploadPreKeysJob",
    "getErrorSafe",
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
      f,
      g,
      h = (g = r("requireDeferred"))("WAPQUploadPreKeysProtocol").__setRef(
        "WAWebHandlePreKeyLow",
      ),
      y = g("WASignalPQKeys").__setRef("WAWebHandlePreKeyLow"),
      C = g("WAWebKyberPreKeyStore").__setRef("WAWebHandlePreKeyLow"),
      b = g("WAWebUploadPQPrekeysJob").__setRef("WAWebHandlePreKeyLow"),
      v = new Set(),
      S = new (r("WADeprecatedWapParser"))("lowKeyParser", function (e) {
        (e.assertTag("notification"),
          e.assertAttr("type", "encrypt"),
          e.assertFromServer());
        var t = e.maybeChild("count"),
          n = e.maybeChild("pq_count");
        return (
          t == null && n == null && e.child("count"),
          {
            hasLegacyCount: t != null,
            hasPqCount: n != null,
            stanzaId: e.attrString("id"),
          }
        );
      });
    async function R(t, n) {
      var r = S.parse(t);
      if (r.error)
        throw (
          o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "handlePreKeyLow: Parsing Error: ",
                "",
              ])),
            r.error.toString(),
          ),
          r.error
        );
      var a = r.success,
        i = o("WAWap").wap("ack", {
          to: o("WAWap").S_WHATSAPP_NET,
          id: o("WAWap").CUSTOM_STRING(a.stanzaId),
          class: "notification",
        });
      return a.hasLegacyCount
        ? v.has(n)
          ? i
          : (v.add(n),
            o("WAWebSignalStoreApi").waSignalStore.setServerHasPreKeys(!1),
            await o(
              "WAWebEventsWaitForOfflineDeliveryEnd",
            ).waitForOfflineDeliveryEnd(),
            o("WAWebUploadPreKeysJob")
              .uploadPreKeys()
              .then(function () {
                return (
                  o("WAWebPQGatingUtils").isPqKeysUploadEnabled() && L(),
                  i
                );
              })
              .finally(function () {
                return void v.delete(n);
              }))
        : (a.hasPqCount &&
            o("WAWebPQGatingUtils").isPqKeysUploadEnabled() &&
            k(),
          i);
    }
    function L() {
      b.load()
        .then(function (e) {
          var t = e.generateAndUploadPQPreKeys;
          return t();
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "handlePreKeyLow: PQ prekey re-upload failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("pq-prekeys-reupload-failed");
        });
    }
    var E = null;
    async function k() {
      return (
        E != null ||
          (E = I().finally(function () {
            E = null;
          })),
        E
      );
    }
    async function I() {
      try {
        var e = await o(
          "WAWebSignalStoreApi",
        ).waSignalStore.getRegistrationInfo();
        if (e == null) return;
        var t = o("WASignalKeys").makeKeyPairFromArrayBuffers(
            e.identityKeyPair.pubKey,
            e.identityKeyPair.privKey,
          ),
          n = await Promise.all([h.load(), y.load(), C.load(), b.load()]),
          a = n[0].addPQPreKeysProtocol,
          i = n[1].generateKyberPreKeys,
          l = n[2],
          s = l.isPQMigrated,
          g = l.markKyberPreKeysAsSent,
          v = l.removeKyberPreKey,
          S = l.reserveKyberPreKeyIds,
          R = l.saveKyberPreKeys,
          L = n[3].isPQMigrationInProgress;
        if (!(await s())) {
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "replenishPQPreKeys: skipped, PQ prekeys are not migrated",
              ])),
          );
          return;
        }
        if (L()) {
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "replenishPQPreKeys: skipped, the PQ migration is still uploading prekeys",
              ])),
          );
          return;
        }
        var E = Math.max(
            1,
            o("WAWebABProps").getABPropConfigValue("pq_batch_upload_size"),
          ),
          k = await S(E);
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "replenishPQPreKeys: generating ",
              " PQ prekeys starting at ID ",
              "",
            ])),
          E,
          k,
        );
        var I = await i(
            k,
            E,
            t,
            o("WAWebReleaseToEventLoop").releaseToEventLoop,
          ),
          T = I.map(function (e) {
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
          });
        await R(T);
        var D = await a(I);
        if (D.success)
          (await g(
            I.map(function (e) {
              return e.id;
            }),
          ),
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "replenishPQPreKeys: uploaded ",
                  " PQ prekeys",
                ])),
              I.length,
            ));
        else {
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "replenishPQPreKeys: upload rejected: ",
                  " (",
                  ")",
                ])),
              D.error.category,
              D.error.code,
            )
            .sendLogs("pq-replenish-upload-fail");
          var x = await Promise.allSettled(
            I.map(function (e) {
              return v(e.id);
            }),
          );
          x.some(function (e) {
            return e.status === "rejected";
          }) &&
            o("WALogger")
              .WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "replenishPQPreKeys: failed to remove some rejected PQ prekeys",
                  ])),
              )
              .sendLogs("pq-replenish-cleanup-failed");
        }
      } catch (e) {
        o("WALogger")
          .WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "replenishPQPreKeys: error",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("pq-replenish-error");
      }
    }
    l.default = R;
  },
  98,
);
