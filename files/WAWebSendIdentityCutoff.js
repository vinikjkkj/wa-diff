__d(
  "WAWebSendIdentityCutoff",
  [
    "WALogger",
    "WAWebAddonRetryRequestUtils",
    "WAWebApiContact",
    "WAWebHandleMsgError",
    "WAWebIdentityCutoffCounters",
    "WAWebIdentityReplacementLog",
    "WAWebLidMigrationUtils",
    "WAWebMsgType",
    "WAWebQueuedSendGate",
    "WAWebSchemaMessage",
    "WAWebSendMsgTypes",
    "WAWebSenderKeyRotationGating",
    "WAWebSignalCommonErrors",
    "WAWebSignalCommonUtils",
    "WAWebSignalProtocolStore",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(e, t) {
      if (!t) return null;
      var n = new Map(),
        r = e.filter(o("WAWebUserUtils").isContactCompanion).map(function (e) {
          return o("WAWebSignalCommonUtils").createSignalAddress(e).toString();
        });
      if (r.length === 0) return n;
      var a = await o("WAWebSignalProtocolStore")
        .getPersistSignalProtocolStore()
        .bulkLoadIdentityKey(r);
      return (
        r.forEach(function (e, t) {
          var r = a[t];
          r != null && n.set(e, r);
        }),
        n
      );
    }
    function c(e, t) {
      var n =
        e == null
          ? void 0
          : e.get(
              o("WAWebSignalCommonUtils").createSignalAddress(t).toString(),
            );
      return n == null ? void 0 : o("WAWebSignalCommonUtils").strToBuffer(n);
    }
    function d(e) {
      return e instanceof o("WAWebSignalCommonErrors").IdentityMismatchError;
    }
    async function m(e) {
      var t,
        n = e.data.id;
      if (e.type === o("WAWebSendMsgTypes").SendMessageRecordType.Addon) {
        var r, a;
        return {
          kind: "addon",
          rowId:
            (r =
              (a = await o("WAWebAddonRetryRequestUtils").hasSentAddonMsg(n)) ==
              null
                ? void 0
                : a.rowId) != null
              ? r
              : 0,
        };
      }
      var i = o("WAWebLidMigrationUtils").getAlternateMsgKey(n),
        l = (t = await p(n)) != null ? t : i != null ? await p(i) : null;
      return { kind: "message", rowId: l != null ? l : 0 };
    }
    async function p(e) {
      var t,
        n = await o("WAWebSchemaMessage").getMessageTable().get(String(e), !1);
      return n == null
        ? null
        : (t = o("WAWebQueuedSendGate").getClickRowId(n.id)) != null
          ? t
          : n.type === o("WAWebMsgType").MSG_TYPE.REVOKED
            ? n.protocolMessageRowId
            : n.rowId;
    }
    async function _(t, n, r, a, i) {
      (a === void 0 && (a = !1), i === void 0 && (i = t));
      var l = await u(t, n);
      if (l == null) return null;
      var s = i.filter(o("WAWebUserUtils").isContactCompanion),
        c =
          s.length === 0
            ? {}
            : await o("WAWebIdentityReplacementLog").readIdentityReplacements(),
        d =
          Object.keys(c).length === 0
            ? []
            : s.filter(function (e) {
                return h(c, e).length > 0;
              }),
        p = [];
      if (d.length > 0) {
        var _ = new Set(
            t.filter(o("WAWebUserUtils").isContactCompanion).map(function (e) {
              return o("WAWebSignalCommonUtils")
                .createSignalAddress(e)
                .toString();
            }),
          ),
          f = await u(
            d.filter(function (e) {
              return !_.has(
                o("WAWebSignalCommonUtils").createSignalAddress(e).toString(),
              );
            }),
            !0,
          ),
          g = await m(r);
        d.forEach(function (e) {
          var t = o("WAWebSignalCommonUtils").createSignalAddress(e).toString(),
            n = _.has(t) ? l.get(t) : f == null ? void 0 : f.get(t);
          y(c, e, n, g) && p.push(e);
        });
      }
      return (
        p.length > 0 &&
          (a ||
            o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
              "web.e2e.identity_cutoff.changed_after_click",
              p.length,
            ),
          o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "decideIdentityCutoff: ",
                  " devices left out, key replaced after the click",
                ])),
              p.length,
            )
            .tags("messaging")),
        { excluded: p, keys: l }
      );
    }
    function f(e, t) {
      var n = new Set(e.map(String));
      if (
        n.size > 0 &&
        !t.some(function (e) {
          return !n.has(e.toString()) && !o("WAWebUserUtils").isMeAccount(e);
        })
      )
        throw (
          o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
            "web.e2e.identity_cutoff.no_contact_left",
          ),
          o("WALogger")
            .LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "failIfNoContactLeft: no contact left after key changes",
                ])),
            )
            .tags("messaging"),
          new (o("WAWebHandleMsgError").KeyChangedRecipientsError)()
        );
    }
    async function g(e, t, n, r) {
      if (
        !o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyIdentityChangeRotationEnabled() ||
        !e.isGroup() ||
        !o("WAWebUserUtils").isContactCompanion(t)
      )
        return { refused: !1 };
      var a = await o("WAWebIdentityReplacementLog")
        .readIdentityReplacements()
        .catch(function (e) {
          throw (
            o("WAWebIdentityCutoffCounters").incrIdentityCutoffCounter(
              "web.e2e.identity_cutoff.retry_log_unreadable",
            ),
            e
          );
        });
      return y(a, t, n, r)
        ? { refused: !0 }
        : n == null
          ? { refused: !1 }
          : {
              refused: !1,
              identityPin: o("WAWebSignalCommonUtils").strToBuffer(n),
            };
    }
    function h(e, t) {
      var n = o("WAWebWidFactory").createDeviceWidFromWidOrThrow(t),
        r = o("WAWebApiContact").getAlternateDeviceWid(n),
        a = n.isLid() ? r : n,
        i = new Set(
          [n, r].filter(Boolean).map(function (e) {
            return o("WAWebSignalCommonUtils").createSignalAddress(e);
          }),
        );
      return (
        a != null &&
          i.add(o("WAWebIdentityReplacementLog").phoneNumberSignalAddress(a)),
        Array.from(i).filter(function (t) {
          return e[t] !== void 0;
        })
      );
    }
    function y(e, t, n, r) {
      return h(e, t).some(function (t) {
        return o("WAWebIdentityReplacementLog").isReplacedAfter(e, t, n, r);
      });
    }
    ((l.readIdentityPins = u),
      (l.getIdentityPin = c),
      (l.isIdentityMismatch = d),
      (l.getSendCutoff = m),
      (l.decideIdentityCutoff = _),
      (l.failIfNoContactLeft = f),
      (l.decideRetryIdentity = g));
  },
  98,
);
