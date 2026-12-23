__d(
  "WAWebDBStoreNewsletterEncryptedMsgs",
  [
    "WALogger",
    "WAPromiseMap",
    "WAWeb-dexie",
    "WAWebDBExperienceIdStore",
    "WAWebDBStoreMessage",
    "WAWebDBStoreMessageAssociations",
    "WAWebDBStoreMsgsUtils",
    "WAWebModelStorageUtils",
    "WAWebMsgKey",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterDBUtils",
    "WAWebNoop",
    "cr:375",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (e = n("cr:375")) != null ? e : {},
      d = c.ftsLightClient;
    function m(e, t, n) {
      var a = n === void 0 ? {} : n,
        i = a.requireComplete,
        l = i === void 0 ? !1 : i,
        c = ["message", "chat", "message-association"];
      return (
        o("WAWebDBExperienceIdStore").shouldLockExperienceIdTable(
          e.map(function (e) {
            var t = e[0];
            return t;
          }),
        ) && c.push("experience-id"),
        o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            c,
            async function (n) {
              var a = n[0],
                i = n[1],
                c = n[2],
                d = await o("WAWebDBStoreMsgsUtils").getLastRowId(a),
                m = (
                  await o("WAPromiseMap").promiseMap(e, async function (e, n) {
                    var a,
                      i = e[0],
                      l = e[1],
                      u =
                        (a = i.serverId) != null
                          ? a
                          : await o(
                              "WAWebNewsletterDBUtils",
                            ).getTemporaryServerId(i.to);
                    if (u == null)
                      return (
                        o("WALogger")
                          .ERROR(
                            s ||
                              (s = babelHelpers.taggedTemplateLiteralLoose([
                                "[newsletter][storage] serverId is missing from message",
                              ])),
                          )
                          .tags("newsletter")
                          .sendLogs("newsletter-missing-serverId"),
                        null
                      );
                    var c = r("WAWebMsgKey").fromString(i.id),
                      m = o("WAWebDBStoreMessage").isPendingUnreadReceipt(c, i),
                      p = c.remote.toString(),
                      _ = m && !t.has(p),
                      f = o("WAWebDBStoreMessage").addMsgMetadataToMsgRow({
                        msg: i,
                        chatId: p,
                        hasLink: l,
                        inChatMsgId: u,
                        rowId: d + n + 1,
                        pendingReadReceipt: _,
                      });
                    return (delete f.serverId, f);
                  })
                ).filter(Boolean);
              try {
                (await o(
                  "WAWebDBStoreMessageAssociations",
                ).bulkStoreMessageAssociations(m),
                  await a.bulkCreateWith_ALREADY_ENCRYPTED_RECORDS_ONLY(m),
                  await o(
                    "WAWebDBExperienceIdStore",
                  ).recordReceivedExperienceIds(m));
              } catch (e) {
                if (l) throw e;
                return (
                  o("WALogger")
                    .ERROR(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "[newsletter-store] Failed to store messages",
                        ])),
                    )
                    .tags("newsletter"),
                  []
                );
              }
              return m
                .filter(function (e) {
                  return e.isNewsletterStatus !== !0;
                })
                .map(function (e) {
                  return String(e.rowId);
                });
            },
            "storeNewsletterMessages",
          )
      );
    }
    function p(e) {
      return (
        e.isNewsletterStatus !== !0 &&
        o("WAWebNewsletterCommonGatingUtils").isChannelsFtsEnabled()
      );
    }
    function _(e) {
      e.length === 0 ||
        !o("WAWebNewsletterCommonGatingUtils").isChannelsFtsEnabled() ||
        r("WAWeb-dexie").ignoreTransaction(async function () {
          (await (d == null ? void 0 : d.addToIndexingTable(e)),
            d == null || d.index().catch(r("WAWebNoop")));
        });
    }
    ((l.storeEncryptedNewsletterMessages = m),
      (l.shouldIndexNewsletterMsgForSearch = p),
      (l.queueNewsletterMessagesForSearch = _));
  },
  98,
);
