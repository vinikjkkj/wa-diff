__d(
  "WAInMemorySignalStore",
  [
    "WAArmadilloTransportEvent.pb",
    "WABuildMpsPayload",
    "WACryptoManager",
    "WACryptoUtils",
    "WAGlobals",
    "WAIdentityUtils",
    "WAJids",
    "WAMPSFlushable",
    "WAProtocolQueue",
    "WAResultOrError",
    "WASignalEntityStoreV2",
    "WASignalIdentityStore",
    "WATagsLogger",
    "WATimeUtils",
    "gkx",
    "justknobx",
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
      C,
      b,
      v = o("WATagsLogger").TAGS(["CryptoManager", "InMemorySignalStore"]);
    function S(t, n, r, a, i) {
      var l = o("WAGlobals").getDependencies().generateExternalId();
      o("WAMPSFlushable").mpsFlushable.enqueue(
        o("WABuildMpsPayload").buildMpsDeviceChangeAdminMessage(
          t,
          n,
          l,
          r,
          a,
          i,
        ),
        function (t) {
          if (t != null) {
            v.ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to save device change admin message: ",
                  "",
                ])),
              t,
            );
            return;
          }
        },
        "handle_device_change",
      );
    }
    var R = (function () {
      function e(e, t) {
        var n = this,
          a;
        ((this.loadSession = function (e, t) {
          return n.$1.load(e, function (e) {
            return n.$8.loadSession(e, t);
          });
        }),
          (this.loadSessions = function (e) {
            return n.$1
              .bulkLoad(e, function (e) {
                return n.$8.loadSessions(e).then(function (e) {
                  return new Map(
                    Array.from(e.entries()).map(function (e) {
                      return [e[0], e[1]];
                    }),
                  );
                });
              })
              .then(function (e) {
                return new Map(
                  Array.from(e.entries()).map(function (e) {
                    return [e[0], e[1]];
                  }),
                );
              });
          }),
          (this.loadSignedPreKey = function (e) {
            return n.$6.load(e, function () {
              return n.$8.loadSignedPreKey(e);
            });
          }),
          (this.bulkLoadIdentities = function (e) {
            var t = new Map();
            return Promise.all(
              e.map(function (e) {
                return n.loadIdentities(e).then(function (n) {
                  t.set(e, n);
                });
              }),
            ).then(function () {
              return t;
            });
          }),
          (this.loadIdentities = function (e) {
            return n.$4.loadIdentitiesByUser(e, function () {
              return n.$8.loadIdentities(e);
            });
          }),
          (this.saveIdentity = function (e, t) {
            return Promise.resolve(n.storeIdentity(e, t));
          }),
          (this.loadOneTimePreKey = function (e) {
            return n.$5.load(e, function () {
              return n.$8.loadOneTimePreKey(e);
            });
          }),
          (this.saveSenderKeySession = function (e) {
            var t = e.author,
              r = e.groupId,
              o = e.updated;
            return (n.storeSenderKeySession(r, t, o), Promise.resolve());
          }),
          (this.saveSignedPreKeyIfNew = function (e, t) {
            return n.$8.saveSignedPreKeyIfNew(e, t);
          }),
          (this.loadSenderKeySession = async function (e, t) {
            var r = await n.$7.load(
              o("WACryptoManager").encodeSenderKey(e, t),
              async function () {
                var r = await n.$8.loadSenderKeySession(e, t);
                return r.success ? r.value : null;
              },
            );
            return r == null
              ? o("WAResultOrError").makeError("errLoadSenderKeySession")
              : o("WAResultOrError").makeResult(r);
          }),
          (this.handleNewSession = async function (e, t, a, i, l) {
            var u = o("WAJids").extractUserJid(e),
              c =
                a != null &&
                r("justknobx")._("9223") &&
                r("gkx")("30607") &&
                u !==
                  o("WAJids").extractUserJid(o("WAGlobals").getMyDeviceJid()),
              d = c ? await n.$10(e, u) : null;
            return (
              n.storeSession(e, t),
              a != null && n.storeIdentity(e, a),
              i != null && n.removeOneTimePreKey(i),
              a != null &&
                d != null &&
                !o("WACryptoUtils").uint8ArraysEqual(
                  o("WAIdentityUtils").removeKeyTypeIfNeeded(d),
                  o("WAIdentityUtils").removeKeyTypeIfNeeded(a),
                ) &&
                (v.LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "Identity changed via new session: ",
                      "",
                    ])),
                  String(o("WAJids").extractDeviceId(e)),
                ),
                S(
                  u,
                  o("WATimeUtils").unixTime(),
                  o("WAArmadilloTransportEvent.pb")
                    .TransportEvent$Event$DeviceChange$Type.REPLACED,
                  null,
                  null,
                )),
              o("WAResultOrError").makeResult()
            );
          }),
          (this.saveLastSyncTs = function (e, t) {
            return (n.$3.store(e, t), Promise.resolve());
          }),
          (this.loadLastSyncTs = function (e) {
            return n.$3.load(e, function () {
              return n.$8.loadLastSyncTs(e);
            });
          }),
          (this.saveDhash = function (e, t) {
            return (n.$2.store(e, t), Promise.resolve());
          }),
          (this.getLastPreKeyGenerationId = function () {
            return n.$8.getLastPreKeyGenerationId();
          }),
          (this.savePreKeysGeneration = function (e) {
            return n.$8.savePreKeysGeneration(e);
          }),
          (this.getPreKeyGenerationsTimestamps = function () {
            return n.$8.getPreKeyGenerationsTimestamps();
          }),
          (this.deletePreKeyGenerations = function (e) {
            return n.$8.deletePreKeyGenerations(e);
          }),
          (this.saveOneTimePreKey = function (e) {
            return n.$8.saveOneTimePreKey(e);
          }),
          (this.loadPreKeys = function (e) {
            return n.$8.loadPreKeys(e);
          }),
          (this.loadLatestSignedPreKey = function () {
            return n.$8.loadLatestSignedPreKey();
          }),
          (this.$8 = e),
          (this.$9 = t),
          (this.$4 = new (o("WASignalIdentityStore").SignalIdentityStore)()),
          (this.$1 = new (a = o("WASignalEntityStoreV2")).SignalEntityStore()),
          (this.$2 = new a.SignalEntityStore()),
          (this.$3 = new a.SignalEntityStore()),
          (this.$5 = new a.SignalEntityStore()),
          (this.$6 = new a.SignalEntityStore()),
          (this.$7 = new a.SignalEntityStore()));
      }
      var t = e.prototype;
      return (
        (t.storeSession = function (t, n) {
          this.$1.store(t, n);
        }),
        (t.storeIdentity = function (t, n) {
          n && this.$4.store(t, n);
        }),
        (t.removeOneTimePreKey = function (t) {
          this.$5.remove(t);
        }),
        (t.storeSenderKeySession = function (t, n, r) {
          this.$7.store(o("WACryptoManager").encodeSenderKey(t, n), r);
        }),
        (t.$10 = async function (t, n) {
          var e = this;
          try {
            return await this.$4.load(t, async function () {
              return (await e.loadIdentities(n)).get(t);
            });
          } catch (e) {
            return (
              v.ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to load stored identity for identity change check: ",
                    "",
                  ])),
                e,
              ),
              null
            );
          }
        }),
        (t.updateUserDevicesInfo = function (t) {
          var e = this;
          return Promise.all(
            t.map(async function (t) {
              var n = await e.loadIdentities(t.jid),
                r = t.devices,
                a = t.dhash,
                i = t.jid,
                l = t.lastSyncTs,
                s = t.notificationTs;
              v.DEV(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "Update user devices: userJid: ",
                    "; new identities: ",
                    "; previous identities: ",
                    "}",
                  ])),
                i,
                r
                  .map(function (e) {
                    var n = e.id;
                    return o("WAJids").toDeviceJid(t.jid, n);
                  })
                  .join(","),
                Array.from(n.keys()).join(","),
              );
              var u = new Set(n.keys()),
                y = [],
                C = [];
              for (var b of r) {
                var S = b.id,
                  R = b.identity,
                  L = b.model,
                  E = b.platform,
                  k = o("WAJids").toDeviceJid(t.jid, S),
                  I = n.get(k);
                if (o("WAGlobals").getMyDeviceJid() === k) {
                  var T = o("WACryptoUtils").uint8ArraysEqual(
                    o("WAIdentityUtils").removeKeyTypeIfNeeded(
                      e.$9.staticKeyPair.publicKey,
                    ),
                    o("WAIdentityUtils").removeKeyTypeIfNeeded(R),
                  );
                  T ||
                    v.ERROR(
                      d ||
                        (d = babelHelpers.taggedTemplateLiteralLoose([
                          "Receiving an identity for my device but it is different from original one",
                        ])),
                    );
                }
                if ((u.delete(k), I == null))
                  C.push({
                    instruction: "identityAdded",
                    jid: o("WAJids").extractUserJid(k),
                    type: "instruction",
                    device: k,
                    identity: R,
                    model: L,
                    platform: E,
                    notificationTs: s,
                    priority: o("WAProtocolQueue").WAProtocolQueuePriorityLow,
                  });
                else if (!o("WACryptoUtils").uint8ArraysEqual(I, R)) {
                  if (o("WAJids").extractUserJid(k) !== i) {
                    v.ERROR(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "Device notification of one user cannot remove session the other one",
                        ])),
                    );
                    continue;
                  }
                  (y.push(k),
                    v.DEV(
                      p ||
                        (p = babelHelpers.taggedTemplateLiteralLoose([
                          "Removing session dur to identity mismatch: ",
                          "",
                        ])),
                      k,
                    ),
                    C.push({
                      instruction: "identityChanged",
                      jid: o("WAJids").extractUserJid(k),
                      type: "instruction",
                      device: k,
                      identity: R,
                      model: L,
                      platform: E,
                      notificationTs: s,
                      priority: o("WAProtocolQueue").WAProtocolQueuePriorityLow,
                    }));
                }
              }
              var D = [];
              for (var x of u) {
                if (o("WAJids").extractUserJid(x) !== i) {
                  v.ERROR(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
                        "Device notification of one user cannot remove identity the other one ",
                      ])),
                  );
                  continue;
                }
                (D.push(x),
                  o("WAGlobals").getMyDeviceJid() === x &&
                    v.ERROR(
                      f ||
                        (f = babelHelpers.taggedTemplateLiteralLoose([
                          "Removing my device identity. This should not happen",
                        ])),
                    ),
                  v.DEV(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "Removing old identity: ",
                        "",
                      ])),
                    x,
                  ),
                  C.push({
                    instruction: "identityRemoved",
                    jid: o("WAJids").extractUserJid(x),
                    type: "instruction",
                    device: x,
                    notificationTs: s,
                    priority: o("WAProtocolQueue").WAProtocolQueuePriorityLow,
                  }));
              }
              return (
                C.length > 0 &&
                  v.LOG(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "Device changes for ",
                        ": ",
                        "",
                      ])),
                    i,
                    C.map(function (e) {
                      var t = e.device,
                        n = e.instruction;
                      return t != null
                        ? n + ":" + String(o("WAJids").extractDeviceId(t))
                        : n;
                    }).join(","),
                  ),
                Promise.all(
                  [
                    a != null ? e.saveDhash(i, a) : Promise.resolve(),
                    l != null ? e.saveLastSyncTs(i, l) : Promise.resolve(),
                  ].concat(
                    Array.from(D).map(function (t) {
                      return e.deleteIdentity(t);
                    }),
                    [
                      D.concat(y).map(function (t) {
                        return e.$11(t);
                      }),
                    ],
                    r.map(function (t) {
                      var n = t.id,
                        r = t.identity;
                      return e.saveIdentity(o("WAJids").toDeviceJid(i, n), r);
                    }),
                  ),
                ).then(function () {
                  return C;
                })
              );
            }),
          )
            .then(function (e) {
              var t = e.flat();
              t.forEach(function (e) {
                var t, n;
                switch (e.instruction) {
                  case "identityAdded":
                    n = o("WAArmadilloTransportEvent.pb")
                      .TransportEvent$Event$DeviceChange$Type.ADDED;
                    break;
                  case "identityChanged":
                    n = o("WAArmadilloTransportEvent.pb")
                      .TransportEvent$Event$DeviceChange$Type.REPLACED;
                    break;
                  case "identityRemoved":
                    n = o("WAArmadilloTransportEvent.pb")
                      .TransportEvent$Event$DeviceChange$Type.REMOVED;
                    break;
                  default:
                    return;
                }
                S(
                  e.jid,
                  (t = e.notificationTs) != null
                    ? t
                    : o("WATimeUtils").unixTime(),
                  n,
                  e.platform,
                  e.model,
                );
              });
            })
            .then(function () {});
        }),
        (t.savePendingToDatabase = function () {
          var e = this,
            t = this.$12();
          return t == null
            ? Promise.resolve()
            : (v.DEV(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "Snapshot: ",
                    "",
                  ])),
                t,
              ),
              v.LOG(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "Snapshot save: start",
                  ])),
              ),
              this.$8.bulkSaveSignalData(t).then(
                function () {
                  (v.LOG(
                    b ||
                      (b = babelHelpers.taggedTemplateLiteralLoose([
                        "Snapshot save: end",
                      ])),
                  ),
                    e.$13());
                },
                function (t) {
                  return (e.$14(), Promise.reject(t));
                },
              ));
        }),
        (t.clear = function () {
          (this.$1.clear(),
            this.$4.clear(),
            this.$5.clear(),
            this.$6.clear(),
            this.$7.clear(),
            this.$2.clear());
        }),
        (t.deleteIdentity = function (t) {
          return (this.$4.remove(t), Promise.resolve());
        }),
        (t.$11 = function (t) {
          return (this.$1.remove(t), Promise.resolve());
        }),
        (t.$13 = function () {
          (this.$1.markSnapshotAsCommitted(),
            this.$2.markSnapshotAsCommitted(),
            this.$3.markSnapshotAsCommitted(),
            this.$4.markSnapshotAsCommitted(),
            this.$5.markSnapshotAsCommitted(),
            this.$6.markSnapshotAsCommitted(),
            this.$7.markSnapshotAsCommitted());
        }),
        (t.$14 = function () {
          (this.$1.markSnapshotAsFailed(),
            this.$2.markSnapshotAsFailed(),
            this.$3.markSnapshotAsFailed(),
            this.$4.markSnapshotAsFailed(),
            this.$5.markSnapshotAsFailed(),
            this.$6.markSnapshotAsFailed(),
            this.$7.markSnapshotAsFailed());
        }),
        (t.$12 = function () {
          var e = this.$1.snapshot(),
            t = [],
            n = e.remove.map(function (e) {
              return e.id;
            });
          e.update.forEach(function (e) {
            var n = e.cachedEntity,
              r = e.id;
            n != null && t.push({ id: r, updated: n });
          });
          var r = [];
          this.$7.snapshot().update.forEach(function (e) {
            var t = o("WACryptoManager").decodeSenderKey(e.id),
              n = t.deviceId,
              a = t.groupId;
            e.cachedEntity != null &&
              a &&
              n &&
              r.push({ groupId: a, author: n, updated: e.cachedEntity });
          });
          var a = this.$4.snapshot(),
            i = a.remove.map(function (e) {
              return e.id;
            }),
            l = [];
          a.update.forEach(function (e) {
            var t = e.cachedEntity,
              n = e.id;
            t != null && l.push({ id: n, identity: t });
          });
          var s = this.$5.snapshot().remove,
            u = this.$2.snapshot(),
            c = [];
          for (var d of u.update) {
            var m = d.cachedEntity,
              p = d.id;
            m != null && c.push({ id: p, dhash: m });
          }
          var _ = this.$3.snapshot(),
            f = [];
          for (var g of _.update) {
            var h = g.cachedEntity,
              y = g.id;
            h != null && f.push({ id: y, lastSyncTs: h });
          }
          return t.length === 0 &&
            n.length === 0 &&
            l.length === 0 &&
            r.length === 0 &&
            s.length === 0 &&
            c.length === 0 &&
            f.length === 0 &&
            i.length === 0
            ? null
            : {
                dhashUpdate: c,
                identityRemove: i,
                identityUpdate: l,
                preKeyRemove: s,
                senderKeySessionUpdate: r,
                sessionRemove: n,
                sessionUpdate: t,
                lastSyncTsUpdate: f,
              };
        }),
        (t.warmCache = async function (t) {
          var e = this,
            n = t.map(o("WAJids").interpretAsUserJid).filter(Boolean),
            r = await this.$8.bulkLoadIdentities(n).then(function (t) {
              return e.$4.bulkLoadIdentities(t);
            }),
            a = Array.from(r.values()).reduce(function (e, t) {
              return e.concat(Array.from(t.keys()));
            }, []);
          await this.loadSessions(a);
        }),
        e
      );
    })();
    l.InMemorySignalStoreImpl = R;
  },
  98,
);
