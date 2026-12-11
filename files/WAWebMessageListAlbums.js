__d(
  "WAWebMessageListAlbums",
  ["WAWebMsgGetters", "WAWebMsgType", "WAWebNewsletterGatingUtils", "WAWebWid"],
  function (t, n, r, o, a, i, l) {
    var e = 4,
      s = 102,
      u = 168,
      c = 240,
      d = 3,
      m = 600,
      p = [o("WAWebMsgType").MSG_TYPE.CALL_LOG];
    function _(e, t) {
      var n,
        r = e[0];
      if (t != null) return r;
      var a = r.unsafe().newsletterAdminProfileId;
      return (n = e.find(function (e) {
        var t = o("WAWebMsgGetters").getDisplayedNewsletterAdminProfile(
          e.unsafe(),
        );
        return a != null && (t == null ? void 0 : t.id) === a;
      })) != null
        ? n
        : r;
    }
    function f(e, t) {
      var n, a;
      return b(e, t) || !g(e, t)
        ? !1
        : (o("WAWebMsgGetters").getIsGroupMsg(e)
            ? r("WAWebWid").equals(e.author, t.author)
            : r("WAWebWid").equals(e.from, t.from)) &&
            e.isForwarded === t.isForwarded &&
            ((n = e.forwardedNewsletterMessageInfo) == null
              ? void 0
              : n.newsletterId) ===
              ((a = t.forwardedNewsletterMessageInfo) == null
                ? void 0
                : a.newsletterId) &&
            t.t - e.t <= m;
    }
    function g(e, t) {
      var n = e.unsafe(),
        r = t.unsafe(),
        o = n.parentMsgKey,
        a = r.parentMsgKey;
      return o == null && a == null
        ? !0
        : o != null &&
            a != null &&
            o.equals(a) &&
            n.caption == null &&
            r.caption == null;
    }
    var h = function (t) {
      return !p.includes(t.type) && o("WAWebMsgGetters").getIsNotification(t);
    };
    function y(e, t) {
      return h(e) || h(t)
        ? !1
        : e.forwardedNewsletterMessageInfo != null
          ? t.forwardedNewsletterMessageInfo == null
            ? !1
            : C(e, t)
          : o("WAWebMsgGetters").getIsGroupMsg(e)
            ? r("WAWebWid").equals(e.author, t.author) &&
              o("WAWebMsgGetters").getIsSentByMe(e) ===
                o("WAWebMsgGetters").getIsSentByMe(t)
            : b(e, t)
              ? !1
              : r("WAWebWid").equals(e.from, t.from);
    }
    function C(e, t) {
      var n, r;
      return e.id.remote.isNewsletter() &&
        b(e, t) &&
        o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterAdminProfilesReceiverEnabled()
        ? !1
        : ((n = e.forwardedNewsletterMessageInfo) == null
            ? void 0
            : n.newsletterId) ===
            ((r = t.forwardedNewsletterMessageInfo) == null
              ? void 0
              : r.newsletterId);
    }
    function b(e, t) {
      var n = e.unsafe(),
        r = t.unsafe(),
        a = o("WAWebMsgGetters").getNewsletterAdminProfile(n),
        i = o("WAWebMsgGetters").getNewsletterAdminProfile(r);
      return a != null && i != null
        ? v(a, i)
        : a != null
          ? S(a, r.newsletterAdminProfileId)
          : i != null
            ? S(i, n.newsletterAdminProfileId)
            : n.newsletterAdminProfileId !== r.newsletterAdminProfileId;
    }
    function v(e, t) {
      return e.id !== t.id || e.name !== t.name || e.pictureId !== t.pictureId;
    }
    function S(e, t) {
      return e.id == null || e.id !== t;
    }
    ((l.ALBUM_MIN_SIZE = e),
      (l.ALBUM_MAX_SIZE = s),
      (l.ALBUM_MAX_HEIGHT = u),
      (l.ALBUM_ANNOUNCEMENT_MAX_HEIGHT = c),
      (l.ALBUM_PADDING = d),
      (l.getAlbumAuthorMsg = _),
      (l.canBeGroupedAsAlbum = f),
      (l.canBeGroupedWithNext = y));
  },
  98,
);
