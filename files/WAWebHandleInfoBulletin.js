__d(
  "WAWebHandleInfoBulletin",
  [
    "WADeprecatedWapParser",
    "WALogger",
    "WASmaxClientExpirationClientExpirationRPC",
    "WATimeUtils",
    "WAWebDirtyBitsConsts",
    "WAWebHandleInfoBulletinTypes",
    "WAWebHandleRecoveryNonceIB",
    "WAWebHandleReportServerSyncNotification",
    "WAWebHandleRoutingInfo",
    "WAWebHandleServerClientExpiration",
    "WAWebMessageDedupUtils",
    "WAWebOfflineHandler",
    "WAWebParseThreadMetadata",
    "WAWebThreadMetadata",
    "WAWebTos",
    "cr:1175",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = (e = n("cr:1175")) != null ? e : {},
      _ = p.handleDirtyBits,
      f = new (r("WADeprecatedWapParser"))("infoBulletinParser", function (e) {
        if (
          (e.assertTag("ib"),
          e.assertFromServer(),
          e.hasChild(o("WAWebHandleInfoBulletinTypes").INFO_TYPE.DIRTY))
        ) {
          var t = [],
            n = [],
            r = [];
          return (
            e.forEachChildWithTag(
              o("WAWebHandleInfoBulletinTypes").INFO_TYPE.DIRTY,
              function (e) {
                var a = {
                  type: e.attrString("type"),
                  timestamp: e.attrInt("timestamp"),
                };
                if (a.type === "account_sync") {
                  var i = e.mapChildren(function (e) {
                    return e.tag();
                  });
                  (i.forEach(function (e) {
                    Object.hasOwn(
                      o("WAWebDirtyBitsConsts").SUPPORTED_DIRTY_PROTOCOLS,
                      e,
                    ) && r.push(e);
                  }),
                    n.push(a));
                } else
                  Object.hasOwn(
                    o("WAWebDirtyBitsConsts").SUPPORTED_DIRTY_TYPE,
                    a.type,
                  )
                    ? n.push(a)
                    : t.push(a);
              },
            ),
            {
              type: o("WAWebHandleInfoBulletinTypes").INFO_TYPE.DIRTY,
              supported: n,
              unsupported: t,
              protocols: r,
            }
          );
        } else if (
          e.hasChild(o("WAWebHandleInfoBulletinTypes").INFO_TYPE.ROUTING)
        ) {
          var a = e.child(o("WAWebHandleInfoBulletinTypes").INFO_TYPE.ROUTING);
          return {
            type: o("WAWebHandleInfoBulletinTypes").INFO_TYPE.ROUTING,
            edgeRouting: a.child("routing_info").contentBytes(),
            domain: a.hasChild("dns_domain")
              ? a
                  .child("dns_domain")
                  .contentEnum(o("WAWebHandleRoutingInfo").DOMAINS)
              : null,
          };
        } else {
          if (e.hasChild(o("WAWebHandleInfoBulletinTypes").INFO_TYPE.OFFLINE))
            return {
              count: e
                .child(o("WAWebHandleInfoBulletinTypes").INFO_TYPE.OFFLINE)
                .attrInt("count"),
              type: o("WAWebHandleInfoBulletinTypes").INFO_TYPE.OFFLINE,
            };
          if (
            e.hasChild(
              o("WAWebHandleInfoBulletinTypes").INFO_TYPE
                .OFFLINE_PRIORITY_COMPLETE,
            )
          )
            return {
              type: o("WAWebHandleInfoBulletinTypes").INFO_TYPE
                .OFFLINE_PRIORITY_COMPLETE,
            };
          if (
            e.hasChild(
              o("WAWebHandleInfoBulletinTypes").INFO_TYPE.OFFLINE_PREVIEW,
            )
          ) {
            var i;
            return {
              count: {
                count: e
                  .child(
                    (i = o("WAWebHandleInfoBulletinTypes")).INFO_TYPE
                      .OFFLINE_PREVIEW,
                  )
                  .attrInt("count"),
                message: e
                  .child(i.INFO_TYPE.OFFLINE_PREVIEW)
                  .attrInt("message"),
                receipt: e
                  .child(i.INFO_TYPE.OFFLINE_PREVIEW)
                  .attrInt("receipt"),
                notification: e
                  .child(i.INFO_TYPE.OFFLINE_PREVIEW)
                  .attrInt("notification"),
                call: e.child(i.INFO_TYPE.OFFLINE_PREVIEW).attrInt("call"),
              },
              type: i.INFO_TYPE.OFFLINE_PREVIEW,
            };
          } else if (
            e.hasChild(o("WAWebHandleInfoBulletinTypes").INFO_TYPE.TOS)
          ) {
            var l = [];
            return (
              e.child("tos").forEachChildWithTag("notice", function (e) {
                l.push(e.attrString("id"));
              }),
              {
                type: o("WAWebHandleInfoBulletinTypes").INFO_TYPE.TOS,
                noticeIds: l,
              }
            );
          } else {
            if (
              e.hasChild(
                o("WAWebHandleInfoBulletinTypes").INFO_TYPE.THREAD_META,
              )
            )
              return {
                type: o("WAWebHandleInfoBulletinTypes").INFO_TYPE.THREAD_META,
                threadMeta: o("WAWebParseThreadMetadata").parseThreadMetadata(
                  e,
                ),
              };
            if (
              e.hasChild(
                o("WAWebHandleInfoBulletinTypes").INFO_TYPE.CLIENT_EXPIRATION,
              )
            ) {
              var s = o(
                  "WASmaxClientExpirationClientExpirationRPC",
                ).receiveClientExpirationRPC(e.getNode()),
                u = s.parsedRequest.clientExpirationT,
                c = u != null ? o("WATimeUtils").castToUnixTime(u) : null;
              return {
                type: o("WAWebHandleInfoBulletinTypes").INFO_TYPE
                  .CLIENT_EXPIRATION,
                newClientExpirationTime: c,
              };
            } else if (
              e.hasChild(
                o("WAWebHandleInfoBulletinTypes").INFO_TYPE.RECOVERY_NONCE,
              )
            ) {
              var d = e.child(
                o("WAWebHandleInfoBulletinTypes").INFO_TYPE.RECOVERY_NONCE,
              );
              return {
                type: o("WAWebHandleInfoBulletinTypes").INFO_TYPE
                  .RECOVERY_NONCE,
                code: d.attrString("code"),
                useCase: d.attrInt("use_case"),
              };
            }
          }
        }
        return null;
      });
    async function g(e, t) {
      var n = f.parse(e);
      if (n.error)
        throw (
          o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Parsing Error: ",
                "",
              ])),
            n.error.toString(),
          ),
          n.error
        );
      var a = n.success;
      if (!a) {
        o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "handleInfoBulletin unrecognized info bulletin",
            ])),
        );
        return;
      }
      switch (a.type) {
        case o("WAWebHandleInfoBulletinTypes").INFO_TYPE.DIRTY:
          if (!_) {
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "handleInfoBulletin dirty bits not supported",
                ])),
            );
            return;
          }
          return (await _(a), "NO_ACK");
        case o("WAWebHandleInfoBulletinTypes").INFO_TYPE.ROUTING:
          return (
            await o("WAWebHandleRoutingInfo").handleRoutingInfo(a),
            "NO_ACK"
          );
        case o("WAWebHandleInfoBulletinTypes").INFO_TYPE.OFFLINE:
          return (
            o("WAWebOfflineHandler")
              .OfflineMessageHandler.processOfflineIb(a.count)
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "handleInfoBulletin processOfflineIb failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("offline-ib-failed", { sampling: 0.01 });
              }),
            o(
              "WAWebHandleReportServerSyncNotification",
            ).reportOfflineNotifications(),
            o("WAWebMessageDedupUtils").maybeClearPendingMessages(a.count),
            "NO_ACK"
          );
        case o("WAWebHandleInfoBulletinTypes").INFO_TYPE.OFFLINE_PREVIEW:
          return (
            await o(
              "WAWebOfflineHandler",
            ).OfflineMessageHandler.processOfflinePreviewIb(a.count, t),
            "NO_ACK"
          );
        case o("WAWebHandleInfoBulletinTypes").INFO_TYPE.TOS:
          return (
            o("WAWebTos")
              .TosManager.maybeUpdateServer(a.noticeIds)
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "handleInfoBulletin maybeUpdateServer failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("tos-update-failed", { sampling: 0.01 });
              }),
            "NO_ACK"
          );
        case o("WAWebHandleInfoBulletinTypes").INFO_TYPE.THREAD_META:
          return (
            o("WAWebThreadMetadata").setOfflineThreadMeta(a.threadMeta),
            "NO_ACK"
          );
        case o("WAWebHandleInfoBulletinTypes").INFO_TYPE.CLIENT_EXPIRATION:
          return (
            await o(
              "WAWebHandleServerClientExpiration",
            ).handleServerClientExpiration(a.newClientExpirationTime),
            "NO_ACK"
          );
        case o("WAWebHandleInfoBulletinTypes").INFO_TYPE.RECOVERY_NONCE:
          return (r("WAWebHandleRecoveryNonceIB")(a.code, a.useCase), "NO_ACK");
        default:
          return;
      }
    }
    l.default = g;
  },
  98,
);
