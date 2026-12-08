__d(
  "WAWebSendReceiptJobCommon",
  [
    "$InternalEnum",
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WAJids",
    "WALogger",
    "WAWap",
    "WAWebABProps",
    "WAWebCommsAckParser",
    "WAWebCommsWapMd",
    "WAWebDeprecatedSendIqWorkerCompatible",
    "WAWebLidMigrationUtils",
    "WAWebMaibaWASSMigration",
    "WAWebPnlessStanzaMigration",
    "WAWebPrivacySettings",
    "WAWebSelfLidReceiptUtils",
    "WAWebSimpleSignalPNToFBIDMigration",
    "WAWebUserPrefsGeneral",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = Object.freeze({
        INACTIVE: "inactive",
        SENDER: "sender",
        DELIVERY: "delivery",
        READ: "read",
        READ_SELF: "read-self",
        PLAYED: "played",
        PLAYED_SELF: "played-self",
        HISTORY_SYNC_COMPLETION: "hist_sync",
        SERVER_ERROR: "server-error",
        PEER_MSG: "peer_msg",
      }),
      c = n("$InternalEnum")({
        ORPHAN: 0,
        NO_CHECKMARK_UX: 1,
        HID_FAILED_DECRYPT: 2,
      });
    function d(e) {
      return e > 0 ? o("WAWap").wap("meta", { mode: o("WAWap").INT(e) }) : null;
    }
    var m = 256,
      p = new (r("WADeprecatedWapParser"))("readReceiptAckParser", function (
        e,
      ) {
        return (
          e.assertTag("ack"),
          {
            readReceipts: e.hasAttr("readreceipts")
              ? e.attrEnum("readreceipts", o("WAWebPrivacySettings").ALL_NONE)
              : null,
          }
        );
      });
    function _(e, t) {
      var n = Array.from(t.values()).flat(),
        r = n[0],
        a = babelHelpers.arrayLikeToArray(n).slice(1),
        i =
          a.length > 0
            ? o("WAWap").wap(
                "list",
                null,
                a.map(function (e) {
                  return o("WAWap").wap("item", {
                    id: o("WAWap").CUSTOM_STRING(e),
                  });
                }),
              )
            : null,
        l = o("WAWap").wap(
          "ack",
          {
            id: o("WAWap").CUSTOM_STRING(r),
            to: o("WAWebCommsWapMd").JID(e),
            class: "message",
            type: "text",
          },
          i,
        );
      return o("WADeprecatedSendIq").deprecatedCastStanza(l);
    }
    function f(e) {
      var t = e.messageIds,
        n = e.participant,
        r = e.recipient,
        a = e.to,
        i = t[0],
        l = babelHelpers.arrayLikeToArray(t).slice(1),
        s =
          l.length > 0
            ? o("WAWap").wap(
                "list",
                null,
                l.map(function (e) {
                  return o("WAWap").wap("item", {
                    id: o("WAWap").CUSTOM_STRING(e),
                  });
                }),
              )
            : null,
        u = o("WAWap").wap(
          "ack",
          {
            id: o("WAWap").CUSTOM_STRING(i),
            to: o("WAWebCommsWapMd").JID(a),
            recipient:
              r != null
                ? o("WAWebCommsWapMd").USER_JID(r)
                : o("WAWap").DROP_ATTR,
            participant:
              n != null
                ? o("WAWebCommsWapMd").USER_JID(n)
                : o("WAWap").DROP_ATTR,
            class: "message",
            type: "text",
          },
          s,
        );
      return o("WADeprecatedSendIq").deprecatedCastStanza(u);
    }
    async function g(e) {
      var t = e.groupedReceipt,
        n = e.isStatusReceipt,
        r = e.maxStsByAuthor,
        a = e.readOrigin,
        i = e.receiptClass,
        l = e.recipient,
        s = e.sendsGroupAgentDeliveryReceipt,
        c = e.t,
        d = e.threadId,
        p = e.to,
        g = e.type;
      if (p.isNewsletter() && g === u.DELIVERY) return _(p, t);
      var y =
          g === u.READ ||
          g === u.PLAYED ||
          g === u.READ_SELF ||
          g === u.PLAYED_SELF ||
          g === u.HISTORY_SYNC_COMPLETION,
        R = await Promise.allSettled(
          Array.from(t.keys(), async function (e) {
            var _ = t.get(e);
            if (!_ || _.length === 0) return [];
            var b = r == null ? void 0 : r.get(e),
              R = !p.isBot() && e.isBot();
            if (g === u.DELIVERY && R && s !== !0) {
              var L, E, k;
              return (
                p.isUser() ? ((L = e), (E = p)) : ((L = p), (k = e)),
                f({ messageIds: _, participant: k, recipient: E, to: L }),
                []
              );
            }
            var I = p.isUser() || p.isNewsletter() ? null : e,
              T = o(
                "WAWebMaibaWASSMigration",
              ).maybeReplaceMaibaAiHubWidWithFbid(
                o(
                  "WAWebSimpleSignalPNToFBIDMigration",
                ).maybeReplaceDeprecatedBotPnWithFbid(p),
              ),
              D = l;
            D == null &&
              p.isUser() &&
              !p.isBot() &&
              e.isBot() &&
              ((T = e), (D = p));
            for (
              var x =
                  g === u.DELIVERY ||
                  g === u.SENDER ||
                  g === u.PEER_MSG ||
                  g === u.HISTORY_SYNC_COMPLETION,
                $ = await v(T, D, g, x),
                P = $.recipient,
                N = $.to,
                M = [];
              _.length > 0;
            ) {
              var w = _.splice(0, m),
                A = null;
              w.length > 1 &&
                (A = o("WAWap").wap(
                  "list",
                  null,
                  w.slice(1).map(function (e) {
                    return o("WAWap").wap("item", {
                      id: o("WAWap").CUSTOM_STRING(e),
                    });
                  }),
                ));
              var F = void 0,
                O = void 0;
              I != null &&
                (I.isPSA()
                  ? (F = o("WAWebCommsWapMd").JID(I))
                  : I.isUser() &&
                    ((F = o("WAWebCommsWapMd").DEVICE_JID(I)),
                    o("WAWebABProps").getABPropConfigValue(
                      "lid_status_non_soaked_client_support_enabled",
                    ) &&
                      N.toString() === o("WAJids").STATUS_JID &&
                      I.isLid() &&
                      g === u.READ &&
                      (O = o("WAWebLidMigrationUtils").toPn(I))));
              var B = d == null ? void 0 : d.key.id,
                W =
                  B != null
                    ? o("WAWap").wap("bot", {
                        client_thread_id: o("WAWap").CUSTOM_STRING(B),
                      })
                    : null,
                q =
                  n === !0 || T.toString() === o("WAJids").STATUS_JID
                    ? "status"
                    : null,
                U = i != null ? i : q,
                V = o("WAWap").wap(
                  "receipt",
                  {
                    to: o("WAWebCommsWapMd").JID(N),
                    type: g === u.DELIVERY ? o("WAWap").DROP_ATTR : g,
                    class:
                      U != null
                        ? o("WAWap").CUSTOM_STRING(U)
                        : o("WAWap").DROP_ATTR,
                    id: o("WAWap").CUSTOM_STRING(w[0]),
                    t:
                      c != null
                        ? o("WAWap").CUSTOM_STRING(c)
                        : o("WAWap").DROP_ATTR,
                    participant: F != null ? F : o("WAWap").DROP_ATTR,
                    peer_participant_pn: O
                      ? o("WAWebCommsWapMd").USER_JID(O)
                      : o("WAWap").DROP_ATTR,
                    recipient: P
                      ? o("WAWebCommsWapMd").USER_JID(P)
                      : o("WAWap").DROP_ATTR,
                    subtype: S(g, a),
                    sts:
                      b != null
                        ? o("WAWap").CUSTOM_STRING(String(b))
                        : o("WAWap").DROP_ATTR,
                  },
                  A,
                  W,
                );
              if (y) {
                var H = {
                  id: w[0],
                  from: N,
                  class: "receipt",
                  type: g,
                  participant: I,
                  recipient: P,
                };
                M.push(h(V, H));
              } else
                M.push(
                  Promise.resolve(
                    o("WADeprecatedSendIq").deprecatedCastStanza(V),
                  ),
                );
            }
            return C(M);
          }),
        );
      b(
        R.flatMap(function (e) {
          return e.status === "rejected" ? [e.reason] : e.value;
        }),
      );
    }
    async function h(t, n) {
      var r = n.type;
      if (r === u.READ || r === u.READ_SELF) {
        var a = await o(
            "WAWebDeprecatedSendIqWorkerCompatible",
          ).deprecatedSendStanzaAndReturnAck(
            t,
            o("WAWebCommsAckParser").toCoreAckTemplate(n),
          ),
          i = p.parse(a);
        if (i.error)
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[messaging] sendAggregateReceipts: Invalid ack from server",
                ])),
            )
            .sendLogs("Invalid-Receipt-Ack");
        else {
          var l = i.success.readReceipts;
          l != null &&
            o("WAWebUserPrefsGeneral").setUserPrivacySettings(
              babelHelpers.extends(
                {},
                o("WAWebUserPrefsGeneral").getUserPrivacySettings(),
                { readReceipts: l },
              ),
            );
        }
      } else
        await o(
          "WAWebDeprecatedSendIqWorkerCompatible",
        ).deprecatedSendStanzaAndWaitForAck(
          t,
          o("WAWebCommsAckParser").toCoreAckTemplate(n),
        );
    }
    async function y(e) {
      b(await C(e));
    }
    async function C(e) {
      var t = await Promise.allSettled(e);
      return t.flatMap(function (e) {
        return e.status === "rejected" ? [e.reason] : [];
      });
    }
    function b(e) {
      if (e.length !== 0)
        throw (
          e.length > 1 &&
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[messaging] waitForReceiptSends: ",
                    " more receipt sends failed",
                  ])),
                e.length - 1,
              )
              .catching(r("getErrorSafe")(e[1]))
              .sendLogs("receipt-send-multiple-failures"),
          e[0]
        );
    }
    async function v(e, t, n, r) {
      var a = o("WAWebSelfLidReceiptUtils").resolveSelfLidReceiptWids(e, t);
      if (r || a.to !== e) return a;
      var i = await o("WAWebPnlessStanzaMigration").getStanzaToFromChatId(e, n);
      return i !== e && t != null
        ? o("WAWebSelfLidReceiptUtils").resolveSelfLidReceiptWids(i, t)
        : { to: i, recipient: a.recipient };
    }
    function S(e, t) {
      return t == null || (e !== u.READ && e !== u.READ_SELF)
        ? o("WAWap").DROP_ATTR
        : r("justknobx")._("2962")
          ? o("WAWap").CUSTOM_STRING(t)
          : o("WAWap").DROP_ATTR;
    }
    ((l.RECEIPT_TYPE = u),
      (l.ReceiptModeBitPosition = c),
      (l.genReceiptMetaModeNode = d),
      (l.sendBotInvokeResponseAcks = f),
      (l.sendAggregateReceipts = g),
      (l.waitForReceiptSends = y));
  },
  98,
);
