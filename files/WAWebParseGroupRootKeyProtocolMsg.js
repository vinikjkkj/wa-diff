__d(
  "WAWebParseGroupRootKeyProtocolMsg",
  [
    "WALongInt",
    "WAWebGroupRootKeyCrypto",
    "WAWebProtobufsE2E.pb",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    var e = /^\d{1,10}$/,
      s = 366,
      u = 512;
    function c(e, t) {
      t === void 0 && (t = new Set());
      var n = e.protocolMessage;
      return n != null
        ? m(n, t)
        : e.groupRootKeyShare != null
          ? p(e.groupRootKeyShare, !0, t)
          : null;
    }
    function d(e) {
      return r("compactMap")(e, function (e) {
        return h({
          keyId: e.keyId,
          groupRootKey: e.rootKey,
          createdTimestampMs: e.createdTimestampMs,
        });
      });
    }
    function m(e, t) {
      var n;
      return e.type ===
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_SHARE
        ? p(e.groupRootKeyShare, !1, t)
        : e.type ===
            o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
              .GROUP_ROOT_KEY_REQUEST
          ? {
              type: "request",
              keyId: y((n = e.groupRootKeyRequest) == null ? void 0 : n.keyId),
            }
          : null;
    }
    function p(e, t, n) {
      var r,
        o = ((r = e == null ? void 0 : e.keys) != null ? r : []).slice(0, u),
        a = null,
        i = [],
        l = [],
        c = new Set();
      for (var d of o) {
        var m = h(d),
          p = m != null && !c.has(m.keyId) ? m : null;
        (p != null && c.add(p.keyId),
          p != null && a == null
            ? (a = p)
            : p != null && f(p, i, n)
              ? i.push(p)
              : p != null && g(l, p, s - 1));
      }
      for (
        var y = Array.from(n),
          C = i
            .sort(function (e, t) {
              return y.indexOf(e.keyId) - y.indexOf(t.keyId);
            })
            .slice(0, s - 1),
          b = l.slice();
        b.length > s - 1 - C.length;
      )
        b.splice(_(b), 1);
      return {
        type: "share",
        entries: a != null ? [a].concat(C, b) : [],
        isLegacyField: t,
      };
    }
    function _(e) {
      var t = 0;
      return (
        e.forEach(function (n, r) {
          n.keyId < e[t].keyId && (t = r);
        }),
        t
      );
    }
    function f(e, t, n) {
      return (
        n.has(e.keyId) &&
        !t.some(function (t) {
          var n = t.keyId;
          return n === e.keyId;
        })
      );
    }
    function g(e, t, n) {
      if (e.length < n) {
        e.push(t);
        return;
      }
      var r = _(e);
      t.keyId > e[r].keyId && (e[r] = t);
    }
    function h(e) {
      var t = y(e.keyId),
        n = e.groupRootKey;
      return t == null ||
        n == null ||
        n.byteLength !== o("WAWebGroupRootKeyCrypto").GROUP_ROOT_KEY_BYTES
        ? null
        : {
            keyId: t,
            rootKey: new Uint8Array(n),
            createdTimestampMs: o("WALongInt").maybeNumber(
              e.createdTimestampMs,
            ),
            expiryTimestampMs: null,
          };
    }
    function y(t) {
      if (t == null || !e.test(t)) return null;
      var n = Number(t);
      return o("WAWebGroupRootKeyCrypto").isValidKeyId(n) ? n : null;
    }
    ((l.parseGroupRootKeyProtocolMsg = c),
      (l.parseHistorySyncGroupRootKeys = d),
      (l.parseKeyId = y));
  },
  98,
);
