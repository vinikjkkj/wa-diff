__d(
  "WASmaxGroupsMembershipApprovalRequestRetryNotificationRPC",
  [
    "WAResultOrError",
    "WASmaxInGroupsCommonNotificationMixin",
    "WASmaxInGroupsGroupAddressingModeMixin",
    "WASmaxJsx",
    "WASmaxOutGroupsNotificationClientAckMixin",
    "WASmaxParseUtils",
    "WASmaxParsingFailure",
    "WASmaxRpcUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = s(e);
      if (!t.success)
        throw new (o("WASmaxParsingFailure").SmaxParsingFailure)(
          o("WASmaxRpcUtils").errorMessageRpcParsing(
            "MembershipApprovalRequestRetryNotification",
            { Request: t },
          ),
        );
      return {
        parsedRequest: t.value,
        makeMembershipApprovalRequestRetryNotificationResponseAck: function () {
          return u(e);
        },
      };
    }
    function s(e) {
      var t = o("WASmaxParseUtils").assertTag(e, "notification");
      if (!t.success) return t;
      var n = o("WASmaxParseUtils").flattenedChildWithTag(
        e,
        "membership_request_retry",
      );
      if (!n.success) return n;
      var r = o("WASmaxParseUtils").flattenedChildWithTag(
        n.value,
        "membership_form_key",
      );
      if (!r.success) return r;
      var a = o("WASmaxParseUtils").attrString(n.value, "request_id");
      if (!a.success) return a;
      var i = o("WASmaxParseUtils").attrIntRange(
        r.value,
        "key_id",
        0,
        2147483647,
      );
      if (!i.success) return i;
      var l = o("WASmaxParseUtils").attrIntRange(
        r.value,
        "key_update_time",
        0,
        void 0,
      );
      if (!l.success) return l;
      var s = o("WASmaxParseUtils").contentBytesRange(r.value, 1, 65536);
      if (!s.success) return s;
      var u = o(
        "WASmaxInGroupsCommonNotificationMixin",
      ).parseCommonNotificationMixin(e);
      if (!u.success) return u;
      var c = o(
        "WASmaxInGroupsGroupAddressingModeMixin",
      ).parseGroupAddressingModeMixin(e);
      return o("WAResultOrError").makeResult(
        babelHelpers.extends(
          {
            membershipRequestRetryRequestId: a.value,
            membershipRequestRetryMembershipFormKeyKeyId: i.value,
            membershipRequestRetryMembershipFormKeyKeyUpdateTime: l.value,
            membershipRequestRetryMembershipFormKeyElementValue: s.value,
          },
          u.value,
          { groupAddressingModeMixin: c.success ? c.value : null },
        ),
      );
    }
    function u(e) {
      var t = o(
        "WASmaxOutGroupsNotificationClientAckMixin",
      ).mergeNotificationClientAckMixin(o("WASmaxJsx").smax("ack", null), e);
      return t;
    }
    ((l.receiveMembershipApprovalRequestRetryNotificationRPC = e),
      (l.parseMembershipApprovalRequestRetryNotificationRequest = s),
      (l.makeMembershipApprovalRequestRetryNotificationResponseAck = u));
  },
  98,
);
