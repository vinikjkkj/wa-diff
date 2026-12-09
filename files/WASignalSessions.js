__d(
  "WASignalSessions",
  ["WABinary", "WACryptoLibraryConfig", "WASignalKeys", "WASignalOther", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 3,
      s = 4,
      u = 40;
    function c(e) {
      return !o("WACryptoLibraryConfig").getCryptoLibraryConfig()
        .S508658AutoAcknowledgeStaleSessions || e.initialExchangeInfo == null
        ? e
        : v(
            e.local,
            e.remote,
            e.rootKey,
            e.recvChains,
            e.sendChain,
            null,
            e.prevSendChainHighestIndex,
            e.prevSessions,
            e.aliceBaseKey,
            e.sessionVersion,
          );
    }
    function d(e, t) {
      return m(e, 0, t, []);
    }
    function m(e, t, n, r) {
      return {
        ratchetPubKey: e,
        nextMsgIndex: t,
        chainKey: n,
        unusedMsgKeys: r,
      };
    }
    function p(e, t) {
      return _(e, 0, t);
    }
    function _(e, t, n) {
      return { ratchetKey: e, nextMsgIndex: t, chainKey: n };
    }
    function f(e, t, n, r, o) {
      return (
        r === void 0 && (r = null),
        o === void 0 && (o = null),
        {
          remoteOneTimeId: e,
          remoteSignedId: t,
          localOneTimePubKey: n,
          kyberPreKeyId: r,
          kemCiphertext: o,
        }
      );
    }
    function g(e, t) {
      return v(
        e.local,
        e.remote,
        e.rootKey,
        e.recvChains,
        e.sendChain,
        e.initialExchangeInfo,
        e.prevSendChainHighestIndex,
        t,
        e.aliceBaseKey,
        e.sessionVersion,
      );
    }
    function h(e, t) {
      return g(e, [I(t)].concat(t.prevSessions.slice(0, u - 1)));
    }
    function y(e, t, n) {
      return v(
        e.local,
        e.remote,
        e.rootKey,
        t,
        n,
        e.initialExchangeInfo,
        e.prevSendChainHighestIndex,
        e.prevSessions,
        e.aliceBaseKey,
        e.sessionVersion,
      );
    }
    function C(e, t, n, r) {
      return (
        n === void 0 && (n = e.sendChain),
        v(
          e.local,
          e.remote,
          r,
          t,
          n,
          null,
          Math.max(e.sendChain.nextMsgIndex - 1, 0),
          e.prevSessions,
          e.aliceBaseKey,
          e.sessionVersion,
        )
      );
    }
    function b(t, n, r, o, a, i, l, s) {
      return (s === void 0 && (s = e), v(t, n, r, o, a, i, 0, [], l, s));
    }
    function v(t, n, r, o, a, i, l, s, u, c) {
      return (
        c === void 0 && (c = e),
        {
          sessionVersion: c,
          local: t,
          remote: n,
          rootKey: r,
          sendChain: a,
          recvChains: o,
          initialExchangeInfo: i,
          prevSendChainHighestIndex: l,
          prevSessions: s,
          aliceBaseKey: u,
        }
      );
    }
    function S(e, t) {
      var n = new (o("WABinary").Binary)(t),
        r = o("WASignalOther").readBytes(n, 32),
        a = o("WASignalOther").readBytes(n, 32),
        i = o("WASignalOther").readBytes(n, 16);
      return R(e, r, a, i);
    }
    function R(e, t, n, r) {
      return { index: e, cipherKey: t, macKey: n, iv: r };
    }
    function L(e) {
      return {
        senderRatchetKey: e.ratchetPubKey,
        chainKey: { index: e.nextMsgIndex, key: e.chainKey },
        messageKeys: e.unusedMsgKeys,
      };
    }
    function E(e) {
      var t = e.ratchetKey;
      return {
        senderRatchetKey: t.serializedPubKey,
        senderRatchetKeyPrivate: t.privateKey,
        chainKey: { index: e.nextMsgIndex, key: e.chainKey },
      };
    }
    function k(t) {
      var n,
        r = t.initialExchangeInfo,
        o = t.local,
        a = t.remote,
        i = void 0;
      if (r) {
        var l = r.remoteOneTimeId;
        i = {
          preKeyId: l != null ? l : void 0,
          signedPreKeyId: r.remoteSignedId,
          baseKey: r.localOneTimePubKey,
          kyberPreKeyId: r.kyberPreKeyId != null ? r.kyberPreKeyId : void 0,
          kyberCiphertext: r.kemCiphertext != null ? r.kemCiphertext : void 0,
        };
      }
      return {
        currentSession: {
          sessionVersion: (n = t.sessionVersion) != null ? n : e,
          localIdentityPublic: o.pubKey,
          remoteIdentityPublic: a.pubKey,
          rootKey: t.rootKey,
          previousCounter: t.prevSendChainHighestIndex,
          senderChain: E(t.sendChain),
          receiverChains: t.recvChains.map(L),
          pendingPreKey: i,
          remoteRegistrationId: a.regId,
          localRegistrationId: o.regId,
          aliceBaseKey: t.aliceBaseKey,
        },
        previousSessions: t.prevSessions,
      };
    }
    function I(t) {
      var n,
        r = t.initialExchangeInfo,
        a = t.local,
        i = t.remote,
        l = t.sendChain,
        s = void 0;
      if (r) {
        var u = r.remoteOneTimeId;
        s = {
          preKeyId: u != null ? u : void 0,
          signedPreKeyId: r.remoteSignedId,
          baseKey: o("WASignalOther").toBuffer(r.localOneTimePubKey),
          kyberPreKeyId: r.kyberPreKeyId != null ? r.kyberPreKeyId : void 0,
          kyberCiphertext:
            r.kemCiphertext != null
              ? o("WASignalOther").toBuffer(r.kemCiphertext)
              : void 0,
        };
      }
      return {
        sessionVersion: (n = t.sessionVersion) != null ? n : e,
        localIdentityPublic: o("WASignalOther").toBuffer(a.pubKey),
        remoteIdentityPublic: o("WASignalOther").toBuffer(i.pubKey),
        rootKey: o("WASignalOther").toBuffer(t.rootKey),
        previousCounter: t.prevSendChainHighestIndex,
        senderChain: {
          senderRatchetKey: o("WASignalOther").toBuffer(
            l.ratchetKey.serializedPubKey,
          ),
          senderRatchetKeyPrivate: o("WASignalOther").toBuffer(
            l.ratchetKey.privateKey,
          ),
          chainKey: {
            index: l.nextMsgIndex,
            key: o("WASignalOther").toBuffer(l.chainKey),
          },
          messageKeys: [],
        },
        receiverChains: t.recvChains.map(function (e) {
          return {
            senderRatchetKey: o("WASignalOther").toBuffer(e.ratchetPubKey),
            chainKey: {
              index: e.nextMsgIndex,
              key: o("WASignalOther").toBuffer(e.chainKey),
            },
            messageKeys: e.unusedMsgKeys.map(function (e) {
              return {
                index: e.index,
                cipherKey: o("WASignalOther").toBuffer(e.cipherKey),
                macKey: o("WASignalOther").toBuffer(e.macKey),
                iv: o("WASignalOther").toBuffer(e.iv),
              };
            }),
          };
        }),
        pendingPreKey: s,
        remoteRegistrationId: i.regId,
        localRegistrationId: a.regId,
        aliceBaseKey:
          t.aliceBaseKey == null
            ? void 0
            : o("WASignalOther").toBuffer(t.aliceBaseKey),
      };
    }
    function T(e) {
      var t = M(e.currentSession, "currentSession");
      return x(t, e.previousSessions);
    }
    function D(e) {
      return x(e, []);
    }
    function x(t, n) {
      var a,
        i = (a = t.sessionVersion) != null ? a : e;
      if (i < e || i > s) throw r("err")("Signal: bad session version " + i);
      var l = M(t.senderChain, "senderChain"),
        u = M(l.chainKey, "senderChain.chainKey"),
        c = _(
          o("WASignalKeys").makeSerializedKeyPairFrom(
            N(l.senderRatchetKeyPrivate, 32, "senderRatchetKeyPrivate"),
            P(l.senderRatchetKey, "senderRatchetKey"),
          ),
          M(u.index, "senderChain.chainKey.index"),
          N(u.key, 32, "senderChain.chainKey.key"),
        ),
        d = M(t.receiverChains, "receiverChains").map(function (e) {
          var t = M(e.chainKey, "receiverChains[].chainKey");
          return m(
            P(e.senderRatchetKey, "receiverChains[].senderRatchetKey"),
            M(t.index, "receiverChains[].chainKey.index"),
            N(t.key, 32, "receiverChains[].chainKey.key"),
            $(e.messageKeys),
          );
        }),
        p = {
          regId: o("WASignalOther").castRegistrationId(
            M(t.localRegistrationId, "localRegistrationId"),
          ),
          pubKey: P(t.localIdentityPublic, "localIdentityPublic"),
        },
        g = {
          regId: o("WASignalOther").castRegistrationId(
            M(t.remoteRegistrationId, "remoteRegistrationId"),
          ),
          pubKey: P(t.remoteIdentityPublic, "remoteIdentityPublic"),
        },
        h = t.pendingPreKey,
        y = null;
      if (h) {
        var C = h.preKeyId;
        y = f(
          C != null ? o("WASignalKeys").castToPreKeyId(C) : null,
          o("WASignalKeys").castToSignedPreKeyId(
            M(h.signedPreKeyId, "pendingPreKey.signedPreKeyId"),
          ),
          P(h.baseKey, "pendingPreKey.baseKey"),
          h.kyberPreKeyId != null ? h.kyberPreKeyId : null,
          h.kyberCiphertext != null ? new Uint8Array(h.kyberCiphertext) : null,
        );
      }
      var b = t.aliceBaseKey == null ? null : P(t.aliceBaseKey, "aliceBaseKey");
      return v(
        p,
        g,
        N(t.rootKey, 32, "rootKey"),
        d,
        c,
        y,
        t.previousCounter || 0,
        n,
        b,
        i,
      );
    }
    function $(e) {
      return e.map(function (e) {
        return {
          index: M(e.index, "messageKeys[].index"),
          cipherKey: N(e.cipherKey, 32, "messageKeys[].cipherKey"),
          macKey: N(e.macKey, 32, "messageKeys[].macKey"),
          iv: N(e.iv, 16, "messageKeys[].iv"),
        };
      });
    }
    function P(e, t) {
      return o("WASignalKeys").castToSerializedPubKey(new Uint8Array(M(e, t)));
    }
    function N(e, t, n) {
      return o("WASignalOther").toBytes(M(e, n), t);
    }
    function M(e, t) {
      if (e == null) throw r("err")("Signal: protobuf is missing " + t);
      return e;
    }
    ((l.FORMAT_VERSION = e),
      (l.PQXDH_FORMAT_VERSION = s),
      (l.MAX_PREVIOUS_SESSIONS = u),
      (l.maybeClearPendingPreKey = c),
      (l.makeFreshRecvChain = d),
      (l.makeRecvChain = m),
      (l.makeFreshSendChain = p),
      (l.makeSendChain = _),
      (l.makeInitialExchangeInfo = f),
      (l.setPrevSessions = g),
      (l.archiveReplacedSession = h),
      (l.updateChains = y),
      (l.ratchetSession = C),
      (l.makeFreshSession = b),
      (l.makeSession = v),
      (l.splitMsgKey = S),
      (l.serializeSession = k),
      (l.detachSession = I),
      (l.parseSessionFromRecord = T),
      (l.parseSession = D),
      (l.parseSessionWithPreviousSessions = x),
      (l.bytesOrThrow = N),
      (l.definedOrThrow = M));
  },
  98,
);
