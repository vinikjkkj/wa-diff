__d(
  "WAWebMembershipFormTelemetry",
  [
    "GroupRootKeyDecryptionFalcoEvent",
    "GroupRootKeyEncryptionFalcoEvent",
    "Promise",
    "WABinary",
    "WACrc32",
    "WALogger",
    "WAWebABProps",
    "WAWebGroupRootKeyStore",
    "WAWebGroupRootKeyTelemetry",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d(t, n, r, a, i) {
      if (a) {
        var l = i ? "admin retry" : "join";
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[GMF] ",
              ": encrypted answers accepted for ",
              " (key ",
              ", reporting token version ",
              ")",
            ])),
          l,
          t.toLogString(),
          String(n),
          String(r),
        );
      }
    }
    var m = "membership_form_answer",
      p = "one",
      _ = {
        threw: [null, "unknown"],
        public_key_missing: ["public_key_lookup", "public_key_missing"],
        public_key_fetch_failed: [
          "public_key_lookup",
          "public_key_fetch_failed",
        ],
        public_key_validation: ["public_key_validation", "invalid_public_key"],
        identity_unavailable: ["identity_validation", "identity_unavailable"],
        invalid_identity: ["identity_validation", "invalid_identity"],
        key_encapsulation: ["key_encapsulation", "key_encapsulation_failed"],
        serialization_failed: ["payload_serialization", "serialization_failed"],
        payload_encryption: ["payload_encryption", "encryption_failed"],
        key_fingerprint: ["payload_encryption", "unknown"],
      },
      f = new Map(),
      g = new Map(),
      h = 500,
      y = 0,
      C = new Set(),
      b = 256;
    function v() {
      return (
        o("WAWebGroupRootKeyTelemetry").isGroupRootKeyTelemetryEnabled() &&
        o("WAWebABProps").getABPropConfigValue(
          "group_membership_form_gem_enabled",
        )
      );
    }
    function S(e) {
      var t = e.claim,
        n = e.groupWid,
        r = e.identityMismatched,
        a = r === void 0 ? !1 : r,
        i = e.matched,
        l = e.requestIdMismatched,
        s = l === void 0 ? !1 : l,
        u = R(i, a, s),
        c = n.toString() + ":" + t + ":" + (u != null ? u : "success");
      if (!(!v() || C.has(c))) {
        if ((C.add(c), C.size > b)) {
          var d = C.values().next().value;
          d != null && C.delete(d);
        }
        o("WAWebGroupRootKeyTelemetry").logLifecycleOperation(n, {
          operation: "fingerprint_verification",
          result: u == null ? "success" : "failure",
          failure_reason: u,
          operation_duration_bucket: null,
          share_reason: null,
        });
      }
    }
    function R(e, t, n) {
      return t
        ? "identity_mismatch"
        : n
          ? "request_id_mismatch"
          : e
            ? null
            : "fingerprint_mismatch";
    }
    function L(e, t) {
      if (v()) {
        var n = e === "success" ? null : _[e],
          a = o("WAWebGroupRootKeyTelemetry").getDurationBucket(t);
        try {
          r("GroupRootKeyEncryptionFalcoEvent").log(function () {
            return babelHelpers.extends(
              {},
              o("WAWebGroupRootKeyTelemetry").getFalcoBaseFields(),
              {
                content_type: m,
                result: n == null ? "success" : "failure",
                encryption_duration_bucket: a,
                attempt_bucket: p,
                failure_stage: n == null ? void 0 : n[0],
                failure_reason: n == null ? void 0 : n[1],
              },
            );
          });
        } catch (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] failed to log an encryption event",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-root-key-encryption-log-failed", {
              sampling: 0.01,
            });
        }
      }
    }
    function E() {
      var e = y;
      return (
        (y += 1),
        { order: e, startMs: o("WAWebGroupRootKeyTelemetry").startTimer() }
      );
    }
    function k(e) {
      var t = e.encryptedPayload,
        a = e.failureReason,
        i = e.groupWid,
        l = e.keyId,
        s = e.keyObtained,
        d = e.requesteeWid,
        _ = e.start;
      if (v()) {
        var f = a === "key_missing",
          g = T({
            order: _.order,
            request: i.toString() + ":" + d.toString(),
            submission: l + ":" + r("WACrc32")(o("WABinary").Binary.build(t)),
            keyMissing: f,
            keyObtained: s,
          }),
          h = f
            ? null
            : o("WAWebGroupRootKeyTelemetry").getDurationBucket(_.startMs);
        (c || (c = n("Promise")))
          .all([
            o("WAWebGroupRootKeyTelemetry").getGroupSizeBucket(i),
            o("WAWebGroupRootKeyStore")
              .getCurrentGroupRootKey(i)
              .catch(function () {
                return null;
              }),
          ])
          .then(function (e) {
            var t = e[0],
              n = e[1];
            r("GroupRootKeyDecryptionFalcoEvent").log(function () {
              return babelHelpers.extends(
                {},
                o("WAWebGroupRootKeyTelemetry").getFalcoBaseFields(),
                {
                  content_type: m,
                  result: a == null ? "success" : "failure",
                  attempt_bucket: p,
                  after_recovery: g,
                  group_jid: i.toString(),
                  group_size_bucket: t,
                  failure_reason: a,
                  decryption_duration_bucket: h,
                  key_relation: I(l, n == null ? void 0 : n.keyId),
                },
              );
            });
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-root-key] failed to log a decryption event",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("group-root-key-decryption-log-failed", {
                sampling: 0.01,
              });
          });
      }
    }
    function I(e, t) {
      return t == null ? null : e >= t ? "current" : "older";
    }
    function T(e) {
      var t,
        n = e.keyMissing,
        r = e.keyObtained,
        o = e.order,
        a = e.request,
        i = e.submission,
        l = f.get(a),
        s = a + "/" + i,
        u = (t = g.get(s)) != null ? t : -1;
      return n
        ? (D(l, o) && u < o && x(f, a, { order: o, submission: i }), !1)
        : !r ||
            (u < o && x(g, s, o),
            (l == null ? void 0 : l.submission) !== i || !D(l, o))
          ? !1
          : (f.delete(a), !0);
    }
    function D(e, t) {
      return e == null || e.order < t;
    }
    function x(e, t, n) {
      if ((e.delete(t), e.set(t, n), e.size > h)) {
        var r = e.keys().next().value;
        r != null && e.delete(r);
      }
    }
    ((l.logAcceptedEncryptedSubmission = d),
      (l.isMembershipFormTelemetryEnabled = v),
      (l.logKeyFingerprintVerification = S),
      (l.logMembershipFormEncryption = L),
      (l.startMembershipFormDecryption = E),
      (l.logMembershipFormDecryption = k));
  },
  98,
);
