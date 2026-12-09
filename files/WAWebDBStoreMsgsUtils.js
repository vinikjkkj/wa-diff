__d(
  "WAWebDBStoreMsgsUtils",
  [
    "WAWebDBMessageSerialization",
    "WAWebMsgType",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      if (e >= o("WAWebDBMessageSerialization").HISTORY_SYNC_ROWID_BOUNDARY)
        return function (t) {
          return e + t;
        };
      var n = Math.max(
        o("WAWebDBMessageSerialization").HISTORY_SYNC_ROWID_BOUNDARY + 1,
        e + t,
      );
      return function (t, r) {
        return (r === o("WAWebMsgType").MSG_TYPE.CALL_LOG ? n : e) + t;
      };
    }
    function s(e) {
      return (
        e != null &&
        e < o("WAWebDBMessageSerialization").HISTORY_SYNC_ROWID_BOUNDARY
      );
    }
    function u(e) {
      var t = e.type,
        n = e.viewMode;
      return (
        t === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
        !o("WAWebViewModeUtils").isViewModeVisibleInSurface(
          o("WAWebViewMode.flow").ViewModeSurface.CHAT,
          n,
        )
      );
    }
    function c(e) {
      return u(e) && !d(e);
    }
    function d(e) {
      var t = e.type,
        n = e.typeFlag;
      return (
        t === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
        n === o("WAWebMsgType").MESSAGE_TYPE_FLAGS.PHONE_HISTORY_CALL
      );
    }
    function m(e, t) {
      e.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
        (e.typeFlag = t
          ? o("WAWebMsgType").MESSAGE_TYPE_FLAGS.PHONE_HISTORY_CALL
          : void 0);
    }
    function p(e, t) {
      var n, r, o, a, i, l;
      ((e.isStarred = (n = e.isStarred) != null ? n : t.isStarred),
        (e.kicKey = (r = e.kicKey) != null ? r : t.kicKey),
        (e.kicState = (o = e.kicState) != null ? o : t.kicState),
        (e.kicTimestampMs =
          (a = e.kicTimestampMs) != null ? a : t.kicTimestampMs),
        (e.kicNotified = (i = e.kicNotified) != null ? i : t.kicNotified),
        (e.keptCount = (l = e.keptCount) != null ? l : t.keptCount));
    }
    function _(e, t) {
      return (
        t === void 0 && (t = !1),
        e
          .allKeys({
            reverse: !t,
            limit: 1,
            index: ["rowId"],
            returnKeyType: "keys",
          })
          .then(function (e) {
            var n;
            return f(
              (n = e[0]) != null
                ? n
                : o("WAWebDBMessageSerialization").HISTORY_SYNC_ROWID_BOUNDARY,
              t,
            );
          })
      );
    }
    function f(e, t) {
      return t
        ? Math.min(
            e,
            o("WAWebDBMessageSerialization").HISTORY_SYNC_ROWID_BOUNDARY,
          )
        : e;
    }
    ((l.INLINE_MESSAGE_STARTING_INDEX = o(
      "WAWebDBMessageSerialization",
    ).HISTORY_SYNC_ROWID_BOUNDARY),
      (l.liveMessageRowIdAllocator = e),
      (l.hasHistoryRowId = s),
      (l.isCallsOnlyRow = u),
      (l.isUnconfirmedCallsOnlyRow = c),
      (l.hasPhoneHistoryCallPosition = d),
      (l.applyPhoneHistoryCallPosition = m),
      (l.carryLocalMessageUserState = p),
      (l.getLastRowId = _),
      (l.getMessageIdAllocationBoundary = f));
  },
  98,
);
