__d(
  "WAWebHandleMembershipFormRetryNotification",
  [
    "WALogger",
    "WASmaxGroupsMembershipApprovalRequestRetryNotificationRPC",
    "WAWebGroupMembershipFormJoinJob",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      var n = o(
          "WASmaxGroupsMembershipApprovalRequestRetryNotificationRPC",
        ).receiveMembershipApprovalRequestRetryNotificationRPC(t),
        a = n.makeMembershipApprovalRequestRetryNotificationResponseAck,
        i = n.parsedRequest,
        l = i.from,
        s = i.id,
        u = i.membershipRequestRetryMembershipFormKeyElementValue,
        c = i.membershipRequestRetryMembershipFormKeyKeyId,
        d = i.membershipRequestRetryRequestId;
      return (
        o("WAWebGroupMembershipFormJoinJob")
          .resubmitGroupMembershipFormRequestJob({
            groupId: o("WAWebWidFactory").asGroupWidOrThrow(
              o("WAWebWidFactory").createWid(l),
            ),
            key: { keyId: c, publicKey: u },
            notificationId: String(s),
            requestId: d,
          })
          .catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] handling a membership form retry failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("gmf-handle-requester-retry-failed");
          }),
        a()
      );
    }
    l.handleMembershipFormRetryNotification = s;
  },
  98,
);
