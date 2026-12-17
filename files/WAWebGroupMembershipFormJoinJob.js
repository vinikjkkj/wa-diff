__d(
  "WAWebGroupMembershipFormJoinJob",
  [
    "WALogger",
    "WAWebBackendErrors",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormGemAnswersEncoder",
    "WAWebGroupMembershipFormJoinInfoStore",
    "WAWebGroupMembershipFormLimits",
    "WAWebGroupMembershipFormPlainAnswersEncoder",
    "WAWebGroupMembershipFormProto",
    "WAWebGroupMembershipFormRequestStore",
    "WAWebGroupMembershipFormSubmitQueue",
    "WAWebGroupMembershipFormTypes",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebGroupRootKeyTelemetry",
    "WAWebMembershipFormSubmissionIdentity",
    "WAWebMembershipFormTelemetry",
    "WAWebMexFetchGroupMembershipFormForJoinJob",
    "WAWebMexGroupJoinJob",
    "WAWebWidToJid",
    "getErrorSafe",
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
      h,
      y,
      C = 400,
      b = 413,
      v = 437,
      S = 304,
      R = 408,
      L = 500;
    function E(e) {
      return o(
        "WAWebGroupMembershipFormSubmitQueue",
      ).runGroupMembershipFormSubmit(e.groupId, function () {
        return I(e);
      });
    }
    function k(e) {
      var t = e.groupId,
        n = e.key,
        r = e.notificationId,
        a = e.requestId;
      return o(
        "WAWebGroupMembershipFormSubmitQueue",
      ).runGroupMembershipFormSubmit(t, async function () {
        if (
          !o(
            "WAWebGroupMembershipFormGating",
          ).isGroupMembershipFormGemEnabled() ||
          !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
        )
          return null;
        var e = await o(
            "WAWebGroupMembershipFormRequestStore",
          ).claimGroupMembershipFormAdminRetry(t, a, r),
          i = e == null ? void 0 : e.request.source;
        return e == null || i == null
          ? null
          : I(
              {
                answers: e.request.answers,
                groupId: t,
                requestId: a,
                source: i,
              },
              { key: n, row: e.row },
            );
      });
    }
    async function I(t, n) {
      var r = t.groupId,
        a = t.source,
        i = T(t, n),
        l = n == null ? void 0 : n.row;
      try {
        try {
          var c,
            d = (c = n == null ? void 0 : n.key) != null ? c : D(t);
          return await $(t, d, i, l);
        } catch (n) {
          if (
            !(
              n instanceof
              o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinError
            ) ||
            n.code !==
              o("WAWebGroupMembershipFormTypes")
                .GroupMembershipFormJoinErrorCode.STALE_KEY
          )
            throw n;
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] join: stale form key, refetching the form",
              ])),
          );
          var m = o("WAWebGroupRootKeyTelemetry").startTimer();
          return (
            await o("WAWebMexFetchGroupMembershipFormForJoinJob")
              .fetchGroupMembershipFormForJoinJob(r, a)
              .catch(function (e) {
                throw (
                  o("WAWebMembershipFormTelemetry").logMembershipFormEncryption(
                    "public_key_fetch_failed",
                    m,
                  ),
                  e
                );
              }),
            await $(t, D(t), i, l, m)
          );
        }
      } catch (e) {
        if (
          e instanceof
          o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinError
        )
          return (
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] join failed: ",
                  ", ",
                  "",
                ])),
              e.code,
              String(e.serverStatusCode),
            ),
            {
              type: "error",
              code: e.code,
              serverStatusCode: e.serverStatusCode,
            }
          );
        if (e instanceof o("WAWebBackendErrors").ServerStatusCodeError)
          return (
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] join failed: ",
                  "",
                ])),
              e.status,
            ),
            {
              type: "error",
              code: o("WAWebGroupMembershipFormTypes")
                .GroupMembershipFormJoinErrorCode.SERVER,
              serverStatusCode: e.status,
            }
          );
        throw e;
      }
    }
    function T(e, t) {
      var n = e.groupId,
        r = e.source;
      return t == null
        ? function (e) {
            return V(r, e);
          }
        : function (e) {
            return o("WAWebMexGroupJoinJob").mexRetryGroupMembershipRequestJob(
              n,
              e,
            );
          };
    }
    function D(e) {
      var t,
        n = e.groupId,
        r = e.source;
      return (t = o(
        "WAWebGroupMembershipFormJoinInfoStore",
      ).getGroupMembershipFormJoinInfo(
        o(
          "WAWebGroupMembershipFormJoinInfoStore",
        ).getGroupMembershipFormJoinSurface(r),
        n,
      )) == null
        ? void 0
        : t.key;
    }
    async function x(e, t, n, r) {
      var a = e.answers,
        i = e.groupId,
        l = e.requestId,
        s = e.source;
      if (t == null)
        throw (
          r != null &&
            o("WAWebMembershipFormTelemetry").logMembershipFormEncryption(
              "public_key_missing",
              r,
            ),
          new (o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinError)(
            o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
              .STALE_KEY,
          )
        );
      var u = await U({
          answers: a,
          groupId: i,
          key: t,
          requestId: l,
          requireEncryption: n,
        }),
        c = u.identityPublicKey,
        d = u.keyFingerprint,
        m = u.membershipForm,
        p = babelHelpers.extends(
          {
            groupId: i,
            source: s,
            answers: a,
            requestId: l,
            keyId: t.keyId,
            keyFingerprint: d,
          },
          d != null && {
            identityKeyHash:
              c != null
                ? await o(
                    "WAWebMembershipFormSubmissionIdentity",
                  ).hashIdentityKey(c)
                : null,
          },
        );
      return { request: p, membershipForm: m };
    }
    async function $(e, t, n, r, a) {
      var i = e.groupId,
        l = await x(e, t, r != null, a),
        s = l.membershipForm,
        u = l.request,
        m = await W(u, r);
      if (P(m, r)) return { type: "requestCreated" };
      var p = m.type === "unconfirmedSend" ? m.unconfirmed : null,
        _ = p != null && M(p, u) ? await w(u, p) : null;
      if (_ === "otherRequestPending")
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] join: another request is already pending; not sending this one",
              ])),
          ),
          { type: "requestCreated" }
        );
      var f;
      try {
        f = await n(s);
      } catch (e) {
        if ((await (_ != null ? A(i, _, e) : O(i, m, e)), q(e)))
          return (
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] join: the server already holds a pending request",
                ])),
            ),
            { type: "requestCreated" }
          );
        throw H(e);
      }
      return (
        o("WAWebMembershipFormTelemetry").logAcceptedEncryptedSubmission(
          i,
          u.keyId,
          s.reporting_token_version,
          u.keyFingerprint != null,
          r != null,
        ),
        N(u, m, f, _)
      );
    }
    function P(e, t) {
      return t != null
        ? e.type !== "updated"
        : e.type === "otherRequestPending"
          ? (o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] join: another request is already pending; not sending this one",
                ])),
            ),
            !0)
          : !1;
    }
    async function N(e, t, n, r) {
      var a = n === o("WAWebMexGroupJoinJob").MexGroupJoinResult.Joined,
        i = a && !e.answers.memberTag;
      if (t.type === "unconfirmedSend") {
        var l;
        await F(
          e,
          (l = r == null ? void 0 : r.written) != null ? l : t.unconfirmed,
          i,
        );
      } else
        i &&
          (t.type === "stored" || t.type === "updated") &&
          (await F(e, t.written, !0));
      return a ? { type: "joined" } : { type: "requestCreated" };
    }
    function M(e, t) {
      var n = t.keyFingerprint;
      if (n == null) return !1;
      var r = e.keyFingerprint;
      if (e.keyId !== t.keyId || r == null || r.byteLength !== n.byteLength)
        return !0;
      var o = new Uint8Array(r);
      return !n.every(function (e, t) {
        return e === o[t];
      });
    }
    async function w(e, t) {
      var n;
      try {
        ((n = await o(
          "WAWebGroupMembershipFormRequestStore",
        ).putGroupMembershipFormStoredRequest(e, { joined: !0, onlyOver: t })),
          n.type === "changed" &&
            (n = await o(
              "WAWebGroupMembershipFormRequestStore",
            ).putGroupMembershipFormStoredRequest(e, { joined: !0 })));
      } catch (e) {
        throw (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] storing the changed-key marker failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-store-request-before-send-failed"),
          new (o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinError)(
            o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
              .SERVER,
          )
        );
      }
      if (n.type === "updated")
        return { previous: n.previous, written: n.written };
      if (n.type === "stored") return { previous: null, written: n.written };
      if (n.type === "otherRequestPending") return "otherRequestPending";
      throw new (o(
        "WAWebGroupMembershipFormTypes",
      ).GroupMembershipFormJoinError)(
        o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
          .SERVER,
      );
    }
    async function A(e, t, n) {
      var a = t.previous,
        i = t.written,
        l = B(n);
      l === "unknown" ||
        (a == null && l !== "notSent") ||
        (await o("WAWebGroupMembershipFormRequestStore")
          .deleteGroupMembershipFormUnsentRequest(e, i, a)
          .catch(function (e) {
            o("WALogger")
              .WARN(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] restoring the earlier send failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("gmf-delete-unsent-request-failed");
          }));
    }
    async function F(e, t, n) {
      await o("WAWebGroupMembershipFormRequestStore")
        .putGroupMembershipFormStoredRequest(e, { joined: n, onlyOver: t })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] storing the accepted re-send failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-store-accepted-resend-failed");
        });
    }
    async function O(e, t, n) {
      if (!(t.type !== "stored" && t.type !== "updated")) {
        var a = t.type === "updated" ? t.previous : null,
          i =
            a != null &&
            a.requestId === t.written.requestId &&
            a.answers.byteLength !== 0,
          l = B(n);
        (l === "unknown" && i) ||
          (await o("WAWebGroupMembershipFormRequestStore")
            .deleteGroupMembershipFormUnsentRequest(e, t.written, a, {
              keepKeyFingerprint:
                l === "unknown" || (a == null && l !== "notSent"),
            })
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "[GMF] removing the unsent request failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("gmf-delete-unsent-request-failed");
            }));
      }
    }
    function B(e) {
      return e instanceof
        o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinError
        ? "notSent"
        : q(e)
          ? "exists"
          : !(e instanceof o("WAWebBackendErrors").ServerStatusCodeError) ||
              e.status === R ||
              e.status >= L
            ? "unknown"
            : "rejected";
    }
    async function W(e, t) {
      var n;
      try {
        n = await o(
          "WAWebGroupMembershipFormRequestStore",
        ).putGroupMembershipFormStoredRequest(
          e,
          babelHelpers.extends(
            { keepUnconfirmedSend: !0 },
            t != null && { onlyOver: t },
          ),
        );
      } catch (t) {
        if (
          (o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] storing the request before sending failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("gmf-store-request-before-send-failed"),
          e.keyFingerprint == null)
        )
          return { type: "unavailable" };
        throw new (o(
          "WAWebGroupMembershipFormTypes",
        ).GroupMembershipFormJoinError)(
          o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
            .SERVER,
        );
      }
      if (n.type === "unavailable" && e.keyFingerprint != null)
        throw (
          o("WALogger")
            .WARN(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] no request table to store the key fingerprint in; not sending",
                ])),
            )
            .sendLogs("gmf-request-table-unavailable"),
          new (o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinError)(
            o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
              .SERVER,
          )
        );
      return n;
    }
    function q(e) {
      return (
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
        e.status === S
      );
    }
    async function U(e) {
      var t = e.answers,
        n = e.groupId,
        r = e.key,
        a = e.requestId,
        i = e.requireEncryption,
        l = i === void 0 ? !1 : i,
        s = o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormGemEnabled();
      if (
        (l && !s) ||
        (s && !o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled())
      )
        throw new (o(
          "WAWebGroupMembershipFormTypes",
        ).GroupMembershipFormJoinError)(
          o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
            .NOT_SUPPORTED,
        );
      var u = s
          ? await o(
              "WAWebGroupMembershipFormGemAnswersEncoder",
            ).encodeGemMembershipFormAnswers(t, n, r)
          : await o(
              "WAWebGroupMembershipFormPlainAnswersEncoder",
            ).plainGroupMembershipFormAnswersEncoder.encode(t, {
              groupId: n,
              key: r,
            }),
        c = u.encryptedPayload,
        d = u.identityPublicKey,
        m = u.keyFingerprint,
        p = u.reportingToken;
      if (
        c.byteLength >
        o("WAWebGroupMembershipFormLimits")
          .GROUP_MEMBERSHIP_FORM_MAX_PAYLOAD_BYTES
      )
        throw new (o(
          "WAWebGroupMembershipFormTypes",
        ).GroupMembershipFormJoinError)(
          o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
            .ANSWERS_TOO_LARGE,
        );
      return {
        identityPublicKey: d,
        keyFingerprint: m,
        membershipForm: {
          request_id: a,
          key_id: r.keyId,
          encrypted_payload: o(
            "WAWebGroupMembershipFormProto",
          ).bytesToXWA2Binary(c),
          reporting_token: o("WAWebGroupMembershipFormProto").bytesToXWA2Binary(
            p.token,
          ),
          reporting_token_version: p.version,
        },
      };
    }
    function V(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "inviteCode" &&
          "inviteCode" in e
        ) {
          var n = e.inviteCode;
          return o("WAWebMexGroupJoinJob").mexJoinGroupViaInviteJob(n, t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "subgroup" &&
          "parentGroupId" in e &&
          "subgroupId" in e
        ) {
          var r = e.parentGroupId,
            a = e.subgroupId;
          return o("WAWebMexGroupJoinJob").mexJoinLinkedSubgroupJob(r, a, t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "privateInvite" &&
          "adminId" in e &&
          "code" in e &&
          "expiration" in e &&
          "groupId" in e
        ) {
          var i = e.adminId,
            l = e.code,
            s = e.expiration,
            u = e.groupId;
          return i == null
            ? Promise.reject(
                new (o(
                  "WAWebGroupMembershipFormTypes",
                ).GroupMembershipFormJoinError)(
                  o("WAWebGroupMembershipFormTypes")
                    .GroupMembershipFormJoinErrorCode.SERVER,
                ),
              )
            : o("WAWebMexGroupJoinJob").mexAcceptGroupAddRequestJob(
                {
                  admin: o("WAWebWidToJid").widToUserJid(i),
                  code: l,
                  expiration: s,
                  groupJid: o("WAWebWidToJid").widToGroupJid(u),
                },
                t,
              );
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function H(e) {
      if (!(e instanceof o("WAWebBackendErrors").ServerStatusCodeError))
        return e;
      var t =
        e.status === v
          ? o("WAWebGroupMembershipFormTypes").GroupMembershipFormJoinErrorCode
              .STALE_KEY
          : e.status === b
            ? o("WAWebGroupMembershipFormTypes")
                .GroupMembershipFormJoinErrorCode.ANSWERS_TOO_LARGE
            : e.status === C
              ? o("WAWebGroupMembershipFormTypes")
                  .GroupMembershipFormJoinErrorCode.INVALID_ANSWERS
              : o("WAWebGroupMembershipFormTypes")
                  .GroupMembershipFormJoinErrorCode.SERVER;
      return new (o(
        "WAWebGroupMembershipFormTypes",
      ).GroupMembershipFormJoinError)(t, e.status);
    }
    ((l.submitGroupMembershipFormJoinJob = E),
      (l.resubmitGroupMembershipFormRequestJob = k));
  },
  98,
);
