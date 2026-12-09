__d(
  "MWCMOpenChat",
  ["I64", "LSCommunityBitOffset", "LSIntEnum", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = ["capabilities2"];
    function c() {
      return r("gkx")("10388");
    }
    function d(t) {
      var n = t == null ? void 0 : t.capabilities2;
      return n == null || !c()
        ? !1
        : o("LSCommunityBitOffset").has(102, {
            capabilities: (e || (e = o("I64"))).zero,
            capabilities2: n,
            capabilities3: e.zero,
          });
    }
    function m(e) {
      return !d(e);
    }
    function p(e) {
      var t = e.folder,
        n = e.hasMemberRequests;
      return n || d(t);
    }
    function _() {
      return c() && r("qex")._("783") === !0;
    }
    function f(t) {
      if (t == null || !c()) return null;
      var n = t.threadJoinLinkHash,
        r = t.threadType,
        a = t.type_;
      return n == null ||
        n === "" ||
        r == null ||
        !(e || (e = o("I64"))).equal(
          a,
          (s || (s = o("LSIntEnum"))).ofNumber(13),
        ) ||
        !(e || (e = o("I64"))).equal(
          r,
          (s || (s = o("LSIntEnum"))).ofNumber(19),
        )
        ? null
        : n;
    }
    ((l.MWCM_OPEN_CHAT_FOLDER_FIELDS = u),
      (l.isMWCMOpenChatEnabled = c),
      (l.isMWCMOpenChatFolder = d),
      (l.isMWCMFolderInSidebar = m),
      (l.shouldShowMWCMMemberServerSubtitle = p),
      (l.isMWCMOpenChatSearchEnabled = _),
      (l.getMWCMOpenChatSearchJoinLink = f));
  },
  98,
);
