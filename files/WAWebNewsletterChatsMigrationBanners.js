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
      R({ hasFollowedChannels: t, isSetBeforePairing: !1, next: e });
    }
    function y(e) {
      R({ hasFollowedChannels: !1, isSetBeforePairing: !0, next: e });
    }
    function C(e) {
      if (
        (e === void 0 && (e = o("WATimeUtils").unixTimeMs()),
        !o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled())
      )
        return {
          channelsTabCountdownDays: null,
          chatList: null,
          nextChangeAtMs: null,
        };
      var t = E(e),
        n = D("day0", e),
        r = D("rollback", e);
      return {
        channelsTabCountdownDays:
          t != null && t > o("WATimeUtils").DAY_MILLISECONDS
            ? Math.ceil(t / o("WATimeUtils").DAY_MILLISECONDS)
            : null,
        chatList: k({ countdownRemainingMs: t, day0: n, rollback: r }),
        nextChangeAtMs: T({
          countdownRemainingMs: t,
          day0: n,
          nowMs: e,
          rollback: r,
        }),
      };
    }
    function b(e, t) {
      t === void 0 && (t = o("WATimeUtils").unixTimeMs());
      var n = L(e);
      if (n != null) {
        var r = $(n);
        r == null ||
          r.firstImpressionAtMs != null ||
          q(n, babelHelpers.extends({}, r, { firstImpressionAtMs: t }));
      }
    }
    function v(e) {
      var t = L(e);
      if (t != null) {
        var n = $(t);
        n != null && q(t, babelHelpers.extends({}, n, { dismissed: !0 }));
        return;
      }
      (r("WAWebUserPrefsStore").setUser(c, !0, { shouldWriteToIdb: !0 }),
        g.trigger("change"));
    }
    function S(e) {
      var t = null,
        n = function () {
          (r("WAWebAlarm").clearTimeout(t), (t = null));
          var e = C(),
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
    function R(e) {
      var t = e.hasFollowedChannels,
        n = e.isSetBeforePairing,
        a = e.next,
        i = o(
          "WAWebNewsletterChatsMigrationCapability",
        ).savePrimaryNewsletterChatsMigration(a);
      if ((P(i, a), N(i, a, t), a.channelsFolder === !0)) {
        n &&
          !o("WAWebABPropsReadyState").isABPropConfigsReady() &&
          r("WAWebUserPrefsStore").setUser(d, null, { shouldWriteToIdb: !0 });
        return;
      }
      i.rolledBack === !1 && a.rolledBack === !0 && a.effectiveMigrated !== !0
        ? n || q("rollback", f)
        : (a.rolledBack === !1 || a.effectiveMigrated === !0) && W("rollback");
    }
    function L(e) {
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
    function E(e) {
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
    function k(e) {
      var t = e.countdownRemainingMs,
        n = e.day0,
        r = e.rollback,
        a = I(n, r);
      return a != null
        ? a
        : t != null && t <= o("WATimeUtils").DAY_MILLISECONDS
          ? "countdown_last_day"
          : null;
    }
    function I(e, t) {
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
    function T(e) {
      var t = e.countdownRemainingMs,
        n = e.day0,
        r = e.nowMs,
        a = e.rollback,
        i = [];
      for (var l of [n, a]) {
        var s = x(l);
        s != null && i.push(s);
      }
      if (t != null) {
        var u = Math.ceil(t / o("WATimeUtils").DAY_MILLISECONDS) - 1;
        i.push(r + t - u * o("WATimeUtils").DAY_MILLISECONDS);
      }
      return i.length > 0 ? Math.min.apply(Math, i) : null;
    }
    function D(e, t) {
      var n = $(e);
      if (n == null || n.dismissed) return null;
      var r = x(n);
      return r == null || t < r ? n : null;
    }
    function x(e) {
      var t = e == null ? void 0 : e.firstImpressionAtMs;
      return t != null ? t + u : null;
    }
    function $(e) {
      var t = r("WAWebUserPrefsStore").getUser(m[e]);
      if (t == null || typeof t != "object") return null;
      var n = t.dismissed,
        o = t.firstImpressionAtMs;
      return {
        dismissed: n === !0,
        firstImpressionAtMs: typeof o == "number" ? o : null,
      };
    }
    function P(e, t) {
      t.countdownEndsAt == null ||
        t.countdownEndsAt === e.countdownEndsAt ||
        r("WAWebUserPrefsStore").getUser(c) !== !0 ||
        (r("WAWebUserPrefsStore").setUser(c, null, { shouldWriteToIdb: !0 }),
        g.trigger("change"));
    }
    function N(e, t, n) {
      if ((O(e), t.channelsFolder === !0)) {
        o("WAWebABPropsReadyState").isABPropConfigsReady() ? F(t, n) : A(n);
        return;
      }
      (F(t, n),
        e.effectiveMigrated === !1 &&
        t.effectiveMigrated === !0 &&
        n &&
        $("day0") == null
          ? q("day0", f)
          : t.rolledBack === !0 && W("day0"));
    }
    var M = null,
      w = null;
    function A(e) {
      M = e;
      var t = o("WAWebABPropsReadyState").waitForABPropConfigsReady();
      w !== t &&
        ((w = t),
        t.then(function () {
          if (!(w !== t || M == null)) {
            var e = M;
            ((M = null),
              (w = null),
              F(
                o(
                  "WAWebNewsletterChatsMigrationCapability",
                ).getPrimaryNewsletterChatsMigration(),
                e,
              ));
          }
        }));
    }
    function F(e, t) {
      ((M = null), (w = null));
      var n = B(),
        a = o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled();
      if (
        (n !== a &&
          r("WAWebUserPrefsStore").setUser(d, a, { shouldWriteToIdb: !0 }),
        e.channelsFolder === !0)
      ) {
        n === !1 && a && t ? (q("day0", f), W("rollback")) : a || W("day0");
        return;
      }
      n === !0 && !a && W("day0");
    }
    function O(e) {
      B() == null &&
        e.channelsFolder !== !0 &&
        (e.channelsFolder === !1 ||
          e.effectiveMigrated != null ||
          e.rolledBack != null) &&
        r("WAWebUserPrefsStore").setUser(d, !1, { shouldWriteToIdb: !0 });
    }
    function B() {
      var e = r("WAWebUserPrefsStore").getUser(d);
      return typeof e == "boolean" ? e : null;
    }
    function W(e) {
      $(e) != null && q(e, null);
    }
    function q(e, t) {
      (r("WAWebUserPrefsStore").setUser(m[e], t, { shouldWriteToIdb: !0 }),
        g.trigger("change"));
    }
    ((l.NewsletterChatsMigrationBannerUserPrefs = e),
      (l.PENDING_BANNER_LIFETIME_MS = u),
      (l.applyPrimaryNewsletterChatsMigration = h),
      (l.applyPrimaryNewsletterChatsMigrationSetBeforePairing = y),
      (l.getNewsletterChatsMigrationBanners = C),
      (l.recordNewsletterChatsMigrationBannerImpression = b),
      (l.dismissNewsletterChatsMigrationBanner = v),
      (l.subscribeToNewsletterChatsMigrationBanners = S));
  },
  98,
);
