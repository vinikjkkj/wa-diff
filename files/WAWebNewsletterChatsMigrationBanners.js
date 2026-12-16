__d(
  "WAWebNewsletterChatsMigrationBanners",
  [
    "$InternalEnum",
    "WATimeUtils",
    "WAWebABPropsReadyState",
    "WAWebAlarm",
    "WAWebEventEmitter",
    "WAWebNewsletterChatListUtils",
    "WAWebNewsletterChatsMigrationCapability",
    "WAWebNewsletterCollection",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMetadataCollection",
    "WAWebUserPrefsStore",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored([
        "NewsletterChatsMigrationCountdownBannerDismissed",
        "NewsletterChatsMigrationDay0Banner",
        "NewsletterChatsMigrationFolderMode",
        "NewsletterChatsMigrationRollbackBanner",
      ]),
      s = 3,
      u = s * o("WATimeUtils").DAY_MILLISECONDS,
      c = e.NewsletterChatsMigrationCountdownBannerDismissed,
      d = e.NewsletterChatsMigrationFolderMode,
      m = {
        day0: e.NewsletterChatsMigrationDay0Banner,
        rollback: e.NewsletterChatsMigrationRollbackBanner,
      },
      p = ["add", "remove", "reset"],
      _ = ["add", "remove", "reset", "change:membershipType"],
      f = { dismissed: !1, firstImpressionAtMs: null },
      g = new (r("WAWebEventEmitter"))();
    function h(e, t) {
      var n = o(
        "WAWebNewsletterChatsMigrationCapability",
      ).savePrimaryNewsletterChatsMigration(e);
      (x(n, e),
        $(n, e, t),
        e.channelsFolder !== !0 &&
          (n.rolledBack === !1 &&
          e.rolledBack === !0 &&
          e.effectiveMigrated !== !0
            ? B("rollback", f)
            : (e.rolledBack === !1 || e.effectiveMigrated === !0) &&
              O("rollback")));
    }
    function y(e) {
      if (
        (e === void 0 && (e = o("WATimeUtils").unixTimeMs()),
        !o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled())
      )
        return {
          channelsTabCountdownDays: null,
          chatList: null,
          nextChangeAtMs: null,
        };
      var t = R(e),
        n = I("day0", e),
        r = I("rollback", e);
      return {
        channelsTabCountdownDays:
          t != null && t > o("WATimeUtils").DAY_MILLISECONDS
            ? Math.ceil(t / o("WATimeUtils").DAY_MILLISECONDS)
            : null,
        chatList: L({ countdownRemainingMs: t, day0: n, rollback: r }),
        nextChangeAtMs: k({
          countdownRemainingMs: t,
          day0: n,
          nowMs: e,
          rollback: r,
        }),
      };
    }
    function C(e, t) {
      t === void 0 && (t = o("WATimeUtils").unixTimeMs());
      var n = S(e);
      if (n != null) {
        var r = D(n);
        r == null ||
          r.firstImpressionAtMs != null ||
          B(n, babelHelpers.extends({}, r, { firstImpressionAtMs: t }));
      }
    }
    function b(e) {
      var t = S(e);
      if (t != null) {
        var n = D(t);
        n != null && B(t, babelHelpers.extends({}, n, { dismissed: !0 }));
        return;
      }
      (r("WAWebUserPrefsStore").setUser(c, !0, { shouldWriteToIdb: !0 }),
        g.trigger("change"));
    }
    function v(e) {
      var t = null,
        n = function () {
          (r("WAWebAlarm").clearTimeout(t), (t = null));
          var e = y(),
            n = e.nextChangeAtMs;
          n != null && (t = r("WAWebAlarm").setGlobalTimeout(a, n));
        },
        a = function () {
          (n(), e());
        },
        i = o(
          "WAWebNewsletterChatsMigrationCapability",
        ).subscribeToNewsletterChatsMigrationOrABPropsReady(a);
      return (
        g.on("change", a),
        r("WAWebNewsletterCollection").on(p, e),
        r("WAWebNewsletterMetadataCollection").on(_, e),
        n(),
        function () {
          (i(),
            g.off("change", a),
            r("WAWebNewsletterCollection").off(p, e),
            r("WAWebNewsletterMetadataCollection").off(_, e),
            r("WAWebAlarm").clearTimeout(t));
        }
      );
    }
    function S(e) {
      return e === "day0" || e === "day0_folder"
        ? "day0"
        : e === "rollback"
          ? "rollback"
          : e === "countdown" || e === "countdown_last_day"
            ? null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function R(e) {
      var t = o(
          "WAWebNewsletterChatsMigrationCapability",
        ).getPrimaryNewsletterChatsMigration(),
        n = t.countdownEndsAt,
        a = t.effectiveMigrated;
      if (
        n == null ||
        a === !0 ||
        o(
          "WAWebNewsletterChatsMigrationCapability",
        ).getPrimaryHasChannelsFolder() ||
        r("WAWebUserPrefsStore").getUser(c) === !0
      )
        return null;
      var i =
        o("WATimeUtils").castUnixTimeToMillisTime(
          o("WATimeUtils").castToUnixTime(n),
        ) - e;
      return i > 0 ? i : null;
    }
    function L(e) {
      var t = e.countdownRemainingMs,
        n = e.day0,
        r = e.rollback,
        a = E(n, r);
      return a != null
        ? a
        : t != null && t <= o("WATimeUtils").DAY_MILLISECONDS
          ? "countdown_last_day"
          : null;
    }
    function E(e, t) {
      return (t == null && e == null) ||
        !r("WAWebNewsletterCollection").some(
          o("WAWebNewsletterChatListUtils").isUnlockedSubscribedOrOwnedChannel,
        )
        ? null
        : o(
              "WAWebNewsletterChatsMigrationCapability",
            ).getPrimaryHasChannelsFolder()
          ? e != null &&
            o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled()
            ? "day0_folder"
            : null
          : t != null
            ? "rollback"
            : o("WAWebNewsletterGatingUtils").isChannelsInChatListEnabled()
              ? "day0"
              : null;
    }
    function k(e) {
      var t = e.countdownRemainingMs,
        n = e.day0,
        r = e.nowMs,
        a = e.rollback,
        i = [];
      for (var l of [n, a]) {
        var s = T(l);
        s != null && i.push(s);
      }
      if (t != null) {
        var u = Math.ceil(t / o("WATimeUtils").DAY_MILLISECONDS) - 1;
        i.push(r + t - u * o("WATimeUtils").DAY_MILLISECONDS);
      }
      return i.length > 0 ? Math.min.apply(Math, i) : null;
    }
    function I(e, t) {
      var n = D(e);
      if (n == null || n.dismissed) return null;
      var r = T(n);
      return r == null || t < r ? n : null;
    }
    function T(e) {
      var t = e == null ? void 0 : e.firstImpressionAtMs;
      return t != null ? t + u : null;
    }
    function D(e) {
      var t = r("WAWebUserPrefsStore").getUser(m[e]);
      if (t == null || typeof t != "object") return null;
      var n = t.dismissed,
        o = t.firstImpressionAtMs;
      return {
        dismissed: n === !0,
        firstImpressionAtMs: typeof o == "number" ? o : null,
      };
    }
    function x(e, t) {
      t.countdownEndsAt == null ||
        t.countdownEndsAt === e.countdownEndsAt ||
        r("WAWebUserPrefsStore").getUser(c) !== !0 ||
        (r("WAWebUserPrefsStore").setUser(c, null, { shouldWriteToIdb: !0 }),
        g.trigger("change"));
    }
    function $(e, t, n) {
      if ((A(e), t.channelsFolder === !0)) {
        o("WAWebABPropsReadyState").isABPropConfigsReady() ? w(t, n) : M(n);
        return;
      }
      (w(t, n),
        e.effectiveMigrated === !1 &&
        t.effectiveMigrated === !0 &&
        n &&
        D("day0") == null
          ? B("day0", f)
          : t.rolledBack === !0 && O("day0"));
    }
    var P = null,
      N = null;
    function M(e) {
      P = e;
      var t = o("WAWebABPropsReadyState").waitForABPropConfigsReady();
      N !== t &&
        ((N = t),
        t.then(function () {
          if (!(N !== t || P == null)) {
            var e = P;
            ((P = null),
              (N = null),
              w(
                o(
                  "WAWebNewsletterChatsMigrationCapability",
                ).getPrimaryNewsletterChatsMigration(),
                e,
              ));
          }
        }));
    }
    function w(e, t) {
      ((P = null), (N = null));
      var n = F(),
        a = o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled();
      if (
        (n !== a &&
          r("WAWebUserPrefsStore").setUser(d, a, { shouldWriteToIdb: !0 }),
        e.channelsFolder === !0)
      ) {
        n === !1 && a && t ? (B("day0", f), O("rollback")) : a || O("day0");
        return;
      }
      n === !0 && !a && O("day0");
    }
    function A(e) {
      F() == null &&
        e.channelsFolder !== !0 &&
        (e.channelsFolder === !1 ||
          e.effectiveMigrated != null ||
          e.rolledBack != null) &&
        r("WAWebUserPrefsStore").setUser(d, !1, { shouldWriteToIdb: !0 });
    }
    function F() {
      var e = r("WAWebUserPrefsStore").getUser(d);
      return typeof e == "boolean" ? e : null;
    }
    function O(e) {
      D(e) != null && B(e, null);
    }
    function B(e, t) {
      (r("WAWebUserPrefsStore").setUser(m[e], t, { shouldWriteToIdb: !0 }),
        g.trigger("change"));
    }
    ((l.NewsletterChatsMigrationBannerUserPrefs = e),
      (l.PENDING_BANNER_LIFETIME_MS = u),
      (l.applyPrimaryNewsletterChatsMigration = h),
      (l.getNewsletterChatsMigrationBanners = y),
      (l.recordNewsletterChatsMigrationBannerImpression = C),
      (l.dismissNewsletterChatsMigrationBanner = b),
      (l.subscribeToNewsletterChatsMigrationBanners = v));
  },
  98,
);
