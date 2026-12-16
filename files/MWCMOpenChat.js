__d(
  "MWCMOpenChat",
  [
    "I64",
    "LSCommunityBitOffset",
    "LSIntEnum",
    "MWCMStandardThreadTypes",
    "gkx",
    "qex",
  ],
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
    function m(t) {
      return t == null ||
        !(
          (e || (e = o("I64"))).equal(
            t,
            (s || (s = o("LSIntEnum"))).ofNumber(29),
          ) ||
          (e || (e = o("I64"))).equal(
            t,
            (s || (s = o("LSIntEnum"))).ofNumber(30),
          )
        )
        ? !1
        : c() && r("gkx")("30731");
    }
    function p(e) {
      var t = e.folder,
        n = e.threadType;
      return m(n) || d(t);
    }
    function _(e) {
      return !d(e);
    }
    function f(e) {
      var t = e.folder,
        n = e.hasMemberRequests,
        r = e.threadType;
      return n || p({ folder: t, threadType: r });
    }
    function g() {
      return c() && r("qex")._("783") === !0;
    }
    function h(t) {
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
        !o("MWCMStandardThreadTypes").isMWCMStandardUnjoinedThreadType(r)
        ? null
        : n;
    }
    ((l.MWCM_OPEN_CHAT_FOLDER_FIELDS = u),
      (l.isMWCMOpenChatEnabled = c),
      (l.isMWCMOpenChatFolder = d),
      (l.isMWCMOpenChatThread = m),
      (l.isMWCMOpenChat = p),
      (l.isMWCMFolderInSidebar = _),
      (l.shouldShowMWCMMemberServerSubtitle = f),
      (l.isMWCMOpenChatSearchEnabled = g),
      (l.getMWCMOpenChatSearchJoinLink = h));
  },
  98,
);
