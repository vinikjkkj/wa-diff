__d(
  "WAWebLabDemoDataSource",
  [
    "fbt",
    "Promise",
    "WAWebLabDemoFeatureTip",
    "WAWebUserPrefsStore",
    "WDSIconIcContacts.react",
    "WDSIconIcGroupAdd.react",
    "WDSIconIcManageAccounts.react",
    "WDSIconIcPersonAdd.react",
    "WDSIconIcVisibility.react",
    "WDSIconWdsIcAddToStatus.react",
    "WDSIllustrationWdsIllGroupStatus.react",
    "bx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = "web_lab_demo_is_member",
      m = "web_lab_demo_disabled_feature_ids",
      p = [
        {
          id: "group_status",
          title: function () {
            return s._(/*BTDS*/ "");
          },
          description: function () {
            return s._(/*BTDS*/ "");
          },
          Icon: r("WDSIconWdsIcAddToStatus.react"),
          tryItOut: function () {
            return o("WAWebLabDemoFeatureTip").startDemoFeatureTip(
              "group_status",
            );
          },
        },
        {
          id: "contacts_and_groups_tab",
          title: function () {
            return s._(/*BTDS*/ "");
          },
          description: function () {
            return s._(/*BTDS*/ "");
          },
          Icon: r("WDSIconIcContacts.react"),
          tryItOut: function () {
            return o("WAWebLabDemoFeatureTip").startDemoFeatureTip(
              "contacts_and_groups_tab",
            );
          },
        },
        {
          id: "new_group_suggestions",
          title: function () {
            return s._(/*BTDS*/ "");
          },
          description: function () {
            return s._(/*BTDS*/ "");
          },
          Icon: r("WDSIconIcGroupAdd.react"),
          tryItOut: function () {
            return o("WAWebLabDemoFeatureTip").startDemoFeatureTip(
              "new_group_suggestions",
            );
          },
        },
        {
          id: "save_to_contacts",
          title: function () {
            return s._(/*BTDS*/ "");
          },
          description: function () {
            return s._(/*BTDS*/ "");
          },
          Icon: r("WDSIconIcPersonAdd.react"),
          tryItOut: function () {
            return o("WAWebLabDemoFeatureTip").startDemoFeatureTip(
              "save_to_contacts",
            );
          },
        },
        {
          id: "group_hover_card",
          title: function () {
            return s._(/*BTDS*/ "");
          },
          description: function () {
            return s._(/*BTDS*/ "");
          },
          Icon: r("WDSIconIcVisibility.react"),
          tryItOut: function () {
            return o("WAWebLabDemoFeatureTip").startDemoFeatureTip(
              "group_hover_card",
            );
          },
        },
        {
          id: "group_admin_console",
          title: function () {
            return s._(/*BTDS*/ "");
          },
          description: function () {
            return s._(/*BTDS*/ "");
          },
          Icon: r("WDSIconIcManageAccounts.react"),
          tryItOut: function () {
            return o("WAWebLabDemoFeatureTip").startDemoFeatureTip(
              "group_admin_console",
            );
          },
        },
      ],
      _ = {
        featureId: "group_status",
        headline: function () {
          return s._(/*BTDS*/ "");
        },
        body: function () {
          return s._(/*BTDS*/ "");
        },
        actionLabel: function () {
          return s._(/*BTDS*/ "");
        },
        illustration: function () {
          return c.jsx(r("WDSIllustrationWdsIllGroupStatus.react"), {
            "aria-hidden": !0,
          });
        },
      },
      f = {
        imageUrl: r("bx").getURL(r("bx")("10047")),
        videoUrl: r("bx").getURL(r("bx")("46609")),
      },
      g = new Set(),
      h = null,
      y = {
        getFeatures: function () {
          return p;
        },
        getFeatured: function () {
          return _;
        },
        getWelcomeMedia: function () {
          return f;
        },
        getState: b,
        subscribe: v,
        join: function () {
          return S(!0);
        },
        leave: function () {
          return S(!1);
        },
        setFeatureEnabled: R,
        resetDemoState: L,
      },
      C = y;
    function b() {
      return (h == null && (h = E()), h);
    }
    function v(e) {
      return (
        g.add(e),
        function () {
          g.delete(e);
        }
      );
    }
    function S(t) {
      return (
        r("WAWebUserPrefsStore").setUser(d, t),
        k(),
        (e || (e = n("Promise"))).resolve()
      );
    }
    function R(t, o) {
      var a = new Set(b().disabledFeatureIds);
      return (
        o ? a.delete(t) : a.add(t),
        r("WAWebUserPrefsStore").setUser(
          m,
          Object.fromEntries(
            Array.from(a, function (e) {
              return [e, !0];
            }),
          ),
        ),
        k(),
        (e || (e = n("Promise"))).resolve()
      );
    }
    function L() {
      (r("WAWebUserPrefsStore").setUser(d),
        r("WAWebUserPrefsStore").setUser(m),
        k());
    }
    function E() {
      var e = r("WAWebUserPrefsStore").getUser(d),
        t = r("WAWebUserPrefsStore").getUser(m);
      return {
        isMember: e !== !1,
        disabledFeatureIds: new Set(
          t != null && typeof t == "object" ? Object.keys(t) : [],
        ),
      };
    }
    function k() {
      ((h = null),
        g.forEach(function (e) {
          return e();
        }));
    }
    l.default = C;
  },
  226,
);
