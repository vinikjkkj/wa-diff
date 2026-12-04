__d(
  "WAWebGroupExitJob",
  [
    "WADeprecatedSendIq",
    "WADeprecatedWapParser",
    "WAWap",
    "WAWebBackendErrors",
    "WAWebCommsWapMd",
    "WAWebJidToWid",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 500,
      s = new (r("WADeprecatedWapParser"))("leaveGroupsResultParser", function (
        e,
      ) {
        e.assertAttr("type", "result");
        var t = e.child("leave"),
          n = t.mapChildren(function (e) {
            var t;
            return {
              id: o("WAWebJidToWid").groupJidToWid(e.attrGroupJid("id")),
              code: (t = e.maybeAttrInt("error")) != null ? t : 200,
            };
          });
        return n;
      }),
      u = new (r("WADeprecatedWapParser"))(
        "leaveCommunitiesResultParser",
        function (e) {
          e.assertAttr("type", "result");
          var t = e.child("leave"),
            n = t.mapChildren(function (e) {
              var t;
              return {
                id: o("WAWebJidToWid").groupJidToWid(
                  e.attrGroupJid("parent_group_jid"),
                ),
                code: (t = e.maybeAttrInt("error")) != null ? t : 200,
              };
            });
          return n;
        },
      );
    async function c(e) {
      var t,
        n = e.map(function (e) {
          return o("WAWap").wap("group", {
            id: o("WAWebCommsWapMd").GROUP_JID(e),
          });
        }),
        r = (t = o("WAWap")).wap(
          "iq",
          { to: t.G_US, type: "set", xmlns: "w:g2", id: t.generateId() },
          t.wap("leave", null, n),
        ),
        a = await o("WADeprecatedSendIq").deprecatedSendIq(r, s);
      return a.success
        ? a.result
        : Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(
              a.errorCode,
              a.errorText,
            ),
          );
    }
    function d(e) {
      return c([e]).then(function (t) {
        return _(e, t);
      });
    }
    async function m(e) {
      var t,
        n = e.map(function (e) {
          return o("WAWap").wap("linked_groups", {
            parent_group_jid: o("WAWebCommsWapMd").GROUP_JID(e),
          });
        }),
        r = (t = o("WAWap")).wap(
          "iq",
          { to: t.G_US, type: "set", xmlns: "w:g2", id: t.generateId() },
          t.wap("leave", null, n),
        ),
        a = await o("WADeprecatedSendIq").deprecatedSendIq(r, u);
      return a.success
        ? a.result
        : Promise.reject(
            new (o("WAWebBackendErrors").ServerStatusCodeError)(
              a.errorCode,
              a.errorText,
            ),
          );
    }
    function p(e) {
      return m([e]).then(function (t) {
        return _(e, t);
      });
    }
    function _(t, n) {
      var r;
      return (r = n[0]) != null ? r : { code: e, id: t };
    }
    ((l.leaveGroup = d), (l.leaveCommunities = m), (l.leaveCommunity = p));
  },
  98,
);
