__d(
  "WAWebGroupMembershipFormMemberTagAction",
  [
    "WALogger",
    "WAWebGroupJoinRequestMetricUtils",
    "WAWebGroupMemberTagUpdateLogger",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormStoredRequests",
    "WAWebMemberLabelsFrontendUtils",
    "WAWebSendMemberLabelAction",
    "WAWebSendMsgResultAction",
    "WAWebWamEnumTsSurface",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
      if (
        o("WAWebGroupMembershipFormGating").isGroupMembershipFormJoinEnabled()
      ) {
        var n = o("WAWebWidFactory").asGroupWidOrThrow(t.id);
        try {
          var a = await o(
            "WAWebGroupMembershipFormStoredRequests",
          ).fetchStoredGroupMembershipFormRequest({
            type: "group",
            groupId: n,
          });
          if (a == null) return;
          var i = a.answers.memberTag;
          try {
            if (i != null && i !== "") {
              var l = c(t),
                u = await o("WAWebSendMemberLabelAction")
                  .sendMemberLabelMsg(t, i)
                  .catch(function (e) {
                    throw (d(l, !1), e);
                  }),
                m = u.messageSendResult;
              (d(l, m === o("WAWebSendMsgResultAction").SendMsgResult.OK),
                m !== o("WAWebSendMsgResultAction").SendMsgResult.OK &&
                  o("WALogger")
                    .WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[GMF] setting the member tag after joining failed: ",
                          "",
                        ])),
                      m,
                    )
                    .sendLogs("gmf-apply-member-tag-send-failed"));
            }
          } finally {
            await o(
              "WAWebGroupMembershipFormStoredRequests",
            ).clearStoredGroupMembershipFormRequest(n, { joined: !0 });
          }
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] applying the member tag after joining failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("gmf-apply-member-tag-failed");
        }
      }
    }
    function c(e) {
      if (
        !o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormLoggingEnabled()
      )
        return null;
      var t = o("WAWebMemberLabelsFrontendUtils").getMyMemberLabelStringForChat(
        e.id,
      );
      return {
        groupId: o("WAWebGroupJoinRequestMetricUtils").getSanitizedJid(e.id),
        hasMemberTagAtStart: t != null && t.trim() !== "",
        memberTagEntryPoint: o("WAWebGroupMemberTagUpdateLogger")
          .GroupMemberTagUpdateLogger.ENTRY_POINT.MEMBERSHIP_FORM,
        uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.BACKGROUND,
      };
    }
    function d(e, t) {
      e != null &&
        (t
          ? o(
              "WAWebGroupMemberTagUpdateLogger",
            ).GroupMemberTagUpdateLogger.logUpdateClick(e)
          : o(
              "WAWebGroupMemberTagUpdateLogger",
            ).GroupMemberTagUpdateLogger.logError(e));
    }
    l.applyStoredGroupMembershipFormMemberTag = u;
  },
  98,
);
