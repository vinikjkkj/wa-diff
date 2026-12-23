__d(
  "WAWebCmd",
  [
    "JSResourceForInteraction",
    "WAAbortError",
    "WALogger",
    "WAPromiseDelays",
    "WAWebAppTracker",
    "WAWebBoolFunc",
    "WAWebBotGating",
    "WAWebBotUtils",
    "WAWebCmd.flow",
    "WAWebComposeBoxActions",
    "WAWebDocumentFlushed",
    "WAWebDrawerManagerGlobalContext",
    "WAWebEventEmitter",
    "WAWebPageLoadLogging",
    "WAWebStateUtils",
    "WAWebThreadModelResolver",
    "WAWebThreadMsgUtils",
    "WAWebUiIdleEventBus",
    "WAWebWamMemoryStat",
    "err",
    "getErrorSafe",
    "gkx",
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
      y = 1300;
    function C(e) {
      return e === !1
        ? null
        : e === !0
          ? "intercepted"
          : e === "same_chat"
            ? "intercepted_same_chat"
            : e === "different_chat"
              ? "intercepted_different_chat"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function b() {
      return window.matchMedia("(max-width: " + y + "px)").matches;
    }
    var v = 400,
      S = (function (t) {
        function n() {
          var e;
          return (
            (e = t.call(this) || this),
            (e.isMainStreamReadyMd = !1),
            (e.isOfflineDeliveryEnd = !1),
            (e.hasReceivedInitialChatHistory = !1),
            (e.$CmdImpl$p_1 = null),
            (e.$CmdImpl$p_2 = null),
            o(
              "WAWebUiIdleEventBus",
            ).UiIdleEventBus.setDeferUntilDocumentFlushed(R),
            e
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.setSurfaceInterceptor = function (t) {
            this.$CmdImpl$p_2 = t;
          }),
          (a.clearSurfaceInterceptor = function (t) {
            this.$CmdImpl$p_2 === t && (this.$CmdImpl$p_2 = null);
          }),
          (a.$CmdImpl$p_3 = function (t) {
            var e,
              n = (e = this.$CmdImpl$p_2) == null ? void 0 : e.call(this, t);
            return n == null || n === !1 ? !1 : n;
          }),
          (a.$CmdImpl$p_4 = function (t) {
            return this.$CmdImpl$p_3(t) !== !1;
          }),
          (a.muteAllReactions = function (t, n, r) {
            this.trigger("mute_all_reactions", t, n, r);
          }),
          (a.muteChat = function (t, n, r, a) {
            this.trigger("mute_chat", o("WAWebStateUtils").unproxy(t), n, r, a);
          }),
          (a.muteChatMultiselect = function (t, n, r) {
            this.trigger("mute_chat_multiselect", t, n, r);
          }),
          (a.muteChatWithDuration = function (t, n, r) {
            this.trigger(
              "mute_chat_with_duration",
              o("WAWebStateUtils").unproxy(t),
              n,
              r,
            );
          }),
          (a.muteChatFromEntryPoint = function (t, n, r, a, i, l) {
            this.trigger(
              "mute_chat_from_entrypoint",
              o("WAWebStateUtils").unproxy(t),
              n,
              r,
              a,
              void 0,
              i,
              l,
            );
          }),
          (a.assignChat = function (t, n) {
            this.trigger("assign_chat", o("WAWebStateUtils").unproxy(t), n);
          }),
          (a.deleteOrExitChat = function (t, n) {
            this.trigger(
              "delete_or_exit_chat",
              o("WAWebStateUtils").unproxy(t),
              n,
            );
          }),
          (a.deleteOrExitChatFromEntryPoint = function (t, n) {
            this.trigger(
              "delete_or_exit_chat_from_entrypoint",
              o("WAWebStateUtils").unproxy(t),
              n,
            );
          }),
          (a.clearChat = function (t, n) {
            this.trigger("clear_chat", o("WAWebStateUtils").unproxy(t), n);
          }),
          (a.clearSelectedChats = function (t, n) {
            this.trigger(
              "clear_selected_chats",
              t.map(function (e) {
                return o("WAWebStateUtils").unproxy(e);
              }),
              n,
            );
          }),
          (a.deleteSelectedChats = function (t, n) {
            this.trigger(
              "delete_selected_chats",
              t.map(function (e) {
                return o("WAWebStateUtils").unproxy(e);
              }),
              n,
            );
          }),
          (a.archiveChat = function (t, n, r, a) {
            r === void 0 && (r = !0);
            var e = a === void 0 ? {} : a,
              i = e.entryPoint,
              l = e.isBulkAction,
              s = l === void 0 ? !1 : l;
            this.trigger("archive_chat", {
              archive: n,
              chat: o("WAWebStateUtils").unproxy(t),
              entryPoint: i,
              isBulkAction: s,
              showToast: r,
            });
          }),
          (a.archiveChatFromEntryPoint = function (t) {
            var e = t.archive,
              n = t.chat,
              r = t.entryPoint,
              a = t.showToast,
              i = a === void 0 ? !0 : a;
            this.trigger("archive_chat_from_entrypoint", {
              archive: e,
              chat: o("WAWebStateUtils").unproxy(n),
              entryPoint: r,
              showToast: i,
            });
          }),
          (a.pinChat = function (t, n) {
            this.trigger("pin_chat", o("WAWebStateUtils").unproxy(t), n);
          }),
          (a.favoriteChat = function (t, n, r) {
            this.trigger(
              "favorite_chat",
              o("WAWebStateUtils").unproxy(t),
              n,
              r,
            );
          }),
          (a.markChatUnread = function (t, n) {
            this.trigger(
              "mark_chat_unread",
              o("WAWebStateUtils").unproxy(t),
              n,
            );
          }),
          (a.msgInfoDrawer = function (t) {
            this.trigger("msg_info_drawer", o("WAWebStateUtils").unproxy(t));
          }),
          (a.chatSearch = function (t, n) {
            this.trigger("chat_search", o("WAWebStateUtils").unproxy(t), n);
          }),
          (a.scrollChatHeight = function (t) {
            this.trigger("scroll_chat_by_height", t);
          }),
          (a.ctwaAdPreviewDrawer = function (t, n, r) {
            this.trigger(
              "ctwa_ad_preview_drawer",
              o("WAWebStateUtils").unproxy(t),
              n,
              r,
            );
          }),
          (a.galaxyFlowDrawer = function (t) {
            var e = t.chat,
              n = t.messageData,
              r = t.msg,
              o = t.onClose;
            this.trigger("galaxy_flows_drawer", e, n, r, o);
          }),
          (a.chatInfoDrawer = function (t, n) {
            var e = o("WAWebStateUtils").unproxy(t);
            this.$CmdImpl$p_4({ type: "chat_info", chat: e }) ||
              this.trigger(
                "chat_info_drawer",
                e,
                n == null ? void 0 : n.showFullGroupDescription,
                n == null ? void 0 : n.scrollToParticipantList,
                n == null ? void 0 : n.sourceGroupChatOrNewsletter,
                n == null ? void 0 : n.focusNewsletterDescriptionOnMount,
                n == null ? void 0 : n.focusGroupSubjectOnMount,
                n == null ? void 0 : n.focusGroupDescriptionOnMount,
                n == null ? void 0 : n.threadId,
              );
          }),
          (a.newsletterDeleteDrawer = function (t) {
            this.trigger(
              "delete_newsletter_drawer",
              o("WAWebStateUtils").unproxy(t),
            );
          }),
          (a.openCurrentChatInfo = function () {
            this.trigger("open_current_chat_info");
          }),
          (a.blockCurrentChat = function () {
            this.trigger("block_current_chat");
          }),
          (a.clearCurrentChatConversationHistory = function () {
            this.trigger("clear_current_chat_conversation_history");
          }),
          (a.exitCurrentGroup = function () {
            this.trigger("exit_current_group");
          }),
          (a.replyCurrentMessageKeyboardShortcut = function () {
            this.trigger("reply_current_message_keyboard_shortcut");
          }),
          (a.replyCurrentMessagePrivate = function () {
            this.trigger("reply_current_message_private");
          }),
          (a.forwardCurrentMessage = function () {
            this.trigger("forward_current_message");
          }),
          (a.starCurrentMessage = function () {
            this.trigger("star_current_message");
          }),
          (a.startPttRecording = function () {
            this.trigger("start_ptt_recording");
          }),
          (a.pausePttRecording = function () {
            this.trigger("pause_ptt_recording");
          }),
          (a.sendPttRecording = function () {
            L.trigger("send_ptt_recording");
          }),
          (a.editGroupDescription = function () {
            this.trigger("edit_group_description");
          }),
          (a.attachMediaDrawer = function (t) {
            var e = this,
              n = o("WAWebStateUtils").unproxy(t.chat);
            if (
              !(
                n.id.isBot() &&
                !o("WAWebBotUtils").isBotChannelFBID(n.id) &&
                !n.id.isSupportAgentBot() &&
                !o("WAWebBotGating").isMediaInputEnabledForAssistantBotChat(
                  n.id,
                ) &&
                t.bot3pMediaInputAuthorized !== !0
              )
            ) {
              if (o("WAWebBotUtils").isMetaAiBot(n.id)) {
                var a = t.attachments;
                if (a != null) {
                  Promise.all(a).then(async function (o) {
                    var a = await r("JSResourceForInteraction")(
                        "WAWebBotMultiModalUtils",
                      )
                        .__setRef("WAWebCmd")
                        .load(),
                      i = a.showMetaAiAttachmentErrors,
                      l = a.validateMetaAiAttachments,
                      s = l(o, n.id),
                      u = s.errors,
                      c = s.validAttachments;
                    (i(u),
                      c.length !== 0 &&
                        e.$CmdImpl$p_5(
                          babelHelpers.extends({}, t, {
                            attachments: c.map(function (e) {
                              return e;
                            }),
                          }),
                          n,
                        ));
                  });
                  return;
                }
              }
              this.$CmdImpl$p_5(t, n);
            }
          }),
          (a.$CmdImpl$p_5 = function (t, n) {
            var e = function (r) {
                (r.length > 0 &&
                  o("WAWebComposeBoxActions").ComposeBoxActions.setTextContent(
                    n,
                    r.join(`

`),
                  ),
                  t.onCancel == null || t.onCancel());
              },
              r = babelHelpers.extends({}, t, { chat: n, onCancel: e });
            this.$CmdImpl$p_4({ type: "attach_media", args: r }) ||
              this.trigger("attach_media_drawer", r);
          }),
          (a.attachProduct = function (t) {
            this.trigger("attach_product", t);
          }),
          (a.verificationDrawer = function (t) {
            this.trigger("verification_drawer", t);
          }),
          (a.mediaViewerModal = function (t) {
            var e = t.currentTime,
              n = t.getZoomNode,
              r = t.highlightedMsgIds,
              o = t.msg,
              a = t.shouldShowAllMedia,
              i = t.shouldShowNumberText;
            this.$CmdImpl$p_4({ type: "media_viewer", opts: t }) ||
              this.trigger("media_viewer_modal", {
                msg: o,
                getZoomNode: n,
                currentTime: e,
                highlightedMsgIds: r,
                shouldShowNumberText: i,
                shouldShowAllMedia: a,
              });
          }),
          (a.openMediaViewerForAlbumMedia = function (t) {
            this.trigger("open_media_viewer_for_album_media", t);
          }),
          (a.productImageViewerModal = function (t, n) {
            this.trigger("product_image_viewer_modal", t, n);
          }),
          (a.ephemeralDrawer = function (t, n, r) {
            this.trigger("ephemeral_drawer", t, n, r);
          }),
          (a.chatThemeDrawer = function (t) {
            this.trigger("chat_theme_drawer", o("WAWebStateUtils").unproxy(t));
          }),
          (a.openCommunityHome = function (t, n) {
            this.trigger("open_community_home", t, n);
          }),
          (a.openCommunityTabbedInfo = function (t, n, r, o) {
            this.trigger("open_community_tabbed_info", t, n, r, o);
          }),
          (a.openCommunityPendingGroupsDrawer = function (t) {
            this.trigger("open_community_pending_groups_drawer", t);
          }),
          (a.openCommunityHomeManageGroups = function (t) {
            this.trigger("open_community_home_manage_groups", t);
          }),
          (a.openCommunitySettingsDrawer = function (t) {
            this.trigger("open_community_settings_drawer", t);
          }),
          (a.openMetaAiThreadDrawer = function (t, n) {
            this.trigger("open_meta_ai_thread_drawer", t, n);
          }),
          (a.openCustomerManager = function (t) {
            this.trigger("open_customer_manager", t);
          }),
          (a.updateAiThreadlistSelection = function () {
            this.trigger("update_ai_thread_list_selection");
          }),
          (a.openCommunitySubgroupJoinModal = function (t, n) {
            this.trigger("open_subgroup_join_modal", t, n);
          }),
          (a.openProfile = function (t) {
            this.trigger("open_profile", t);
          }),
          (a.communityAddNewGroup = function (t, n, r) {
            this.trigger("open_community_add_new_group", t, n, r);
          }),
          (a.communityAddExistingGroup = function (t) {
            this.trigger("open_community_add_existing_group", t);
          }),
          (a.openCreatedNewsletter = function (t) {
            this.trigger("open_created_newsletter", t);
          }),
          (a.openNewsletterProfile = function (t, n) {
            this.trigger("open_newsletter_profile", t, n);
          }),
          (a.newsletterMuteToggle = function (t, n, r) {
            this.trigger("newsletter:mute_toggle", t, n, r);
          }),
          (a.editNewsletterDescription = function () {
            this.trigger("edit_newsletter_description");
          }),
          (a.openEventInfoDrawer = function (t, n, r, o) {
            this.trigger("open_event_info_drawer", t, n, r, o);
          }),
          (a.sendStarMsgs = function (t, n, r) {
            var e = r === void 0 ? {} : r,
              a = e.entryPoint,
              i = e.toastId,
              l = e.toastPosition;
            this.trigger(
              "send_star_msgs",
              o("WAWebStateUtils").unproxy(t),
              n,
              i,
              l,
              a,
            );
          }),
          (a.sendUnstarMsgs = function (t, n, r) {
            var e = r === void 0 ? {} : r,
              a = e.toastId,
              i = e.toastPosition;
            this.trigger(
              "send_unstar_msgs",
              o("WAWebStateUtils").unproxy(t),
              n,
              a,
              i,
            );
          }),
          (a.sendDeleteMsgs = function (t, n, r, a, i, l) {
            this.trigger(
              "send_delete_msgs",
              o("WAWebStateUtils").unproxy(t),
              n,
              r,
              a,
              i,
              l,
            );
          }),
          (a.sendRevokeMsgs = function (t, n, r) {
            this.trigger(
              "send_revoke_msgs",
              o("WAWebStateUtils").unproxy(t),
              n,
              r,
            );
          }),
          (a.$CmdImpl$p_6 = function (n) {
            var t = this,
              a = n.chat,
              i = n.chatEntryPoint,
              l = n.fromSystemNotification,
              u = n.isSuperseded,
              c = n.msgContext,
              d = n.onBlocked,
              m = n.threadId;
            return new Promise(function (n, r) {
              var s = {
                chat: a,
                msgContext: c,
                chatEntryPoint: i,
                fromSystemNotification: l,
                isSuperseded: u,
                threadId: m,
                onCancel: function (t) {
                  (t === "blocked" && (d == null || d()),
                    r(new (o("WAAbortError").AbortError)()));
                },
                onComplete: async function (t) {
                  var e,
                    r = o(
                      "WAWebDrawerManagerGlobalContext",
                    ).getGlobalDrawerManager("right"),
                    a =
                      (e = r == null ? void 0 : r.existsDrawer()) != null
                        ? e
                        : !1;
                  (a && b() && (r == null || r.closeDrawer()), n(t));
                },
              };
              t.trigger(
                "open_chat_request",
                babelHelpers.extends({}, s, {
                  onError: r,
                  onAdmitted: function () {
                    var n = t.$CmdImpl$p_1 != null && t.$CmdImpl$p_1 === a.id;
                    (n
                      ? o("WALogger").LOG(
                          e ||
                            (e = babelHelpers.taggedTemplateLiteralLoose([
                              "openChat: preserving entry point ",
                              ", skipping ",
                              " for same chat",
                            ])),
                          a.chatEntryPoint,
                          i,
                        )
                      : (a.chatEntryPoint = i),
                      (t.$CmdImpl$p_1 = a.id),
                      o("WAWebWamMemoryStat").uploadMemoryIfChatWasOpened(a.id),
                      t.trigger("open_chat", s));
                  },
                }),
              );
            }).catch(function (e) {
              throw (
                r("getErrorSafe")(e).name !== o("WAAbortError").ABORT_ERROR &&
                  o("WALogger").LOG(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "Unexpected openChat error: ",
                        "",
                      ])),
                    String(e),
                  ),
                e
              );
            });
          }),
          (a.openChatAt = function (t) {
            var e = this,
              n = t.chat,
              r = t.chatEntryPoint,
              a = t.fromSystemNotification,
              i = t.msgContext,
              l = t.noFocus,
              s = t.onOutcome,
              u = t.onSuccess,
              c = t.skipSurfaceInterceptor,
              d = t.threadId,
              m = o("WAWebStateUtils").unproxy(n);
            if (!i)
              return this.openChatBottom({
                chat: m,
                chatEntryPoint: r,
                fromSystemNotification: a,
                skipSurfaceInterceptor: c,
              });
            var p =
              c === !0
                ? null
                : C(
                    this.$CmdImpl$p_3({
                      type: "open_chat",
                      chat: m,
                      atMsg: !0,
                      msgContext: i,
                      threadId: d,
                    }),
                  );
            if (p != null) return (s == null || s(p), Promise.resolve(!1));
            o("WAWebUiIdleEventBus").UiIdleEventBus.setUiBusy(!0);
            var _ = !1,
              f = this.$CmdImpl$p_6({
                chat: m,
                msgContext: i,
                chatEntryPoint: r,
                onBlocked: function () {
                  _ = !0;
                },
                fromSystemNotification: a,
                threadId: d,
              })
                .then(async function (t) {
                  var n,
                    r,
                    o = i.enableAnimation != null ? i.enableAnimation : !0;
                  if (t)
                    if (t.wasVisible)
                      ((n = function () {
                        return e.$CmdImpl$p_7({
                          pos: "offset",
                          offset: t.offset,
                        });
                      }),
                        (r = function () {
                          return e.$CmdImpl$p_7({
                            pos: "center",
                            animate: o,
                            duration: v,
                            easing: [0.7, 0, 0.3, 1],
                          });
                        }));
                    else
                      switch (
                        ((n = function () {
                          return e.$CmdImpl$p_7({
                            pos: t.alignAt,
                            scrollIfNeeded: !0,
                          });
                        }),
                        t.alignAt)
                      ) {
                        case "top":
                        case "bottom":
                          r = function () {
                            return e.$CmdImpl$p_7({
                              pos: "center",
                              animate: o,
                              duration: v,
                              easing: [0.88, 0.64, 0.13, 0.99],
                            });
                          };
                          break;
                        case "center":
                        default:
                          r = function () {
                            return Promise.resolve();
                          };
                      }
                  else
                    ((n = function () {
                      return e.$CmdImpl$p_7({ pos: "center" });
                    }),
                      (r = function () {
                        return Promise.resolve();
                      }));
                  return (await n(), r());
                })
                .then(function () {
                  var t;
                  if (
                    (i == null || (t = i.msg) == null
                      ? void 0
                      : t.botPluginReferenceIndex) != null
                  ) {
                    var n,
                      r =
                        i == null || (n = i.msg) == null
                          ? void 0
                          : n.botResponseTargetId;
                    r != null && e.botTogglePluginSearchDetailsToggle(r, !0);
                  }
                  (i == null ? void 0 : i.highlightMsg) === !0 &&
                    e.flashFocusedMsg(i.highlightMentionMsg, l);
                })
                .then(function () {
                  if (u) {
                    var e = u.mediaMsgToOpenInMediaViewer,
                      t = u.onScrollToQuotedCarouselCard;
                    e &&
                      o("WAPromiseDelays")
                        .delayMs(500)
                        .then(function () {
                          (L.openMediaViewerForAlbumMedia(
                            o("WAWebStateUtils").unproxy(e),
                          ),
                            t == null || t());
                        });
                  }
                  return !0;
                })
                .then(function (t) {
                  return (e.$CmdImpl$p_8(i), s == null || s("opened"), t);
                })
                .catch(
                  o("WAAbortError").catchAbort(function () {
                    return (s == null || s(_ ? "blocked" : "aborted"), !1);
                  }),
                );
            return f.finally(function () {
              o("WAWebUiIdleEventBus").UiIdleEventBus.setUiBusy(!1);
            });
          }),
          (a.openChatFromUnread = function (t) {
            var e = this,
              n = t.chat,
              a = t.chatEntryPoint,
              i = t.fromSystemNotification,
              l = t.isSuperseded,
              s = t.skipSurfaceInterceptor,
              c = t.threadId,
              d = o("WAWebStateUtils").unproxy(n);
            if (
              s !== !0 &&
              this.$CmdImpl$p_4({
                type: "open_chat",
                chat: d,
                atMsg: !1,
                threadId: c,
              })
            )
              return Promise.resolve(!1);
            if (!r("gkx")("26258")) {
              window.chat = d;
              var m =
                (d.unreadMsgAnchor && d.unreadMsgAnchor.id.toString()) ||
                "No unreadMsgAnchor found";
              o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "openChatFromUnread anchor=",
                    " unread=",
                    "",
                  ])),
                m,
                d.unreadCount,
              );
            }
            var p,
              _ = o("WAWebThreadModelResolver").resolveThreadOrChat(d, c);
            if (
              (_.unreadMsgAnchor &&
                (p = {
                  collection: _.unreadMsgAnchor.getMsgChunk(
                    _ !== d ? c : void 0,
                  ),
                  promise: Promise.resolve(),
                  msg: _.unreadMsgAnchor,
                  isUnreadDivider: d.shouldShowUnreadDivider(),
                }),
              p || d.unreadCount > 0)
            ) {
              o("WAWebUiIdleEventBus").UiIdleEventBus.setUiBusy(!0);
              var f = this.$CmdImpl$p_6({
                chat: d,
                msgContext: p,
                chatEntryPoint: a,
                fromSystemNotification: i,
                isSuperseded: l,
                threadId: c,
              })
                .then(function () {
                  return e.$CmdImpl$p_7({ pos: "top", offset: -120 });
                })
                .then(o("WAWebBoolFunc").returnTrue)
                .catch(
                  o("WAAbortError").catchAbort(o("WAWebBoolFunc").returnFalse),
                );
              return f.finally(function () {
                o("WAWebUiIdleEventBus").UiIdleEventBus.setUiBusy(!1);
              });
            }
            return this.openChatBottom({
              chat: d,
              chatEntryPoint: a,
              fromSystemNotification: i,
              isSuperseded: l,
              skipSurfaceInterceptor: s,
            });
          }),
          (a.openChatBottom = function (t) {
            var e = this,
              n = t.chat,
              r = t.chatEntryPoint,
              a = t.fromSystemNotification,
              i = t.isSuperseded,
              l = t.skipSurfaceInterceptor,
              s = t.threadId,
              u = o("WAWebStateUtils").unproxy(n);
            if (
              (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "openChatBottom",
                  ])),
              ),
              u.id.isLid() &&
                o("WALogger").LOG(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "openChatBottom. entry point: ",
                      "",
                    ])),
                  r,
                ),
              l !== !0 &&
                this.$CmdImpl$p_4({
                  type: "open_chat",
                  chat: u,
                  atMsg: !1,
                  threadId: s,
                }))
            )
              return Promise.resolve(!1);
            o("WAWebUiIdleEventBus").UiIdleEventBus.setUiBusy(!0);
            var m,
              p = o("WAWebThreadModelResolver").resolveThreadOrChat(u, s),
              _ = p.msgs;
            if (_.length > 0) {
              var f;
              (p !== u
                ? (f = _.last())
                : s != null
                  ? (f = u.msgs.findLast(function (e) {
                      return o("WAWebThreadMsgUtils").isMsgInThread(e, s);
                    }))
                  : (f = u.msgs.last()),
                (m = { collection: _, msg: f, isUnreadDivider: !1 }));
            }
            var g = this.$CmdImpl$p_6({
              chat: u,
              msgContext: m,
              chatEntryPoint: r,
              fromSystemNotification: a,
              isSuperseded: i,
              threadId: s,
            })
              .then(function () {
                return e.scrollChatToBottom({ isChatOpen: !0 });
              })
              .then(o("WAWebBoolFunc").returnTrue)
              .catch(
                o("WAAbortError").catchAbort(o("WAWebBoolFunc").returnFalse),
              );
            return g.finally(function () {
              o("WAWebUiIdleEventBus").UiIdleEventBus.setUiBusy(!1);
            });
          }),
          (a.$CmdImpl$p_7 = function (t) {
            var e = this;
            return new Promise(function (n) {
              e.trigger("scroll_to_focused_msg", n, t);
            }).catch(function (e) {
              o("WALogger").WARN(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "Unexpected_scrollToFocusedMsg error: ",
                    "",
                  ])),
                String(e),
              );
            });
          }),
          (a.scrollChatToBottom = function (t) {
            var e = this;
            return new Promise(function (n) {
              e.trigger("scroll_chat_to_bottom", n, t);
            }).catch(function (e) {
              o("WALogger").WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "Unexpected scrollChatToBottom error: ",
                    "",
                  ])),
                String(e),
              );
            });
          }),
          (a.scrollToActiveChat = function () {
            this.trigger("scroll_to_active_chat");
          }),
          (a.scrollChatListToTop = function () {
            this.trigger("scroll_chat_list_to_top");
          }),
          (a.flashFocusedMsg = function (t, n) {
            var e = this;
            self.setTimeout(function () {
              (e.trigger("flash_focused_msg", n),
                t && e.trigger("flash_mention_msg"));
            }, 0);
          }),
          (a.setActiveNavBarItem = function (t) {
            this.trigger("set_active_nav_bar", t);
          }),
          (a.setRightDrawerExpanded = function (t, n) {
            this.trigger("set_right_drawer_expanded", t, n);
          }),
          (a.settleRightDrawer = function () {
            this.trigger("settle_right_drawer");
          }),
          (a.setLeftDrawerResizable = function (t, n) {
            this.trigger("set_left_drawer_resizable", t, n);
          }),
          (a.setActiveFilter = function (t, n, r) {
            this.trigger("set_active_filter", t, n, r);
          }),
          (a.updateChatlistSelection = function (t) {
            var e = o("WAWebStateUtils").unproxy(t);
            this.trigger("update_chatlist_selection", e);
          }),
          (a.closeChat = function (t) {
            var e = o("WAWebStateUtils").unproxy(t);
            (this.$CmdImpl$p_1 != null &&
              this.$CmdImpl$p_1 === e.id &&
              (this.$CmdImpl$p_1 = null),
              this.trigger("close_chat", e),
              o("WAWebWamMemoryStat").uploadMemoryInfoOnChatClose());
          }),
          (a.closeActiveChat = function () {
            ((this.$CmdImpl$p_1 = null), this.trigger("close_active_chat"));
          }),
          (a.focusNextChat = function (t) {
            this.trigger("focus_next_chat", t);
          }),
          (a.focusPrevChat = function (t) {
            this.trigger("focus_prev_chat", t);
          }),
          (a.focusChatSearch = function () {
            this.trigger("focus_chat_search");
          }),
          (a.closeStatusViewer = function () {
            this.trigger("close_status_viewer");
          }),
          (a.openComposeBoxExpressionPanel = function (t) {
            this.trigger("open_compose_box_panel", t);
          }),
          (a.openAttachmentDropdown = function () {
            this.trigger("open_attachment_dropdown");
          }),
          (a.openCaptureMedia = function (t) {
            this.trigger("open_capture_media", t);
          }),
          (a.closeExpressionPanels = function () {
            this.trigger("close_expression_panels");
          }),
          (a.onLogoutFromBridge = function () {
            if (!r("gkx")("26258"))
              try {
                throw r("err")(
                  "Non Error - CMD logout, thrown only for getting logout stack trace",
                );
              } catch (e) {
                e instanceof Error &&
                  o("WALogger")
                    .LOG(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose(
                          [
                            `CMD.onLogoutFromBridge debug: 
 `,
                            "",
                          ],
                          ["CMD.onLogoutFromBridge debug: \\n ", ""],
                        )),
                      e.stack,
                    )
                    .verbose();
              }
            (o("WAWebAppTracker").AppTracker.mark(
              o("WAWebAppTracker").AppTrackerType.Logout,
            ),
              this.trigger("logout_from_bridge"));
          }),
          (a.openContextMenu = function (t, n) {
            this.trigger("open_context_menu", t, n);
          }),
          (a.closeContextMenu = function (t) {
            this.trigger("close_context_menu", t);
          }),
          (a.openTooltip = function (t, n) {
            this.trigger("open_tooltip", t, n);
          }),
          (a.closeTooltip = function (t) {
            this.trigger("close_tooltip", t);
          }),
          (a.alertNewMsg = function (t) {
            this.trigger("alert_new_msg", t);
          }),
          (a.newMediaMsg = function (t) {
            this.trigger("new_media_msg", t);
          }),
          (a.windowError = function (t) {}),
          (a.onPanesWillChange = function (t) {
            this.trigger("panes_will_change", t);
          }),
          (a.onPanesDidChange = function (t) {
            this.trigger("panes_did_change", t);
          }),
          (a.reactionChangeLastMessage = function () {
            this.trigger("reaction_changed_last_msg");
          }),
          (a.openGroupsV4InviteRequestFlow = function (t, n, r, o, a) {
            this.trigger("open_groups_v4_invite_request_flow", t, n, r, o, a);
          }),
          (a.openCommandPalette = function () {
            this.trigger("open_command_palette");
          }),
          (a.closeCommandPalette = function () {
            this.trigger("close_command_palette");
          }),
          (a.windowMouseDown = function (t) {
            this.trigger("window_mousedown", t);
          }),
          (a.windowClick = function (t) {
            this.trigger("window_click", t);
          }),
          (a.midnight = function () {
            this.trigger("midnight");
          }),
          (a.scrollMessages = function () {
            this.trigger("scroll_messages");
          }),
          (a.getConversationHeaderOffset = function (t) {
            this.trigger("get_conversation_header_offset", t);
          }),
          (a.getChatListPanelOffset = function (t) {
            this.trigger("get_chat_list_panel_offset", t);
          }),
          (a.floaterEscapeOverlap = function (t, n) {
            this.trigger("floater_escape_overlap", t, n);
          }),
          (a.refreshMessages = function () {
            this.trigger("refresh_messages");
          }),
          (a.editGroupSubject = function () {
            this.trigger("edit_group_subject");
          }),
          (a.endFlow = function () {
            this.trigger("end_flow");
          }),
          (a.socketStreamDisconnectedFromBridge = function () {
            this.trigger("socket_stream_disconnected_from_bridge");
          }),
          (a.openSocketStreamFromBridge = function () {
            this.trigger("open_socket_stream_from_bridge");
          }),
          (a.openLongLinkModal = function () {
            this.trigger("open_long_link_modal");
          }),
          (a.closeLongLinkModal = function (t) {
            (t === void 0 && (t = !1),
              this.trigger("close_long_link_modal", t));
          }),
          (a.openLockScreenModal = function () {
            this.trigger("open_lock_screen_modal");
          }),
          (a.correctPasscodeLockScreen = function (t) {
            this.trigger("correct_passcode_lock_screen", t);
          }),
          (a.incorrectPasscodeLockScreen = function () {
            this.trigger("incorrect_passcode_lock_screen");
          }),
          (a.onOfflineDeliveryEndFromBridge = function () {
            ((this.isOfflineDeliveryEnd = !0),
              this.trigger("offline_delivery_end_from_bridge"));
          }),
          (a.onOfflineDeliveryStateResetFromBridge = function () {
            ((this.isOfflineDeliveryEnd = !1),
              this.trigger("offline_delivery_state_reset_from_bridge"));
          }),
          (a.onMainStreamModeReadyFromBridge = function () {
            (o("WAWebPageLoadLogging").addPageLoadQplPoint(
              "main_stream_mode_ready",
            ),
              (this.isMainStreamReadyMd = !0),
              o("WALogger").LOG(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "Cmd: onMainStreamModeReadyFromBridge",
                  ])),
              ),
              this.trigger("main_stream_mode_ready_from_bridge"));
          }),
          (a.onInitialChatHistorySyncedFromBridge = function () {
            ((this.hasReceivedInitialChatHistory = !0),
              this.trigger("on_initial_chat_synced_from_bridge"));
          }),
          (a.onAppStateSyncCompletedFromBridge = function () {
            this.trigger("app_state_sync_completed_from_bridge");
          }),
          (a.onHistorySyncChunkProcessedFromBridge = function (t) {
            this.trigger("new_history_sync_chunk_processed_from_bridge", t);
          }),
          (a.onChatHistoryClearedFromBridge = function (t) {
            this.trigger("chat_history_cleared_from_bridge", t);
          }),
          (a.onOfflineProgressUpdateFromBridge = function () {
            this.trigger("offline_progress_update_from_bridge");
          }),
          (a.criticalSyncDoneFromBridge = function () {
            this.trigger("on_critical_sync_done_from_bridge");
          }),
          (a.onTemporaryBanFromBridge = function (t) {
            this.trigger("account_temporarily_banned_from_bridge", t);
          }),
          (a.onStartingLogoutFromBridge = function () {
            this.trigger("starting_logout_from_bridge");
          }),
          (a.onUnexpectedLogoutModalFromBridge = function (t) {
            this.trigger("unexpected_logout_modal_from_bridge", t);
          }),
          (a.onInitialLoadReadyFromBridge = function () {
            (o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "Cmd: onInitialLoadReadyFromBridge",
                ])),
            ),
              this.trigger("initial_load_ready_from_bridge"));
          }),
          (a.onServiceUnavailableFromBridge = function () {
            this.trigger("service_unavailable_503_from_bridge");
          }),
          (a.onScheduledMsgRevealedFromBridge = function (t) {
            this.trigger("scheduled_msg_revealed_from_bridge", t);
          }),
          (a.onScheduledMsgChangedFromBridge = function (t) {
            this.trigger("scheduled_msg_changed_from_bridge", t);
          }),
          (a.merchantDetailsDrawer = function (t) {
            this.trigger("merchant_details_drawer", t);
          }),
          (a.showMerchantDetailsEntityTypePopup = function (t, n) {
            this.trigger("show_merchant_details_entity_type_popup", t, n);
          }),
          (a.showCountrySelector = function (t, n, r, o, a, i, l) {
            this.trigger("show_country_selector_popup", t, n, r, o, a, i, l);
          }),
          (a.toggleStickerMaker = function () {
            this.trigger("toggle_sticker_maker");
          }),
          (a.onAccountSyncForPrivacyFromBridge = function (t) {
            this.trigger("account_sync_for_privacy_from_bridge", t);
          }),
          (a.updateCrosspostAutoShareSettingsFromBridge = function (t) {
            this.trigger("update_crosspost_auto_share_settings_from_bridge", t);
          }),
          (a.updateStatusPrivacySettingsFromBridge = function (t) {
            this.trigger("update_status_privacy_settings_from_bridge", t);
          }),
          (a.openStickerPack = function (t) {
            this.trigger("open_sticker_pack", t);
          }),
          (a.onStatusViewerOpen = function () {
            this.trigger("status_viewer_open");
          }),
          (a.onStatusPostingFlow = function () {
            this.trigger("status_posting_flow");
          }),
          (a.triggerStorageAlert = function () {
            r("gkx")("26258") || this.trigger("handle_low_storage_butter_bar");
          }),
          (a.triggerBugReportV2 = function () {
            r("gkx")("9092") && this.trigger("trigger_bugreport_v2", {});
          }),
          (a.onNotificationPermissionChange = function () {
            this.trigger("on_notification_permission_change");
          }),
          (a.onNotificationTestVerified = function () {
            this.trigger("on_notification_test_verified");
          }),
          (a.onNotificationInteraction = function () {
            this.trigger("on_notification_interaction");
          }),
          (a.onBrigadingStateChangeFromBridge = function (t) {
            this.trigger("on_brigading_state_change_from_bridge", t);
          }),
          (a.onAbPropsUpdateFromBridge = function (t) {
            this.trigger("on_ab_props_update_from_bridge", t);
          }),
          (a.onAbPropsLoadedFromBridge = function () {
            this.trigger("ab_props_loaded_from_bridge");
          }),
          (a.playNextPtv = function (t) {
            this.trigger("sequential_ptv_playback", t);
          }),
          (a.groupNotificationContextCardRendered = function (t) {
            this.trigger("group_notification_context_card_rendered", t);
          }),
          (a.contactInfoCardRendered = function (t) {
            this.trigger("contact_info_card_rendered", t);
          }),
          (a.botTogglePluginSearchDetailsToggle = function (t, n) {
            if (t == null) {
              o("WALogger").WARN(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "botTogglePluginSearchDetailsToggle: null target id",
                  ])),
              );
              return;
            }
            var e = this;
            e.trigger("bot_toggle_plugin_search_details_for_target_id_" + t, n);
          }),
          (a.rerenderApp = function () {
            this.trigger("rerender_app");
          }),
          (a.changeAiReplyStatus = function (t, n) {
            this.trigger("change_ai_reply_status", t, n);
          }),
          (a.chatListVisibilityChange = function (t) {
            this.trigger("chat_list_visibility_change", t);
          }),
          (a.limitSharingDrawer = function (t) {
            this.trigger("limit_sharing_drawer", t);
          }),
          (a.acp2Drawer = function (t) {
            this.trigger("acp2_drawer", t);
          }),
          (a.reachoutTimelockStateChange = function () {
            this.trigger("reachout_timelock_state_change");
          }),
          (a.newChatMessageCappingStateChange = function () {
            this.trigger("new_chat_message_capping_state_change");
          }),
          (a.chatMessageSent = function (t) {
            this.trigger("chat_message_sent", o("WAWebStateUtils").unproxy(t));
          }),
          (a.typingIndicatorVisibilityChange = function (t) {
            this.trigger("typing_indicator_visibility_change", t);
          }),
          (a.$CmdImpl$p_8 = function (t) {
            t.highlightTerms != null &&
              t.highlightTerms.length > 0 &&
              this.trigger("set_msg_highlight_terms", t.highlightTerms, t.key);
          }),
          n
        );
      })(r("WAWebEventEmitter"));
    function R(e) {
      var t,
        n = function () {
          if (!t) {
            t = new AbortController();
            var n = t,
              r = n.signal;
            o("WAWebDocumentFlushed")
              .documentFlushed({ signal: r })
              .then(
                function () {
                  r.aborted || ((t = null), e());
                },
                function (e) {
                  if (
                    !(
                      e instanceof Error &&
                      e.name === o("WAAbortError").ABORT_ERROR
                    )
                  )
                    throw e;
                },
              );
          }
        };
      return (
        (n.cancel = function () {
          t && (t.abort(), (t = null));
        }),
        n
      );
    }
    var L = new S();
    ((l.Revoke = o("WAWebCmd.flow").Revoke),
      (l.isRightDrawerOverConversation = b),
      (l.CmdImpl = S),
      (l.deferUntilDocumentFlushed = R),
      (l.Cmd = L));
  },
  98,
);
