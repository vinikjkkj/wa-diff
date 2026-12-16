__d(
  "WAWebResendGroupMsg",
  [
    "WAArrayDifferenceBy",
    "WALogger",
    "WATimeUtils",
    "WAWebCurrentUser",
    "WAWebDBDeviceListFanout",
    "WAWebFetchResendMissingKeyJob",
    "WAWebGroupMsgSendUtils",
    "WAWebGroupQueryBridge",
    "WAWebHandleMsgError",
    "WAWebMaybePostMdGroupSyncMetrics",
    "WAWebMsgFanoutTypes",
    "WAWebMsgUtilsBridge",
    "WAWebPostMdDeviceSyncAckMetric",
    "WAWebRequestMsgResend",
    "WAWebSendDirectMsgToDeviceList",
    "WAWebSendMsgCommonApi",
    "WAWebStatusSessionGatingUtils",
    "WAWebSyncDeviceAdvDeviceListJob",
    "WAWebWamEnumMessageSendResultType",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h, y, C, b, v, S;
    async function R(t) {
      var n = t.ackTime,
        r = t.groupData,
        a = t.isDirect,
        i = t.metricReporter,
        l = t.msgProtobuf,
        v = t.msgRecord,
        S = t.oldList,
        R = t.phash,
        I = t.serverAddressingMode,
        T = v.data.id.id,
        D = v.data.to;
      (o("WALogger")
        .LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "resendGroupMsg: ",
              " to ",
              "",
            ])),
          T,
          D.toString(),
        )
        .tags("messaging"),
        o("WAWebPostMdDeviceSyncAckMetric").postMdDeviceSyncAckMetric({
          chatWid: D,
          groupData: r,
          msgProtobuf: l,
          msgRecord: v,
          serverAddressingMode: I,
        }),
        (i.sendReporter = i.createSendReporter({
          isResend: !0,
          originalMessage: v.type === "message" ? v.data : void 0,
          groupData: r,
        })));
      var x = S.filter(function (e) {
          return L(o("WAWebWidFactory").asUserWidOrThrow(e));
        }),
        $ = Array.from(
          new Set(
            x.map(function (e) {
              return o("WAWebWidFactory").asUserWidOrThrow(e).toString();
            }),
          ),
          function (e) {
            return o("WAWebWidFactory").createUserWidOrThrow(e);
          },
        );
      if (!o("WAWebGroupMsgSendUtils").isCagAddon(v.data, r))
        try {
          await o("WAWebFetchResendMissingKeyJob").fetchResendMissingKeys(x);
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "fetchResendMissingKeys: failed",
                ])),
            )
            .sendLogs("fetchResendMissingKeys-sync-error");
        }
      if (a)
        await o("WAWebSyncDeviceAdvDeviceListJob").syncDeviceListJob(
          x,
          "message",
          R,
        );
      else
        try {
          (await o("WAWebGroupQueryBridge").sendQueryGroup(D),
            k({
              groupData: r,
              groupId: D,
              msgProtobuf: l,
              oldParticipantList: $.map(
                o("WAWebWidFactory").createWidFromWidLike,
              ),
            }).catch(function (e) {
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[postGroupParticipantSyncMetric] ",
                      ": failed ",
                      "",
                    ])),
                  T,
                  String(e),
                )
                .tags("messaging");
            }));
        } catch (e) {
          throw (
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "resendGroupMsg: ",
                    ": sendQueryGroup failed: ",
                    "",
                  ])),
                T,
                e,
              )
              .tags("messaging"),
            E(i),
            e
          );
        }
      var P = o("WAWebSendMsgCommonApi").getResendTimeoutInSeconds();
      if (o("WATimeUtils").unixTime() - n > P) {
        var N;
        (o("WALogger")
          .LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "resendUserMsg: ",
                ": skip group resending due to ",
                " min timeout",
              ])),
            T,
            P / 60,
          )
          .tags("messaging"),
          (N = i.sendReporter) == null ||
            N.postFailure({
              result: o("WAWebWamEnumMessageSendResultType")
                .MESSAGE_SEND_RESULT_TYPE.ERROR_EXPIRED,
              isTerminal: !1,
            }),
          (i.sendReporter = null));
        return;
      }
      try {
        var M = await o("WAWebGroupMsgSendUtils").getParticipantRecord(
            D.toString(),
          ),
          w =
            M == null
              ? void 0
              : M.participants
                  .map(function (e) {
                    return o("WAWebWidFactory").createUserWidOrThrow(e);
                  })
                  .filter(L);
        if (w != null && w.length !== $.length) {
          var A = w.length - $.length,
            F = A > 0 ? "increased" : "decreased",
            O = Math.abs(A);
          if (
            (o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "resendGroupMsg: ",
                  ": participant list ",
                  " by ",
                  "",
                ])),
              T,
              F,
              O,
            ),
            o("WAWebCurrentUser").isEmployee())
          ) {
            var B = new Set($.map(String)),
              W = w.filter(function (e) {
                return !B.has(e.toString());
              }),
              q = W.join();
            o("WALogger")
              .LOG(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "resendGroupMsg: ",
                    ": msg not sent to: ",
                    "",
                  ])),
                T,
                q,
              )
              .sendLogs("resendGroupMsg-missed-participants", {
                sampling: 0.01,
              });
          }
        }
        var U = await o("WAWebDBDeviceListFanout").getFanOutList({ wids: $ }),
          V = o("WAArrayDifferenceBy").differenceBy(U, x, String);
        if (V.length === 0) {
          o("WALogger")
            .LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "resendGroupMsg: ",
                  ": skip resending to the empty list",
                ])),
              T,
            )
            .tags("messaging");
          return;
        }
        if (
          (o("WALogger")
            .LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "resendGroupMsg: ",
                  ": resending to devices: ",
                  "",
                ])),
              T,
              V.join(","),
            )
            .tags("messaging"),
          v.data.isOverwrittenByRevoke === !0)
        ) {
          o("WALogger")
            .LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "resendGroupMsg: ",
                  ": skip, msg overwritten by revoke",
                ])),
              T,
            )
            .tags("messaging");
          return;
        }
        var H =
          v.data.isGroupStatus === !0
            ? o("WAWebStatusSessionGatingUtils").getStatusSessionScope()
            : void 0;
        try {
          await o("WAWebSendDirectMsgToDeviceList").sendDirectMsgToDeviceList({
            deviceList: V,
            groupData: r,
            metricReporter: i,
            msgProtobuf: l,
            msgRecord: v,
            option: {
              fanoutType: o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
              isResendingMsg: !0,
              sessionScope: H,
            },
          });
        } catch (e) {
          if (e instanceof o("WAWebHandleMsgError").KeyChangedRecipientsError) {
            var G;
            (o("WALogger")
              .LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "resendGroupMsg: ",
                    ": skip, every device left out after a key change",
                  ])),
                T,
              )
              .tags("messaging"),
              (G = i.sendReporter) == null ||
                G.postFailure({
                  result: o("WAWebWamEnumMessageSendResultType")
                    .MESSAGE_SEND_RESULT_TYPE.ERROR_SEND_PRECONDITION_FAILED,
                  isTerminal: !1,
                }),
              (i.sendReporter = null));
            return;
          }
          throw e;
        }
        o("WALogger")
          .LOG(
            y ||
              (y = babelHelpers.taggedTemplateLiteralLoose([
                "resendGroupMsg: ",
                ": done",
              ])),
            T,
          )
          .tags("messaging");
      } catch (e) {
        var z;
        throw (
          o("WALogger")
            .LOG(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "resendGroupMsg: failed to resend ",
                  " message: ",
                  "",
                ])),
              T,
              e,
            )
            .tags("messaging"),
          o("WALogger")
            .ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "resendGroupMsg: failed to resend message: ",
                  "",
                ])),
              e,
            )
            .tags("messaging"),
          (z = i.sendReporter) == null ||
            z.postFailure({
              result: o("WAWebWamEnumMessageSendResultType")
                .MESSAGE_SEND_RESULT_TYPE.ERROR_UNKNOWN,
              isTerminal: !1,
            }),
          (i.sendReporter = null),
          e
        );
      }
      await o("WAWebMsgUtilsBridge").logMessageSendForChatThreadLogging(v.data);
    }
    function L(e) {
      return !e.isBot();
    }
    function E(e) {
      var t;
      ((t = e.sendReporter) == null ||
        t.postFailure({
          result: o("WAWebWamEnumMessageSendResultType")
            .MESSAGE_SEND_RESULT_TYPE.ERROR_BACKFILL_USYNC_FAILED,
          isTerminal: !1,
        }),
        (e.sendReporter = null));
    }
    async function k(e) {
      var t = e.groupData,
        n = e.groupId,
        r = e.msgProtobuf,
        a = e.oldParticipantList;
      o("WALogger").LOG(
        v ||
          (v = babelHelpers.taggedTemplateLiteralLoose([
            "postGroupParticipantSyncMetric: start",
          ])),
      );
      var i = await o("WAWebGroupMsgSendUtils").getParticipantRecord(String(n));
      if (!i) {
        var l = String(n);
        o("WALogger").LOG(
          S ||
            (S = babelHelpers.taggedTemplateLiteralLoose([
              "postGroupParticipantSyncMetric: no participant record ",
              "",
            ])),
          l,
        );
        return;
      }
      var s = i.participants
        .map(function (e) {
          return o("WAWebWidFactory").createUserWidOrThrow(e);
        })
        .filter(L)
        .map(function (e) {
          return o("WAWebWidFactory").createWidFromWidLike(e);
        });
      o("WAWebMaybePostMdGroupSyncMetrics").maybePostGroupSyncMetrics({
        currentParticipantList: s,
        groupData: t,
        msgProtobuf: r,
        oldParticipantList: a,
      });
    }
    async function I(e) {
      var t = e.ackTime,
        n = e.groupData,
        r = e.isDirect,
        a = e.msgRecord,
        i = e.oldList,
        l = e.phash,
        s = e.serverAddressingMode;
      await o("WAWebRequestMsgResend").runGroupMsgResendRecorded(
        {
          ackTime: t,
          groupData: n,
          isDirect: r,
          msgRecord: a,
          oldList: i,
          phash: l,
          serverAddressingMode: s,
        },
        function () {
          return R(e);
        },
      );
    }
    ((l.resendGroupMsg = R), (l.resendPersistedGroupMsgWrapper = I));
  },
  98,
);
