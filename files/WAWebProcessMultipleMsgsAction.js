__d(
  "WAWebProcessMultipleMsgsAction",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebAddAndReorderMsgsActionsUtils",
    "WAWebBizBotProfileUtils",
    "WAWebBotGenTypingIndicatorMsg",
    "WAWebBotTypes",
    "WAWebChatCollection",
    "WAWebChatGetExistingBridge",
    "WAWebChatModel",
    "WAWebFindChatAction",
    "WAWebFrontendMsgGetters",
    "WAWebGetMsgUpdatesActionsUtils",
    "WAWebGhostEphemeralChatSkip",
    "WAWebMediaAutoDownloadQueue",
    "WAWebMediaGatingUtils",
    "WAWebMediaLinkPreviewUtils",
    "WAWebMediaTypes",
    "WAWebMessageAssociationUIUtils",
    "WAWebMessageRenderQpl",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgModelUtils",
    "WAWebMsgType",
    "WAWebNewsletterCollection",
    "WAWebRecentStickerCollection",
    "WAWebRecentStickerCollectionMd",
    "WAWebStatusCollection",
    "WAWebStickerModel",
    "WAWebTPPdfViewerGatingUtils",
    "WAWebTPPreloadingUtils",
    "WAWebThreadModelResolver",
    "WAWebThreadWriteThroughAction",
    "WAWebUserPrefsGeneral",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "WAWebWid",
    "compactMap",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p;
    async function _(t) {
      var n,
        a = t.chatId,
        i = t.chatMsgsCollection,
        l = t.meta,
        m = t.msgObjs,
        p = t.processMessageOrigin,
        _ = f(m),
        y = await r("WAWebGetMsgUpdatesActionsUtils")({
          chatId: a,
          chatMsgsCollection: i,
          meta: l,
          msgObjs: _,
        }),
        C = y.filteredRecs,
        b = y.reorderRecs,
        v = y.updates,
        S = await Promise.all(v),
        R = S.filter(function (e) {
          return (e == null ? void 0 : e.associationType) != null;
        });
      if (
        (o("WAWebMessageAssociationUIUtils").makeParentMessagesVisibleInChat(R),
        C.length === 0 && b.length === 0)
      ) {
        if (a && l.pendingMsgsDone === !0) {
          var L,
            E =
              (L = o("WAWebChatCollection").ChatCollection.get(a)) != null
                ? L
                : r("WAWebNewsletterCollection").get(a);
          E && (E.pendingMsgs = !1);
        }
        return r("compactMap")(_, function (e) {
          return o("WAWebMsgCollection").MsgCollection.get(e.id);
        });
      }
      if (!a)
        return h(C).then(function () {
          return _.reduce(function (e, t) {
            var n = o("WAWebMsgCollection").MsgCollection.get(t.id);
            return (
              n != null &&
                o("WAWebFrontendMsgGetters").getMaybeChat(n) != null &&
                e.push(n),
              e
            );
          }, []);
        });
      o("WAWebMessageRenderQpl").startMessageRenderFlows(a, _, C);
      var k = self.performance.now(),
        I,
        T = _[0];
      if (o("WAWebMsgGetters").getIsStatus(T)) {
        var D,
          x = (D = o("WAWebMsgGetters").getSender(T)) != null ? D : T.from;
        if (
          (r("WAWebWid").isStatus(a) &&
            (x = T.id.fromMe
              ? o("WAWebUserUtils").getMeLidUserOrThrow()
              : T.author),
          x == null)
        ) {
          var $, P, N;
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "statusId null chat=",
                " sender=",
                " from=",
                " fromMe=",
                " author=",
                "",
              ])),
            a.toLogString(),
            ($ = o("WAWebMsgGetters").getSender(T)) == null
              ? void 0
              : $.toLogString(),
            (P = T.from) == null ? void 0 : P.toLogString(),
            T.id.fromMe,
            (N = T.author) == null ? void 0 : N.toLogString(),
          );
        }
        I = o("WAWebStatusCollection").StatusCollection.find(x);
      } else {
        if (await g(a, _))
          return (
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "_processMultipleMessages: skipping ghost chat creation for ephemeral_setting-only message ",
                  "",
                ])),
              a.toLogString(),
            ),
            r("compactMap")(_, function (e) {
              return o("WAWebMsgCollection").MsgCollection.get(e.id);
            })
          );
        I = await o("WAWebFindChatAction").findExistingChat(a, p, {
          buildFirstIncomingMsg: function () {
            var e;
            return (e = _.find(function (e) {
              return !o(
                "WAWebGhostEphemeralChatSkip",
              ).isSkippableIncomingEphemeralSettingMsg(e);
            })) != null
              ? e
              : T;
          },
        });
      }
      var M = await I,
        w = self.performance.now(),
        A = await h(C),
        F = self.performance.now(),
        O = o("WAWebMsgGetters").getIsStatus(T)
          ? A.filter(function (e) {
              return e.viewMode !== o("WAWebViewMode.flow").ViewModeType.HIDDEN;
            })
          : A,
        B = l.add === "after" || l.add === "last",
        W = !l.isHistory,
        q,
        U,
        V = !1,
        H = M.id.isBot(),
        G = o("WAWebBizBotProfileUtils").isBizBot3pBusinessProfile(
          M.contact.businessProfile,
        );
      if ((H || G) && l.isHistory === !1) {
        var z = M.msgs.last();
        (z == null ? void 0 : z.subtype) ===
          o("WAWebBotGenTypingIndicatorMsg")
            .BOT_TYPING_PLACEHOLDER_MSG_SUBTYPE &&
          (z == null || z.delete({ skipUpdatingSortTime: !0 }));
      }
      (A.forEach(function (e) {
        e.subtype === "biz_bot_1p_disclosure"
          ? M.set({ bizBotSystemMsgType: o("WAWebBotTypes").BizBotType.BIZ_1P })
          : e.subtype === "biz_bot_3p_disclosure" &&
            M.set({
              bizBotSystemMsgType: o("WAWebBotTypes").BizBotType.BIZ_3P,
            });
      }),
        l.add === "unread"
          ? ((q = i), M.msgChunks.push(q), (U = l.firstUnreadKey))
          : l.add === "last" && l.resume === !0
            ? ((q = i), (V = !0))
            : (q = typeof i == "function" ? i() : i));
      var j = typeof q == "function" ? q() : q,
        K = M;
      if (
        ((j == null ? void 0 : j.threadId) != null &&
          M instanceof o("WAWebChatModel").Chat &&
          (K = o("WAWebThreadModelResolver").resolveThreadOrChat(
            M,
            j.threadId,
          )),
        r("WAWebAddAndReorderMsgsActionsUtils")({
          anchorMsgKey: l.anchorMsgKey,
          chatMsgsCollection: j != null ? j : M.msgs,
          firstUnreadKey: U,
          insertAfter: B,
          msgHistory: _,
          newMsgs: O,
          reorderMsgs: b,
          resetMostRecentMsgs: V,
          threadOrChat: K,
        }),
        o("WAWebMessageRenderQpl").markMessageRenderAddedToChat(
          A.map(function (e) {
            return e.id;
          }),
        ),
        F - k >= 500 &&
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[processMM]: ",
                " msgs findChat=",
                "ms msgPrepWork=",
                "ms",
              ])),
            _.length,
            Math.round(w - k),
            Math.round(F - w),
          ),
        M instanceof o("WAWebChatModel").Chat &&
          (j == null || j.threadId == null) &&
          o("WAWebThreadWriteThroughAction").writeThroughToLiveThreads(M, A),
        l.pendingMsgsDone === !0 && (M.pendingMsgs = !1),
        W &&
          r("WAWebWid").isBroadcast(a) &&
          !r("WAWebWid").isStatus(a) &&
          A.forEach(function (e) {
            e &&
              e.recvFresh &&
              !o("WAWebMsgGetters").getIsNotification(e) &&
              o("WAWebMsgModelUtils").broadcastFanout(e);
          }),
        !((n = l.isHistory) != null && n))
      ) {
        var Q = r("compactMap")(A, function (e) {
          var t,
            n,
            r,
            a =
              o("WAWebMsgGetters").getIsSentByMe(e) &&
              e.type === o("WAWebMsgType").MSG_TYPE.STICKER;
          if (a && e.isAvatar !== !0) {
            var i = e.mediaData,
              l = e.mediaObject,
              s = e.id.toString(),
              u = l == null ? void 0 : l.entries.entries[0];
            return {
              sticker: new (o("WAWebStickerModel").StickerModel)({
                id: i.filehash,
                directPath: i.directPath,
                filehash: i.filehash,
                encFilehash:
                  (t = u == null ? void 0 : u.getEncfilehash()) != null
                    ? t
                    : i.encFilehash,
                mediaKey:
                  (n = u == null ? void 0 : u.getMediaKey()) != null
                    ? n
                    : i.mediaKey,
                mediaKeyTimestamp:
                  i.mediaKeyTimestamp != null
                    ? i.mediaKeyTimestamp
                    : o("WATimeUtils").unixTime(),
                width: i.fullWidth,
                height: i.fullHeight,
                size: i.size,
                mimetype: i.mimetype,
                isAvatar: e.isAvatar,
                type: o("WAWebMediaTypes").OUTWARD_TYPES.STICKER,
                index: 0,
                stickerAudio: e.stickerAudio,
              }),
              timestamp: (r = e.stickerSentTs) != null ? r : 0,
              msgId: s,
            };
          }
        });
        (o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "processed ",
              " recent sticker messages",
            ])),
          Q.length,
        ),
          Q.forEach(function (e) {
            return o(
              "WAWebRecentStickerCollectionMd",
            ).RecentStickerCollectionMd.addNewSticker(
              e.sticker,
              e.msgId,
              e.timestamp,
            );
          }));
      }
      var X = 0,
        Y = r("compactMap")(A, function (e) {
          var t =
              e.isNewMsg &&
              o("WAWebMsgGetters").getIsSentByMe(e) &&
              e.type === o("WAWebMsgType").MSG_TYPE.STICKER,
            n = e.mediaData;
          if (t) {
            var r = e.mediaKey;
            if (r == null) {
              X++;
              return;
            }
            return {
              id: n.filehash,
              directPath: n.directPath,
              filehash: n.filehash,
              encFilehash: n.encFilehash,
              mediaKey: r,
              mediaKeyTimestamp:
                n.mediaKeyTimestamp != null
                  ? n.mediaKeyTimestamp
                  : o("WATimeUtils").unixTime(),
              width: n.fullWidth,
              height: n.fullHeight,
              size: n.size,
              mimetype: n.mimetype,
              type: o("WAWebMediaTypes").OUTWARD_TYPES.STICKER,
              index: 0,
            };
          }
        });
      (X > 0 &&
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[sticker] Unexpected null media key",
              ])),
          )
          .sendLogs("sticker-unexpected-null-media-key"),
        o("WAWebRecentStickerCollection").RecentStickerCollection.enqueue(Y));
      var J = A.filter(function (e) {
        return !o("WAWebMsgGetters").getIsStatus(e);
      });
      if (
        (r("compactMap")(J, function (e) {
          return o("WAWebFrontendMsgGetters").getAsAutoDownloadableMedia(e);
        }).forEach(function (e) {
          o("WAWebMediaAutoDownloadQueue").AutoDownloadQueue.enqueue(
            e,
            o("WAWebMediaAutoDownloadQueue").AutoDownloadTypes.MEDIA,
          );
        }),
        !o("WAWebUserPrefsGeneral").getAutoDownloadPhotos())
      ) {
        var Z = A.filter(function (e) {
          return (
            !o("WAWebMsgGetters").getIsSentByMe(e) &&
            !o("WAWebMsgGetters").getIsStatus(e) &&
            !o("WAWebMsgGetters").getIsNewsletterMsg(e)
          );
        });
        r("compactMap")(Z, function (e) {
          return o("WAWebFrontendMsgGetters").getAsImage(e);
        }).forEach(function (e) {
          var t, n;
          if (
            !(
              ((t = e.mediaObject) == null
                ? void 0
                : t.contentInfo.fullPreviewData) != null ||
              !((n = e.scanLengths) != null && n.length) ||
              !e.scansSidecar ||
              !e.encFilehash ||
              !e.mediaKey
            )
          ) {
            var r = o("WAWebMediaGatingUtils").getHQImageThumbnailInChatScans();
            r > 0 &&
              o("WAWebMediaAutoDownloadQueue").AutoDownloadQueue.enqueue(
                e,
                o("WAWebMediaAutoDownloadQueue").AutoDownloadTypes
                  .PJPEG_THUMBNAIL,
              );
          }
        });
      }
      if (
        (r("compactMap")(A, function (e) {
          return o("WAWebFrontendMsgGetters").getAsDoc(e);
        }).forEach(function (e) {
          o("WAWebMediaAutoDownloadQueue").AutoDownloadQueue.enqueue(
            e,
            o("WAWebMediaAutoDownloadQueue").AutoDownloadTypes.MMS_THUMBNAIL,
          );
        }),
        window.setTimeout(function () {
          if (o("WAWebTPPdfViewerGatingUtils").isWebTPPdfViewerEnabled()) {
            var e = r("compactMap")(A, function (e) {
                return o("WAWebFrontendMsgGetters").getAsDoc(e);
              }),
              t = e.some(function (e) {
                return o(
                  "WAWebTPPdfViewerGatingUtils",
                ).isWebTPPdfViewerEnabledForMimeType(e.mimetype);
              });
            t &&
              o("WAWebTPPreloadingUtils").maybePreloadWebTPIframeForPDFs(
                void 0,
                { source: "appStart", force: !0 },
              );
          }
        }, 0),
        r("compactMap")(A, function (e) {
          return o("WAWebFrontendMsgGetters").getAsUrl(e);
        }).forEach(function (e) {
          o("WAWebMediaLinkPreviewUtils").hqLinkPreviewExpired(e.t) ||
            o("WAWebMediaAutoDownloadQueue").AutoDownloadQueue.enqueue(
              e,
              o("WAWebMediaAutoDownloadQueue").AutoDownloadTypes.MMS_THUMBNAIL,
              null,
            );
        }),
        o("WAWebABProps").getABPropConfigValue(
          "download_status_thumb_mms_enabled",
        ))
      ) {
        var ee = o("WAWebUserPrefsGeneral").getLastStatusUsage(),
          te = 1e3 * 60 * 60 * 24;
        if (ee == null || Date.now() - ee < 14 * te) {
          var ne = A.filter(function (e) {
            return o("WAWebMsgGetters").getIsStatus(e);
          });
          r("compactMap")(ne, function (e) {
            return (
              o("WAWebFrontendMsgGetters").getAsImage(e) ||
              o("WAWebFrontendMsgGetters").getAsVideo(e)
            );
          }).forEach(function (e) {
            o("WAWebMediaAutoDownloadQueue").AutoDownloadQueue.enqueue(
              e,
              o("WAWebMediaAutoDownloadQueue").AutoDownloadTypes.MMS_THUMBNAIL,
            );
          });
        }
      }
      return r("compactMap")(_, function (e) {
        return o("WAWebMsgCollection").MsgCollection.get(e.id);
      });
    }
    function f(e) {
      return !e.some(function (e) {
        return e.plainProtobufBytes != null;
      }) || !r("gkx")("8898")
        ? e
        : e.map(function (e) {
            return e.plainProtobufBytes == null
              ? e
              : babelHelpers.extends({}, e, { plainProtobufBytes: void 0 });
          });
    }
    async function g(e, t) {
      if (
        !e.isUser() ||
        t.length === 0 ||
        !t.every(function (e) {
          return o(
            "WAWebGhostEphemeralChatSkip",
          ).isSkippableIncomingEphemeralSettingMsg(e);
        })
      )
        return !1;
      var n = await o("WAWebChatGetExistingBridge").getExisting(e);
      return n == null;
    }
    async function h(e) {
      var t = o("WAWebMsgCollection").MsgCollection.add(e, { merge: !0 }),
        n = 0,
        a = t.reduce(function (e, t) {
          return (
            t == null && n++,
            t != null && t.subtype !== "is_hosted_group" && e.push(t),
            e
          );
        }, []);
      if (n > 0) {
        var i = e
          .filter(function (e, n) {
            return t[n] == null;
          })
          .slice(0, 3)
          .map(function (e) {
            return e.id;
          });
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "Get ",
                " empty messages with ids => ",
                "",
              ])),
            n,
            i,
          )
          .sendLogs("msgPrepWork-empty-message");
      }
      var l = null,
        s = null;
      if (
        (await Promise.all(
          a.map(function (e) {
            return e.waitForPrep().catch(function (t) {
              ((l = t), (s = e));
            });
          }),
        ),
        l != null && s != null)
      ) {
        var u = r("getErrorSafe")(l);
        o("WALogger")
          .ERROR(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "[msgPrepWork] id=",
                " type=",
                " subtype=",
                " hasMedia=",
                "",
              ])),
            s.id.toString(),
            s.type,
            s.subtype,
            s.mediaData != null,
          )
          .catching(u)
          .sendLogs("bad-msg-prep");
      }
      return a;
    }
    l._processMultipleMessages = _;
  },
  98,
);
