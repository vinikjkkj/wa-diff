__d(
  "WAWebSettings.MenuItem",
  [
    "WAWebActionMenuItem.react",
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebDevOnlyBadge.react",
    "WAWebDrawerManager",
    "WAWebSettingsExternalLink",
    "WAWebSettingsFlowLoadable",
    "WAWebSettingsStepIcon.react",
    "WAWebText.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = { selected: { backgroundColor: "x1od0jb8", $$css: !0 } };
    function c(e) {
      o("WAWebSettingsExternalLink").handleSettingsExternalLink(
        e,
        function (e) {
          o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
            o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
              ? { descriptorType: "settings", initialStep: e }
              : s.jsx(o("WAWebSettingsFlowLoadable").SettingsFlowLoadable, {
                  onEnd: o("WAWebDrawerManager").closeDrawerLeft,
                  initialStep: e,
                }),
          );
        },
      );
    }
    function d(e) {
      var t,
        n,
        a,
        i = e.border,
        l = e.isRefresh,
        c = e.isSelected,
        d = e.onSelect,
        m = e.setting,
        p = e.showIcon,
        _ = p
          ? s.jsx(r("WAWebSettingsStepIcon.react"), {
              setting:
                (t = (n = m.parent) == null ? void 0 : n.step) != null
                  ? t
                  : m.step,
            })
          : " ",
        f;
      if (l === !0)
        f =
          (m == null ? void 0 : m.secondaryTitle) != null &&
          (m == null ? void 0 : m.secondaryTitle());
      else {
        var g;
        f = (g = m.parent) == null ? void 0 : g.title();
      }
      var h =
          m.color != null
            ? s.jsx(o("WAWebText.react").WAWebTextColor, {
                color: m.color,
                children: m.title(),
              })
            : m.title(),
        y = m.color === "critical" ? "negative" : void 0;
      return s.jsx(o("WAWebActionMenuItem.react").ActionMenuItem, {
        optionId: m.id,
        onSelect: d,
        detailLeft: _,
        primary: h,
        secondary: f,
        detailRight:
          m.isDevOnly === !0 &&
          s.jsx(o("WAWebDevOnlyBadge.react").DevOnlyBadge, {}),
        testid: (a = m.testid) != null ? a : "settings-search-" + m.id,
        border: i,
        isRefresh: l,
        textWrap: "wrap",
        colorScheme: y,
        containerXStyle: c === !0 ? u.selected : void 0,
        ariaCurrent: c === !0,
        applyWrapperFocusStyles: y === "negative",
      });
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
      var t = e.onSelect,
        n = e.selectedSettingId,
        r = e.settings,
        o = new Set();
      return r.map(function (e) {
        var r = !1;
        if (e.parent == null || !o.has(e.parent.step)) {
          var a, i;
          ((r = !0),
            o.add(
              (a = (i = e.parent) == null ? void 0 : i.step) != null
                ? a
                : e.step,
            ));
        }
        return s.jsx(
          d,
          {
            setting: e,
            showIcon: r,
            onSelect: function () {
              return t(e);
            },
            isSelected: n != null && e.id === n,
          },
          e.id,
        );
      });
    }
    ((m.displayName = m.name + " [from " + i.id + "]"),
      (l.openSettingDrawer = c),
      (l.SettingsMenuItem = d),
      (l.SettingsMenu = m));
  },
  98,
);
