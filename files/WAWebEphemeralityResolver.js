__d(
  "WAWebEphemeralityResolver",
  ["WALogger", "WATimeUtils", "WAWebAfterReadUtils", "WAWebEphemeralityTypes"],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      if (!e) return null;
      var t = e.disappearingModeDuration,
        n = e.disappearingModeSettingTimestamp;
      return t == null || t === 0
        ? null
        : { duration: t, settingTimestamp: n != null ? n : 0 };
    }
    function c(e) {
      var t = u(e);
      return t != null ? t.duration : null;
    }
    function d(e) {
      return e != null ? e : 0;
    }
    function m(e) {
      return e != null
        ? e
        : o("WAWebEphemeralityTypes").DisappearingModeInitiator.ChangedInChat;
    }
    function p(e) {
      return e != null ? e : o("WATimeUtils").unixTime();
    }
    function _(e) {
      return e != null
        ? e
        : o("WAWebEphemeralityTypes").DisappearingModeTrigger.ChatSettings;
    }
    function f(e, t) {
      var n =
        t ===
        o("WAWebEphemeralityTypes").DisappearingModeInitiator.InitiatedByMe;
      return e != null ? e : n;
    }
    function g(e) {
      return e == null ||
        (e.duration == null &&
          e.settingTimestamp == null &&
          e.initiator == null)
        ? null
        : {
            duration: d(e.duration),
            settingTimestamp: p(e.settingTimestamp),
            initiator: m(e.initiator),
            disappearingModeTrigger: _(e.disappearingModeTrigger),
            initiatedByMe: f(e.initiatedByMe, e.initiator),
            afterReadDuration: e.afterReadDuration,
          };
    }
    function h(e, t) {
      return (
        (e == null ? void 0 : e.duration) ===
          (t == null ? void 0 : t.duration) &&
        (e == null ? void 0 : e.settingTimestamp) ===
          (t == null ? void 0 : t.settingTimestamp) &&
        (e == null ? void 0 : e.initiator) ===
          (t == null ? void 0 : t.initiator)
      );
    }
    function y(e) {
      return o("WAWebAfterReadUtils").isAfterReadDuration(e.duration) &&
        o("WAWebAfterReadUtils").isAfterReadEnabled()
        ? babelHelpers.extends({}, e, {
            duration: o("WAWebAfterReadUtils").getAfterReadFallbackDuration(),
            afterReadDuration: e.duration,
          })
        : e;
    }
    function C(t, n) {
      var r = c(t),
        a = c(n);
      if (r == null && a == null)
        return (
          o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[DMResolve] DM setting for chat is null",
                ])),
            )
            .tags("DM", "DDM"),
          null
        );
      var i;
      r != null &&
        (i = {
          duration: r,
          settingTimestamp: o("WATimeUtils").unixTime(),
          initiator: o("WAWebEphemeralityTypes").DisappearingModeInitiator
            .InitiatedByMe,
          disappearingModeTrigger: o("WAWebEphemeralityTypes")
            .DisappearingModeTrigger.AccountSettings,
          initiatedByMe: !0,
        });
      var l;
      a != null &&
        (l = {
          duration: a,
          settingTimestamp: o("WATimeUtils").unixTime(),
          initiator: o("WAWebEphemeralityTypes").DisappearingModeInitiator
            .InitiatedByOther,
          disappearingModeTrigger: o("WAWebEphemeralityTypes")
            .DisappearingModeTrigger.AccountSettings,
          initiatedByMe: !1,
        });
      var s;
      return (
        i != null && l != null
          ? l.duration < i.duration
            ? (s = l)
            : (s = i)
          : (s = i != null ? i : l),
        s == null ? null : y(s)
      );
    }
    function b(e, t) {
      var n = g(e);
      if (n == null && t == null) return null;
      if (n != null && t == null)
        return {
          duration: n.duration,
          settingTimestamp: n.settingTimestamp,
          initiator:
            n.initiator ===
            o("WAWebEphemeralityTypes").DisappearingModeInitiator.InitiatedByMe
              ? o("WAWebEphemeralityTypes").DisappearingModeInitiator
                  .ChangedInChat
              : n.initiator,
          disappearingModeTrigger: o("WAWebEphemeralityTypes")
            .DisappearingModeTrigger.ChatSettings,
          initiatedByMe:
            n.initiator ===
            o("WAWebEphemeralityTypes").DisappearingModeInitiator.InitiatedByMe,
          afterReadDuration: n.afterReadDuration,
        };
      if (n == null && t != null)
        return {
          duration: t.duration,
          settingTimestamp: p(t.settingTimestamp),
          initiator: m(t.initiator),
          disappearingModeTrigger: _(t.disappearingModeTrigger),
          initiatedByMe: t.initiatedByMe,
          afterReadDuration: t.afterReadDuration,
        };
      if (n != null && t != null) {
        var r, a;
        return n.settingTimestamp > ((r = t.settingTimestamp) != null ? r : 0)
          ? babelHelpers.extends({}, n)
          : n.settingTimestamp < ((a = t.settingTimestamp) != null ? a : 0)
            ? {
                duration: t.duration,
                settingTimestamp: p(t.settingTimestamp),
                initiator: m(t.initiator),
                disappearingModeTrigger: _(t.disappearingModeTrigger),
                initiatedByMe: t.initiatedByMe,
                afterReadDuration: t.afterReadDuration,
              }
            : babelHelpers.extends({}, n, {
                initiator:
                  t.initiator ===
                  o("WAWebEphemeralityTypes").DisappearingModeInitiator
                    .ChangedInChat
                    ? o("WAWebEphemeralityTypes").DisappearingModeInitiator
                        .ChangedInChat
                    : n.initiator,
              });
      }
    }
    function v(e, t) {
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "[DMResolve] resolving new incoming chat DM settings",
          ])),
      );
      var n = g(e),
        r = d(t);
      if (n == null && r === 0) return null;
      if (n != null && r === 0)
        return {
          duration: n.duration,
          settingTimestamp: n.settingTimestamp,
          initiator:
            n.initiator ===
            o("WAWebEphemeralityTypes").DisappearingModeInitiator.InitiatedByMe
              ? o("WAWebEphemeralityTypes").DisappearingModeInitiator
                  .ChangedInChat
              : n.initiator,
          disappearingModeTrigger: n.disappearingModeTrigger,
          initiatedByMe: n.initiatedByMe,
          afterReadDuration: n.afterReadDuration,
        };
      if (n == null && r > 0)
        return y({
          duration: r,
          settingTimestamp: o("WATimeUtils").unixTime(),
          initiator: o("WAWebEphemeralityTypes").DisappearingModeInitiator
            .InitiatedByMe,
          disappearingModeTrigger: o("WAWebEphemeralityTypes")
            .DisappearingModeTrigger.AccountSettings,
          initiatedByMe: !0,
        });
      if (n != null && r > 0) {
        if (
          n.initiator ===
            o("WAWebEphemeralityTypes").DisappearingModeInitiator
              .ChangedInChat ||
          (n.duration > 0 && n.duration < r)
        ) {
          var a = n.initiator,
            i = n.initiatedByMe;
          return (
            a ===
              o("WAWebEphemeralityTypes").DisappearingModeInitiator
                .InitiatedByMe &&
              ((a = o("WAWebEphemeralityTypes").DisappearingModeInitiator
                .ChangedInChat),
              (i = !0)),
            {
              initiator: a,
              settingTimestamp: n.settingTimestamp,
              duration: n.duration,
              disappearingModeTrigger: n.disappearingModeTrigger,
              initiatedByMe: i,
              afterReadDuration: n.afterReadDuration,
            }
          );
        }
        return r < n.duration
          ? y({
              duration: r,
              settingTimestamp: o("WATimeUtils").unixTime(),
              initiator: o("WAWebEphemeralityTypes").DisappearingModeInitiator
                .InitiatedByMe,
              disappearingModeTrigger: o("WAWebEphemeralityTypes")
                .DisappearingModeTrigger.AccountSettings,
              initiatedByMe: !0,
            })
          : babelHelpers.extends({}, n);
      }
    }
    ((l.getDisappearingModeSettingForUser = u),
      (l.getEphemeralDurationForUser = c),
      (l.resolveEphermalityDuration = d),
      (l.resolveDisappearingModeInitiator = m),
      (l.resolveSettingTimestamp = p),
      (l.resolveDisappearingModeTrigger = _),
      (l.resolveDisappearingModeInitiatedByMe = f),
      (l.compareEphemeralityFields = h),
      (l.resolveNewChatDMSettings = C),
      (l.resolveExistingChatDMSettings = b),
      (l.resolveNewIncomingChatDMSettings = v));
  },
  98,
);
