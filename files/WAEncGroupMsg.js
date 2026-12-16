__d(
  "WAEncGroupMsg",
  [
    "MAWODSProxy",
    "WAAsMessageTransport",
    "WACryptoManager",
    "WACryptoManagerUtils",
    "WADbPersonalSenderKeyStatusTxns",
    "WAEncUserMsg",
    "WAGetUserDevices",
    "WAGlobals",
    "WAHex",
    "WAIdentityChangeCutoff",
    "WAIdentityUtils",
    "WAJids",
    "WAMsgTransport.pb",
    "WAOdsEnums",
    "WAPhash",
    "WAPromiseQueue",
    "WAProtocolMediaType",
    "WAResultOrError",
    "WASenderKeyRotationGating",
    "WASortedLists",
    "WATagsLogger",
    "WATimeUtils",
    "encodeProtobuf",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["groupParticipants", "needsSenderKey", "senderKeyId"],
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h = o("WATagsLogger").TAGS(["WAEncGroupMsg"]),
      y = 30 * o("WATimeUtils").DAY_SECONDS,
      C = new (o("WAPromiseQueue").PromiseQueue)();
    function b(e, t, n) {
      return C.enqueue(function () {
        return R(e, t, n);
      });
    }
    function v(e, t, n, r) {
      var o = L(t);
      return !n || E(r.groupParticipants, o)
        ? Promise.resolve()
        : R(
            e,
            r.senderKeyId,
            k(
              o.filter(function (e) {
                return r.needsSenderKey.has(e);
              }),
              t,
            ),
          );
    }
    function S() {
      return (
        o("WASenderKeyRotationGating").isStaleHolderRotationEnabled() ||
        o("WASenderKeyRotationGating").isIdentityChangeRotationEnabled()
      );
    }
    async function R(e, t, n) {
      if (Object.keys(n).length !== 0) {
        if (
          o("WASenderKeyRotationGating").isSenderKeyDistributionRecordEnabled()
        )
          try {
            await o(
              "WADbPersonalSenderKeyStatusTxns",
            ).recordSenderKeyDistribution(e, t, n);
            return;
          } catch (t) {
            if (
              (h.ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "Failed to record the sender key hand-out for ",
                    ": ",
                    "",
                  ])),
                e,
                t,
              ),
              o("MAWODSProxy").odsBumpEntityKey({
                entity: o("WAOdsEnums").Entity.GROUP_SKS_INVALID,
                key: "sender-key-record-failed",
              }),
              S())
            )
              throw t;
          }
        try {
          await o(
            "WADbPersonalSenderKeyStatusTxns",
          ).markSenderKeyDistributionUnknown(e);
        } catch (t) {
          (h.ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Failed to mark sender key distribution unknown for ",
                ": ",
                "",
              ])),
            e,
            t,
          ),
            o("MAWODSProxy").odsBumpEntityKey({
              entity: o("WAOdsEnums").Entity.GROUP_SKS_INVALID,
              key: "sender-key-record-unknown-failed",
            }));
        }
      }
    }
    function L(e) {
      return e
        .flatMap(function (e) {
          return e.devicesInfo;
        })
        .map(function (e) {
          return e.jid;
        });
    }
    function E(e, t) {
      var n = new Set(e);
      return (
        n.delete(o("WAGlobals").getMyDeviceJid()),
        !o("WASortedLists").areEqual(
          o("WASortedLists").asSortedSet(n),
          o("WASortedLists").sortAndDedupe(t),
        )
      );
    }
    function k(e, t) {
      var n = new Set(e),
        r = {};
      return (
        t
          .flatMap(function (e) {
            return e.devicesInfo;
          })
          .forEach(function (e) {
            var t = e.identity,
              o = e.jid;
            n.has(o) && (r[o] = I(t));
          }),
        r
      );
    }
    function I(e) {
      return o("WAHex").toLowerCaseHex(
        o("WAIdentityUtils").removeKeyTypeIfNeeded(e),
      );
    }
    async function T(e, t, n) {
      var r = e.senderKeyId;
      if (
        r == null ||
        e.rotateSenderKey ||
        !o("WATimeUtils").happenedWithin(e.ts, y)
      )
        return o("WAResultOrError").makeError("sender-key-invalid");
      var a = await n.cryptoManager.storage.loadSenderKeySession(
        t,
        o("WAGlobals").getMyDeviceJid(),
      );
      if (a.success === !1 || a.value.senderKeyStates.length === 0)
        return o("WAResultOrError").makeError("sender-key-missing");
      var i = a.value.senderKeyStates.at(-1);
      return i == null
        ? o("WAResultOrError").makeError("sender-key-missing")
        : i.senderKeyId !== e.senderKeyId
          ? o("WAResultOrError").makeError("sender-key-id-mismatch")
          : o("WAResultOrError").makeResult({ senderKeyId: r });
    }
    function D(e) {
      return e.senderKeyId == null
        ? "sender-key-not-created"
        : e.rotateSenderKey
          ? "sender-key-rotation-requested"
          : "sender-key-expired";
    }
    function x(e, t) {
      return e === "sender-key-invalid" && r("gkx")("30687") ? D(t) : e;
    }
    async function $(e, t) {
      var n = await o("WACryptoManager").rotateGroupSenderKey(
        t.cryptoManager,
        e,
        o("WAGlobals").getMyDeviceJid(),
      );
      return (
        await o("WADbPersonalSenderKeyStatusTxns").markSenderKeyAsRotated(
          e,
          n.senderKeyId,
          o("WATimeUtils").unixTime(),
          S(),
        ),
        { senderKeyId: n.senderKeyId }
      );
    }
    function P(e, t, n, r, a, i, l) {
      var s;
      if (e.success === !1) return { rotate: !0, reason: e.error };
      var u =
        (s = o("WASenderKeyRotationGating").isStaleHolderRotationEnabled()
          ? w(t, n, r)
          : null) != null
          ? s
          : o("WASenderKeyRotationGating").isIdentityChangeRotationEnabled()
            ? N(t, n, a, i, l)
            : null;
      return u != null
        ? { rotate: !0, reason: u }
        : { rotate: !1, senderKeyId: e.value.senderKeyId };
    }
    function N(e, t, n, r, o) {
      if (e == null) return "sender-key-record-unknown";
      if (M(e, t)) return "sender-key-unrecorded-holder";
      var a =
        Array.from(r).some(function (t) {
          return e[t] != null;
        }) ||
        n.some(function (t) {
          return t.devicesInfo.some(function (t) {
            var n,
              r = t.identity,
              a = t.jid,
              i = e[a];
            return (
              i != null &&
              (i !== I(r) || i !== I((n = o.get(a)) != null ? n : r))
            );
          });
        });
      return a ? "sender-key-identity-changed" : null;
    }
    function M(e, t) {
      return (
        t != null &&
        Array.from(t).some(function (t) {
          return e[t] == null;
        })
      );
    }
    function w(e, t, n) {
      return e == null
        ? "sender-key-record-unknown"
        : M(e, t)
          ? "sender-key-unrecorded-holder"
          : Object.keys(e).every(function (e) {
                return n.has(e);
              })
            ? null
            : "sender-key-stale-holder";
    }
    function A(e, t) {
      var n = e.map(function (e) {
        return e.user;
      });
      if (t.size === 0) return n;
      var r = new Set(n);
      return (
        t.forEach(function (e) {
          return r.add(o("WAJids").extractUserJid(e));
        }),
        Array.from(r)
      );
    }
    function F(e, t) {
      return t.size === 0
        ? e
        : e.map(function (e) {
            return babelHelpers.extends({}, e, {
              devicesInfo: e.devicesInfo.filter(function (e) {
                var n = e.jid;
                return !t.has(n);
              }),
            });
          });
    }
    function O(e, t, n, r, a, i) {
      var l,
        s =
          (l = r == null ? void 0 : r.excludedDevices) != null ? l : new Set();
      return C.enqueue(async function () {
        var l = await o("WADbPersonalSenderKeyStatusTxns").getSenderKeyStatus(
            e,
          ),
          u = await T(l, e, a),
          d = await o("WAGetUserDevices").getUserDevices(
            A(t, s),
            a.cryptoManager,
          ),
          m = o("WAIdentityChangeCutoff").excludeChangedBeforeRotation(r, d),
          p = m.changedSinceReceipt,
          _ = m.excluded,
          f = F(t, p);
        o("WAIdentityChangeCutoff").failIfNoContactLeft(
          "rotation",
          L(t).filter(function (e) {
            return p.has(e);
          }),
          L(f),
        );
        var g = P(
            u,
            l.distributedTo,
            l.hasSenderKey,
            new Set(d),
            f,
            _,
            o("WASenderKeyRotationGating").isIdentityChangeRotationEnabled()
              ? await W(f, a)
              : new Map(),
          ),
          y = d.filter(function (e) {
            return !_.has(e);
          }),
          C = new Set(y),
          b = new Set(y),
          S = d.filter(function (e) {
            return _.has(e);
          });
        if (!g.rotate) {
          var R;
          (((R = l.hasSenderKey) != null ? R : []).forEach(function (e) {
            return b.delete(e);
          }),
            i.addPoint("no_sk_rotation", {
              int: { noRotationNeedsSK: b.size },
            }));
          var E = {
            senderKeyId: g.senderKeyId,
            needsSenderKey: b,
            groupParticipants: C,
            recipients: f,
            excludedGroupDevices: S,
          };
          return (await v(e, f, n, E), E);
        }
        (h.LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "Rotating sender key for group ",
              " because ",
              "",
            ])),
          e,
          g.reason,
        ),
          o("MAWODSProxy").odsBumpEntityKey({
            entity: o("WAOdsEnums").Entity.GROUP_SKS_INVALID,
            key: x(g.reason, l),
          }),
          i.addPoint("sender_key_rotation_start"));
        var k = await $(e, a);
        i.addPoint("sender_key_rotation_end");
        var I = {
          senderKeyId: k.senderKeyId,
          needsSenderKey: b,
          groupParticipants: C,
          recipients: f,
          excludedGroupDevices: S,
        };
        return (await v(e, f, n, I), I);
      });
    }
    async function B(t, n, r, a, i, l, s, u, c) {
      s.addPoint("enc_group_start");
      var y = a.type === "text" && a.isRevoked,
        C =
          u === !0 &&
          o("WASenderKeyRotationGating").isIdentityChangeRotationEnabled()
            ? q(n)
            : null,
        v = await O(t, n, !y, c, i, s),
        S = v.groupParticipants,
        R = v.needsSenderKey,
        I = v.senderKeyId,
        T = babelHelpers.objectWithoutPropertiesLoose(v, e),
        D = T.recipients;
      (h.LOG(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "Finish rotate participant info",
          ])),
      ),
        s.addPoint("rotated_participant_info"));
      var x = null,
        $,
        P,
        N = L(D),
        M = E(S, N);
      S.delete(o("WAGlobals").getMyDeviceJid());
      var w =
        a.type === "media"
          ? o("WAProtocolMediaType").castToProtocolMediaType(a.mediaType)
          : null;
      if (M || y) {
        var A = new Set(),
          F = await o("WAEncUserMsg").encryptGroupFanoutMsg(
            N,
            {
              type: "message",
              messageBytes: r,
              messageType: a,
              chat: t,
              backupDirective: l,
            },
            i,
            C,
            A,
          );
        (C != null &&
          o("WAIdentityChangeCutoff").failIfPinLeftNoContact(
            "encrypt_fanout",
            N,
            N,
            F != null ? F : [],
            A,
          ),
          F &&
            !(a.type === "text" && a.isInvisible === !0) &&
            (($ = F),
            (P = {
              encType: "group",
              to: t,
              v: r.version === "v3" ? "3" : "2",
              type: "skmsg",
              mediaType: w,
              ciphertext: null,
            })),
          h.LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "Finish group fanout msg",
              ])),
          ),
          s.addPoint("finish_group_fanout_msg"));
      } else {
        var B;
        if (r.version === "v3") {
          var W = o("WAAsMessageTransport").asMessageTransport(r.bytes);
          B = o("encodeProtobuf")
            .encodeProtobuf(o("WAMsgTransport.pb").MessageTransportSpec, W)
            .readByteArrayView();
        } else B = r.bytes;
        var V = await o("WACryptoManagerUtils").encryptGroupContentWithMetrics(
          t,
          B,
          i,
        );
        if (
          (h.LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "Finish encrypt group content",
              ])),
          ),
          s.addPoint("finish_encrypt_group_content"),
          V.success)
        ) {
          h.LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "Encrypt success",
              ])),
          );
          var H = V.value,
            G = I !== H.senderKeyId;
          if (
            (G &&
              S.forEach(function (e) {
                return R.add(e);
              }),
            R.size > 0)
          ) {
            var z = {
              groupId: t,
              axolotlSenderKeyDistributionMessage: o("WAHex").bytesToBuffer(
                H.senderKeyDistributionProto,
              ),
            };
            h.LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "start key distribution",
                ])),
            );
            var j = N.filter(function (e) {
              return R.has(e);
            });
            G && (await b(t, H.senderKeyId, k(j, D)));
            var K = await U(j, z, i, C),
              Q = K.nodes,
              X = K.pinSkipped;
            (h.LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "end key distribution",
                ])),
            ),
              s.addPoint("finish_skdm_enc_node"),
              C != null &&
                o("WAIdentityChangeCutoff").failIfPinLeftNoContact(
                  "encrypt_skdm",
                  N,
                  j,
                  Q,
                  X,
                ),
              Q.length > 0 &&
                (($ = Q),
                (x = {
                  group: t,
                  senderKeyId: H.senderKeyId,
                  knowsSenderKey:
                    C != null
                      ? new Set(
                          Q.map(function (e) {
                            return e.to;
                          }),
                        )
                      : new Set(j),
                })));
          }
          ((P = {
            encType: "group",
            to: t,
            v: r.version === "v2" ? "2" : "3",
            type: H.ciphertext.type,
            mediaType: w,
            ciphertext: H.ciphertext.ciphertext,
          }),
            a.type === "text" &&
              a.isInvisible === !0 &&
              (P = {
                encType: "group",
                to: t,
                v: r.version === "v2" ? "2" : "3",
                type: "skmsg",
                mediaType: null,
                ciphertext: null,
              }));
        }
      }
      var Y = await o("WAPhash").calculatePHash(
        N.concat(T.excludedGroupDevices, o("WAGlobals").getMyDeviceJid()),
      );
      return (
        s.addPoint("phash_finish"),
        { phash: Y, participants: $, encNode: P, senderKeyDistributionInfo: x }
      );
    }
    async function W(e, t) {
      var n = await t.cryptoManager.storage.bulkLoadIdentities(
          e.map(function (e) {
            return e.user;
          }),
        ),
        r = new Map();
      return (
        n.forEach(function (e) {
          return e.forEach(function (e, t) {
            return r.set(t, e);
          });
        }),
        r
      );
    }
    function q(e) {
      return new Map(
        e
          .flatMap(function (e) {
            return e.devicesInfo;
          })
          .map(function (e) {
            var t = e.identity,
              n = e.jid;
            return [n, t];
          }),
      );
    }
    function U(e, t, n, r) {
      var a = o("WAAsMessageTransport").asMessageTransport(null, null, t),
        i = o("encodeProtobuf")
          .encodeProtobuf(o("WAMsgTransport.pb").MessageTransportSpec, a)
          .readByteArrayView();
      return o("WACryptoManagerUtils")
        .bulkEncrypt(
          new Map(
            e.map(function (e) {
              return [
                e,
                r == null
                  ? { plaintext: i }
                  : { plaintext: i, identityKey: r.get(e) },
              ];
            }),
          ),
          n,
        )
        .then(function (e) {
          var t = e.encrypted,
            n = e.pinSkipped,
            r = [];
          return (
            t.forEach(function (e, t) {
              r.push({
                encType: "device",
                to: t,
                v: "3",
                type: e.type,
                ciphertext: e.ciphertext,
                mediaType: null,
                count: null,
                baseKey: null,
              });
            }),
            { nodes: r, pinSkipped: n }
          );
        });
    }
    ((l.getIdentityFingerprint = I), (l.encryptGroupMsg = B));
  },
  98,
);
