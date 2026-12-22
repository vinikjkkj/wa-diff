__d(
  "WAWebGroupMuseMemberScreenOpener",
  [
    "WALogger",
    "WAWebChatCollection",
    "WAWebDrawerManager",
    "WAWebGroupMetadataCollection",
    "WAWebGroupMuseMemberAccess",
    "WAWebGroupMuseMemberBrowserScreens.react",
    "WAWebGroupMuseMemberFeatureRecord",
    "WAWebGroupMuseMemberGating",
    "WAWebGroupMuseMemberNotices",
    "WAWebOpenGroupMuseMemberSpace",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react"));
    async function c(e) {
      var t = o("WAWebChatCollection").ChatCollection.get(e.groupWid);
      t == null ||
        !d(e) ||
        (await o("WAWebGroupMuseMemberNotices").runAfterGroupMuseMemberNotices(
          t,
          function () {
            d(e) && p(e);
          },
        ));
    }
    function d(e) {
      return (
        !o(
          "WAWebGroupMuseMemberGating",
        ).areGroupMuseMemberEntryPointsHidden() &&
        m(e) &&
        o("WAWebGroupMuseMemberAccess").isGroupMuseMemberAccessOpen()
      );
    }
    function m(t) {
      var n,
        a = t.groupWid,
        i = t.museWid,
        l =
          (n = r("WAWebGroupMetadataCollection").get(a)) == null
            ? void 0
            : n.participants;
      return l == null || l.length === 0
        ? (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[GroupMuseMemberScreens] the group participants are not loaded; the open is dropped",
              ])),
          ),
          !1)
        : l.get(i) != null;
    }
    function p(e) {
      e: {
        var t = e;
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "browser_task" &&
          "groupWid" in t &&
          "taskID" in t
        ) {
          var n = t.groupWid,
            a = t.taskID;
          o("WAWebDrawerManager").DrawerManager.openDrawerRight(
            u.jsx(r("WAWebGroupMuseMemberBrowserScreens.react"), {
              groupWid: n,
              onClose: o("WAWebDrawerManager").closeDrawerRight,
              onFeatureOff: o("WAWebGroupMuseMemberFeatureRecord")
                .noteGroupMuseMemberFeatureOff,
              taskID: a,
            }),
          );
          break e;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "space" &&
          "groupWid" in t &&
          "slug" in t &&
          "title" in t
        ) {
          var i = t.groupWid,
            l = t.slug,
            s = t.title;
          o("WAWebOpenGroupMuseMemberSpace").openGroupMuseMemberSpace({
            groupWid: i,
            onFeatureOff: o("WAWebGroupMuseMemberFeatureRecord")
              .noteGroupMuseMemberFeatureOff,
            slug: l,
            title: s,
          });
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    l.openGroupMuseMemberScreenAfterNotices = c;
  },
  98,
);
