__d(
  "WAWebApiStatus",
  [
    "WAArrayUtils",
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebAck",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageStoreUtils",
    "WAWebDBMessageUtils",
    "WAWebDbEncryptionKey",
    "WAWebLidStatusMigrationUtils",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebSchemaMessage",
    "WAWebViewMode.flow",
    "WAWebWidFactory",
    "countWhere",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d() {
      return o("WAWebDbEncryptionKey")
        .DbEncKeyStore.waitForFinalDbMsgEncKey()
        .then(function () {
          var t = [_(), f(), g()];
          return Promise.all(t).then(async function (t) {
            var n = t.flat(1),
              a = [],
              i = [],
              l = 0,
              u = 0;
            (n.forEach(function (e) {
              e.author
                ? e.viewMode === o("WAWebViewMode.flow").ViewModeType.HIDDEN
                  ? u++
                  : m(e)
                    ? e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                      i.push(
                        o("WAWebDBMessageSerialization").messageFromDbRow(e),
                      )
                    : a.push(e.id)
                : l++;
            }),
              l > 0 &&
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " status messages have null author",
                    ])),
                  l,
                ),
              u > 0 &&
                o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      " status messages have hidden viewMode",
                    ])),
                  u,
                ),
              await o("WAWebSchemaMessage").getMessageTable().bulkRemove(a));
            var c = i.map(p),
              d = o("WAArrayUtils").groupBy(c, function (e) {
                var t, n;
                return e.from.isStatus() && e.author != null
                  ? e.author.toString()
                  : (t =
                        (n = o("WAWebMsgGetters").getSender(e)) == null
                          ? void 0
                          : n.toString()) != null
                    ? t
                    : e.from.toString();
              }),
              _ = [];
            for (var f of d) {
              var g = f[0],
                h = f[1],
                y = r("countWhere")(h, function (e) {
                  return e.ack !== void 0 && e.ack < o("WAWebAck").ACK.READ;
                }),
                C = h[h.length - 1].t;
              _.push({
                id: o("WAWebWidFactory").createWid(g),
                unreadCount: y,
                totalCount: h.length,
                t: C,
                statusMsgs: h,
              });
            }
            return _;
          });
        });
    }
    function m(e) {
      return (
        o("WATimeUtils").happenedWithin(
          o("WATimeUtils").castToUnixTime(e.t),
          o("WATimeUtils").DAY_SECONDS,
        ) && e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED
      );
    }
    function p(e) {
      return babelHelpers.extends({}, e, {
        id: new (r("WAWebMsgKey"))({
          id: e.id.id,
          remote: e.id.remote,
          fromMe: e.id.fromMe,
          participant:
            e.id.participant == null
              ? void 0
              : o("WAWebLidStatusMigrationUtils").matWidConvert(
                  e.id.participant,
                ),
        }),
        from: o("WAWebLidStatusMigrationUtils").matWidConvert(e.from),
        author:
          e.author == null
            ? void 0
            : o("WAWebLidStatusMigrationUtils").matWidConvert(e.author),
      });
    }
    function _() {
      var e = o("WAWebWidFactory").createWid(o("WAJids").STATUS_JID);
      return o("WAWebDBMessageStoreUtils").queryChatMessageHelper(
        o("WAWebDBMessageUtils").beginningOfChat(e),
        o("WAWebDBMessageUtils").endOfChat(e),
        { lowerInclusive: !1, upperInclusive: !1 },
      );
    }
    function f() {
      try {
        return o("WAWebDBMessageStoreUtils").queryGroupStatusMsgsHelper();
      } catch (e) {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "getAllGroupStatusesPromise: ",
                "",
              ])),
            e,
          )
          .sendLogs("query-group-status");
      }
      return Promise.resolve([]);
    }
    function g() {
      try {
        if (o("WAWebNewsletterGatingUtils").isNewsletterStatusReceiverEnabled())
          return o(
            "WAWebDBMessageStoreUtils",
          ).queryNewsletterStatusMsgsHelper();
      } catch (e) {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "getAllNewsletterStatusesPromise: ",
                "",
              ])),
            e,
          )
          .sendLogs("query-newsletter-status");
      }
      return Promise.resolve([]);
    }
    l.getAllStatuses = d;
  },
  98,
);
