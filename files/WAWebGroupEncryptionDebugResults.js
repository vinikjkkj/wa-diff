__d(
  "WAWebGroupEncryptionDebugResults",
  [
    "WALruCache",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebGroupEncryptionDebugGating",
  ],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s(t, n, r, a, i) {
      if (
        o("WAWebGroupEncryptionDebugGating").isGroupEncryptionDebugEnabled()
      ) {
        var l = o(
            "WAWebApiMembershipApprovalRequestStore",
          ).getMembershipFormAnswersVersion({
            keyId: r.keyId,
            payload: r.encryptedPayload.slice().buffer,
            requestId: null,
            reportingToken: {
              token: r.reportingToken.slice().buffer,
              version: r.reportingTokenVersion,
            },
          }),
          s = "key " + r.keyId,
          u =
            a == null
              ? "Decrypted with " +
                s +
                " \xB7 reporting token matches the answers"
              : a === "invalid_reporting_token"
                ? i
                  ? "Decrypted with " +
                    s +
                    " \xB7 reporting token doesn't match the answers"
                  : "Web rejected the answers: invalid reporting token"
                : a === "key_missing"
                  ? "Couldn't decrypt: this device didn't have " + s
                  : a === "key_read_failed"
                    ? "Couldn't decrypt: couldn't read " + s + " from storage"
                    : a === "invalid_payload"
                      ? "Couldn't decrypt: the answers are malformed"
                      : a === "cryptographic_failure"
                        ? "Couldn't decrypt: " + s + " didn't work"
                        : a === "unknown"
                          ? "Couldn't decrypt (unknown reason)"
                          : (function () {
                              throw Error(
                                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                  a,
                              );
                            })();
        (e != null ||
          (e = new (o("WALruCache").LruCache)({
            sizeLimit: 100,
            getSize: function () {
              return 1;
            },
          })),
          e.put(c(t, n, l), u));
      }
    }
    function u(t, n, r) {
      var o;
      return (o = e) == null ? void 0 : o.get(c(t, n, r));
    }
    function c(e, t, n) {
      return e.toString() + ":" + t.toString() + ":" + n;
    }
    ((l.recordDecryption = s), (l.lastDecryption = u));
  },
  98,
);
