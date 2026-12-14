__d(
  "WAWebHatchApprovalNotification",
  [
    "fbt",
    "WALogger",
    "WAWebBaseNotification",
    "WAWebBotUtils",
    "WAWebChatCollection",
    "WAWebFrontendChatGetters",
    "WAWebHandleHatchApproval",
    "WAWebHatchApprovalManager",
    "WAWebMuteCollection",
    "WAWebMuteGetters",
    "WAWebNotificationHelpers",
    "WAWebNotificationIconUtils",
    "WAWebNotificationMuteReason",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c, d, m;
    function p(e) {
      return "hatchApproval:" + e;
    }
    var _ = (function (t) {
      function n(e, n) {
        var r;
        return (
          (r = t.call(this) || this),
          (r.notification = e),
          (r.$WAWebHatchApprovalNotification$p_1 = n),
          r
        );
      }
      babelHelpers.inheritsLoose(n, t);
      var a = n.prototype;
      return (
        (a.buildKey = function () {
          return p(this.notification.subjectId);
        }),
        (a.shouldMute = function (n) {
          var t = this.$WAWebHatchApprovalNotification$p_2(n);
          return (
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval-notif: shouldMute -> ",
                  "",
                ])),
              t != null ? t : "null",
            ),
            t
          );
        }),
        (a.$WAWebHatchApprovalNotification$p_2 = function (t) {
          if (h(t))
            return r("WAWebNotificationMuteReason").HatchApprovalChatOnScreen;
          var e = b();
          return e != null && o("WAWebMuteGetters").getIsMuted(e.mute)
            ? r("WAWebNotificationMuteReason").MutedChat
            : (e == null ? void 0 : e.archive) === !0
              ? r("WAWebNotificationMuteReason").ArchivedChat
              : null;
        }),
        (a.shouldShowBanner = function () {
          if (
            this.$WAWebHatchApprovalNotification$p_1(
              this.notification.subjectId,
            )
          )
            return (
              o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval-notif: shouldShowBanner -> false, withdrawn",
                  ])),
              ),
              !1
            );
          var e = b(),
            t =
              e != null &&
              o("WAWebNotificationHelpers").shouldEnableNotificationGranular(e);
          return (
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval-notif: shouldShowBanner -> ",
                  "",
                ])),
              String(t),
            ),
            t
          );
        }),
        (a.shouldPlaySound = function () {
          return (
            this.shouldShowBanner() &&
            y(this.notification.subjectId) &&
            t.prototype.shouldPlaySound.call(this)
          );
        }),
        (a.getBannerOptions = function () {
          var e = b(),
            t =
              !o("WAWebMuteCollection").MuteCollection.getGlobalPreviews() ||
              e == null ||
              e.isLocked;
          return (
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-approval-notif: banner redacted=",
                  "",
                ])),
              String(t),
            ),
            {
              wid: o("WAWebBotUtils").HATCH_BOT_FBID_WID,
              tag: this.buildKey(),
              title: t ? f() : this.notification.title,
              body: t ? g() : this.notification.body,
              silent: C(this.notification.subjectId),
            }
          );
        }),
        (a.getIcon = async function () {
          var e = b();
          if (e == null) return "";
          var t = await o("WAWebNotificationIconUtils").getChatNotificationIcon(
            e,
            this.abortController.signal,
            o("WAWebNotificationIconUtils").getDefaultChatNotificationIcon(e),
          );
          return (
            this.$WAWebHatchApprovalNotification$p_1(
              this.notification.subjectId,
            ) &&
              (o("WALogger").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-approval-notif: aborting, withdrawn while building",
                  ])),
              ),
              this.abortController.abort()),
            t
          );
        }),
        (a.getChatKind = function () {
          var e = b();
          return e == null ? null : o("WAWebFrontendChatGetters").getKind(e);
        }),
        (a.matchesChat = function (t) {
          return o("WAWebBotUtils").isHatchBot(t.id);
        }),
        n
      );
    })(o("WAWebBaseNotification").WABaseNotification);
    function f() {
      return s._(/*BTDS*/ "").toString();
    }
    function g() {
      return s._(/*BTDS*/ "").toString();
    }
    function h(e) {
      var t,
        n =
          (t = o("WAWebChatCollection").ChatCollection.getActive()) == null
            ? void 0
            : t.id;
      return (
        n != null &&
        o("WAWebBotUtils").isHatchBot(n) &&
        o("WAWebNotificationHelpers").appIsActive() &&
        (e == null ? void 0 : e.isChatsSurfaceActive) === !0
      );
    }
    function y(e) {
      var t = b();
      return (
        !C(e) &&
        t != null &&
        o("WAWebNotificationHelpers").shouldPlaySoundGranular(t)
      );
    }
    function C(e) {
      var t,
        n =
          (t = o("WAWebHandleHatchApproval").getHatchApprovalAwaitingDecode(
            e,
          )) != null
            ? t
            : r("WAWebHatchApprovalManager").getApproval(e);
      return (n == null ? void 0 : n.attentionMode) === "background";
    }
    function b() {
      return o("WAWebChatCollection").ChatCollection.get(
        o("WAWebBotUtils").HATCH_BOT_FBID_WID,
      );
    }
    ((l.hatchApprovalNotificationKey = p),
      (l.WAWebHatchApprovalNotification = _));
  },
  226,
);
