__d(
  "WAWebNewsletterChatsMigrationCapability",
  [
    "WALongInt",
    "WAWebABPropsReadyState",
    "WAWebEventEmitter",
    "WAWebUserPrefsDeviceCapabilities",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new (r("WAWebEventEmitter"))();
    function s(t) {
      var n = !0;
      return (
        e.on("change", t),
        o("WAWebABPropsReadyState").isABPropConfigsReady() ||
          o("WAWebABPropsReadyState")
            .waitForABPropConfigsReady()
            .then(function () {
              n && t();
            }),
        function () {
          ((n = !1), e.off("change", t));
        }
      );
    }
    var u = {
      countdownEndsAt: null,
      effectiveMigrated: null,
      rolledBack: null,
    };
    function c(e) {
      var t,
        n,
        r = e == null ? void 0 : e.newsletterChatsMigration;
      return babelHelpers.extends(
        {},
        (r == null ? void 0 : r.channelsFolder) != null
          ? { channelsFolder: r.channelsFolder }
          : null,
        {
          countdownEndsAt: o("WALongInt").maybeNumber(
            r == null ? void 0 : r.countdownEndsAt,
          ),
          effectiveMigrated:
            (t = r == null ? void 0 : r.effectiveMigrated) != null ? t : null,
          rolledBack:
            (n = r == null ? void 0 : r.rolledBack) != null ? n : null,
        },
      );
    }
    function d() {
      var e;
      return (e = o(
        "WAWebUserPrefsDeviceCapabilities",
      ).getPrimaryDeviceCapabilitiesFromLocalStorage()
        .newsletterChatsMigration) != null
        ? e
        : u;
    }
    function m() {
      return d().effectiveMigrated === !0;
    }
    function p() {
      return d().channelsFolder === !0;
    }
    function _(t) {
      var n = d();
      return (
        f(n, t) ||
          (o(
            "WAWebUserPrefsDeviceCapabilities",
          ).mergeDeviceCapabilitiesToStorage(
            { newsletterChatsMigration: t },
            "primary",
          ),
          e.trigger("change")),
        n
      );
    }
    function f(e, t) {
      var n, r;
      return (
        ((n = e.channelsFolder) != null ? n : null) ===
          ((r = t.channelsFolder) != null ? r : null) &&
        e.countdownEndsAt === t.countdownEndsAt &&
        e.effectiveMigrated === t.effectiveMigrated &&
        e.rolledBack === t.rolledBack
      );
    }
    ((l.newsletterChatsMigrationEmitter = e),
      (l.subscribeToNewsletterChatsMigrationOrABPropsReady = s),
      (l.getNewsletterChatsMigrationFromCapabilities = c),
      (l.getPrimaryNewsletterChatsMigration = d),
      (l.getPrimaryHasMigratedNewsletterChats = m),
      (l.getPrimaryHasChannelsFolder = p),
      (l.savePrimaryNewsletterChatsMigration = _));
  },
  98,
);
