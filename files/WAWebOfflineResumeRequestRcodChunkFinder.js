__d(
  "WAWebOfflineResumeRequestRcodChunkFinder",
  [
    "WACryptoPkcs7",
    "WALogger",
    "WAWebBackendJobs.flow",
    "WAWebCryptoLibrary",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgTypes",
    "WAWebProtobufsE2E.pb",
    "WAWebRcodResumeBoundaryIdentity",
    "WAWebSessionScope",
    "WAWebUserUtils",
    "decodeProtobuf",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 1e3,
      d = 500,
      m = (function () {
        function t() {
          ((this.$1 = null), (this.$2 = null), (this.$3 = Promise.resolve()));
        }
        var n = t.prototype;
        return (
          (n.start = function (t, n) {
            ((this.$1 = { requestId: t, isConnectionOpen: n }),
              (this.$2 = null),
              (this.$3 = Promise.resolve()));
          }),
          (n.stop = function () {
            ((this.$1 = null), (this.$2 = null), (this.$3 = Promise.resolve()));
          }),
          (n.isSearching = function () {
            return this.$1 != null;
          }),
          (n.getChosenChunk = function (t) {
            var e,
              n = this.$2;
            return n == null ||
              t < d ||
              ((e = this.$1) == null ? void 0 : e.isConnectionOpen()) !== !0 ||
              !o(
                "WAWebRcodResumeBoundaryIdentity",
              ).isCurrentRcodBoundaryAccount(n.boundary.accountLid)
              ? null
              : n;
          }),
          (n.check = function (t, n) {
            var e = this,
              r = this.$1;
            r == null ||
              !this.$4(r) ||
              n < d ||
              !_(t) ||
              (this.$3 = this.$3
                .then(function () {
                  return e.$5(t, r);
                })
                .catch(p));
          }),
          (n.$4 = function (t) {
            return t === this.$1 && this.$2 == null && t.isConnectionOpen();
          }),
          (n.$5 = async function (n, r) {
            var t = n.encs,
              a = t[0],
              i = n.msgInfo,
              l = o("WAWebUserUtils").getMaybeMeLidUser();
            if (!(l == null || !this.$4(r))) {
              var u = await o(
                "WAWebCryptoLibrary",
              ).decryptSignalMsgWithoutSaving(
                i.author,
                a.ciphertext,
                a.sessionType === "pq"
                  ? o("WAWebSessionScope").SessionScope.PQ
                  : null,
                c,
              );
              if (this.$4(r)) {
                if (!u.success) {
                  u.error === "errCounterTooFarAhead" &&
                    o("WALogger").LOG(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][rcod] counter gap too large for early decryption; keeping candidate in queue",
                        ])),
                    );
                  return;
                }
                var d = f(u.value, r.requestId);
                if (
                  !(d == null || l !== o("WAWebUserUtils").getMaybeMeLidUser())
                ) {
                  var m = await o(
                    "WAWebRcodResumeBoundaryIdentity",
                  ).makeRcodBoundaryIdentity(
                    i.externalId,
                    r.requestId,
                    a.ciphertext,
                  );
                  m != null &&
                    this.$4(r) &&
                    ((this.$2 = {
                      externalId: i.externalId,
                      notification: d,
                      boundary: m,
                    }),
                    o("WALogger").LOG(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "[offline-resume][rcod] chose the matching RCOD chunk",
                        ])),
                    ));
                }
              }
            }
          }),
          t
        );
      })();
    function p(e) {
      o("WALogger")
        .WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[offline-resume][rcod] the RCOD chunk check failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("offline-resume-rcod-chunk-check", { sampling: 0.01 });
    }
    function _(e) {
      var t = e.encs,
        n = e.msgInfo;
      return (
        n.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT &&
        n.category === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer &&
        o("WAWebUserUtils").isMePrimary(n.author) &&
        t.length === 1 &&
        t[0].e2eType === o("WAWebBackendJobs.flow").CiphertextType.Msg
      );
    }
    function f(e, t) {
      var n,
        r =
          (n = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufsE2E.pb").MessageSpec,
            o("WACryptoPkcs7").unpadPkcs7(new Uint8Array(e)),
          ).protocolMessage) == null
            ? void 0
            : n.historySyncNotification;
      return r != null &&
        r.syncType ===
          o("WAWebProtobufsE2E.pb").Message$HistorySyncType
            .RECENT_CONVERSATIONS_ON_DEMAND &&
        r.peerDataRequestSessionId === t
        ? r
        : null;
    }
    ((l.MIN_OFFLINE_MESSAGES_LEFT = d), (l.RcodChunkFinder = m));
  },
  98,
);
