__d(
  "WAWebGroupDisplayNameText",
  [
    "WAWebFrontendChatGetters",
    "WAWebGroupMetadataGetters",
    "WAWebName.react",
    "WAWebNoop",
    "WAWebUIListener",
    "react",
    "useWAWebChatValues",
    "useWAWebGroupMetadataValues",
    "useWAWebGroupOrgMembershipChanges",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = s.useState,
      c = s.useSyncExternalStore;
    function d(e, t) {
      if (e == null) return r("WAWebNoop");
      var n = new (o("WAWebUIListener").Listener)(
        e,
        o("WAWebName.react").GROUP_NAME_PARTICIPANT_EVENTS.join(" "),
        t,
      );
      return (
        n.engage(),
        function () {
          return n.disengage();
        }
      );
    }
    function m(e, t) {
      t === void 0 && (t = {});
      var n = o("WAWebFrontendChatGetters").getGroupMetadata(e);
      if (n == null) return null;
      var r = o("WAWebGroupMetadataGetters").getIsUnnamed(n);
      return {
        text: o("WAWebName.react")
          .resolveGroupDisplayName(
            {
              formattedTitle: o("WAWebFrontendChatGetters").getFormattedTitle(
                e,
              ),
              groupType: o("WAWebGroupMetadataGetters").getGroupType(n),
              isUnnamed: r,
              unnamedGroupMembers: o(
                "WAWebName.react",
              ).getUnnamedGroupMembersText(n, r),
            },
            t,
          )
          .toString(),
      };
    }
    function p(e, t) {
      var n, a;
      t === void 0 && (t = {});
      var i =
          (n = o("useWAWebChatValues").useOptionalChatValues(e, [
            o("WAWebFrontendChatGetters").getGroupMetadata,
            o("WAWebFrontendChatGetters").getFormattedTitle,
          ])) != null
            ? n
            : [null, null],
        l = i[0],
        s = i[1],
        m =
          (a = o("useWAWebGroupMetadataValues").useOptionalGroupMetadataValues(
            l == null ? void 0 : l.id,
            [
              o("WAWebGroupMetadataGetters").getIsUnnamed,
              o("WAWebGroupMetadataGetters").getGroupType,
            ],
          )) != null
            ? a
            : [null, null],
        p = m[0],
        _ = m[1],
        f = p === !0 ? (l == null ? void 0 : l.participants) : null,
        g = c(
          function (e) {
            return d(f, e);
          },
          function () {
            return o("WAWebName.react").getUnnamedGroupMembersText(l, p);
          },
        ),
        h = u(0),
        y = h[1];
      return (
        r("useWAWebGroupOrgMembershipChanges")(
          p === !0 ? l : null,
          function () {
            return y(function (e) {
              return e + 1;
            });
          },
        ),
        l == null
          ? null
          : {
              text: o("WAWebName.react")
                .resolveGroupDisplayName(
                  {
                    formattedTitle: s,
                    groupType: _,
                    isUnnamed: p,
                    unnamedGroupMembers: g,
                  },
                  t,
                )
                .toString(),
            }
      );
    }
    ((l.getGroupDisplayNameText = m), (l.useWAWebGroupDisplayNameText = p));
  },
  98,
);
