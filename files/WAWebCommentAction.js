__d(
  "WAWebCommentAction",
  [
    "WAAbortError",
    "WALogger",
    "WAWebChatCollection",
    "WAWebCommentCollection",
    "WAWebMsgType",
    "WAWebNotificationBackend",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      return !e.read && e.parentMsgKey.fromMe && !e.id.fromMe;
    }
    function u(e, t) {
      if (!r("justknobx")._("9056")) {
        c(e, t);
        return;
      }
      var n = {
        incomingRevokedKeys: new Set(
          e
            .filter(function (e) {
              return e.type === o("WAWebMsgType").MSG_TYPE.REVOKED;
            })
            .map(function (e) {
              var t;
              return (t = e.protocolMessageKey) == null ? void 0 : t.toString();
            })
            .filter(function (e) {
              return e != null;
            }),
        ),
        processedRevokedKeys: new Set(),
        oldKeysToRemove: [].concat(t != null ? t : []),
        commentModels: [],
        tombstonesByParent: _(e),
      };
      for (var a of e) d(a, n);
      (o("WAWebCommentCollection").CommentCollection.remove(n.oldKeysToRemove),
        o("WAWebCommentCollection").CommentCollection.set(n.commentModels, {
          remove: !1,
        }));
    }
    function c(e, t) {
      var n = [],
        r = t ? [].concat(t) : [];
      for (var a of e)
        switch (a.type) {
          case o("WAWebMsgType").MSG_TYPE.REVOKED:
            (n.push(
              o("WAWebCommentCollection").createCommentModelFromRevoke(a),
            ),
              a.protocolMessageKey != null && r.push(a.protocolMessageKey));
            break;
          case o("WAWebMsgType").MSG_TYPE.CIPHERTEXT:
            n.push(
              o("WAWebCommentCollection").createCommentModelFromPlaceholder(a),
            );
            break;
          case o("WAWebMsgType").MSG_TYPE.COMMENT:
            n.push(o("WAWebCommentCollection").createCommentModel(a));
        }
      (o("WAWebCommentCollection").CommentCollection.remove(r),
        o("WAWebCommentCollection").CommentCollection.set(n, { remove: !1 }));
    }
    function d(e, t) {
      if (e.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL && !p(e, t))
        e: {
          var n = e;
          if (
            ((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.type === "revoked"
          ) {
            var r = n;
            m(r, t);
            break e;
          }
          if (
            ((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.type === "ciphertext"
          ) {
            var a = n;
            t.commentModels.push(
              o("WAWebCommentCollection").createCommentModelFromPlaceholder(a),
            );
            break e;
          }
          if (
            ((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.type === "comment"
          ) {
            var i = n;
            t.commentModels.push(
              o("WAWebCommentCollection").createCommentModel(i),
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              n,
          );
        }
    }
    function m(e, t) {
      var n = e.protocolMessageKey;
      if (n != null) {
        var r,
          a,
          i = n.toString();
        if (t.processedRevokedKeys.has(i)) return;
        t.processedRevokedKeys.add(i);
        var l =
          (r = t.tombstonesByParent.get(e.parentMsgKey.toString())) == null
            ? void 0
            : r.get(i);
        (a = t.oldKeysToRemove).push.apply(a, [n].concat(l != null ? l : []));
      }
      t.commentModels.push(
        o("WAWebCommentCollection").createCommentModelFromRevoke(e),
      );
    }
    function p(e, t) {
      var n;
      return (
        e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        (t.incomingRevokedKeys.has(e.id.toString()) ||
          ((n = t.tombstonesByParent.get(e.parentMsgKey.toString())) == null
            ? void 0
            : n.has(e.id.toString())) === !0)
      );
    }
    function _(e) {
      var t = new Map();
      for (var n of f(e).values()) {
        var r = new Map();
        for (var a of o("WAWebCommentCollection")
          .CommentCollection.byParent(n)
          .toArray()) {
          var i = a.protocolMessageKey;
          if (i != null) {
            var l,
              s = i.toString(),
              u = (l = r.get(s)) != null ? l : [];
            (u.push(a.id), r.set(s, u));
          }
        }
        t.set(n.toString(), r);
      }
      return t;
    }
    function f(e) {
      var t = new Map();
      for (var n of e)
        n.type !== o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
          t.set(n.parentMsgKey.toString(), n.parentMsgKey);
      return t;
    }
    function g(e) {
      for (var t of e) {
        var n = t.id,
          r = t.t;
        if (n != null) {
          var a = o("WAWebChatCollection").ChatCollection.get(n);
          if (a != null) {
            var i;
            ((a.t = r),
              (a.unreadCount =
                (i = t.unreadCount) != null ? i : a.unreadCount));
          }
        }
      }
    }
    function h(t, n) {
      for (var r of t)
        s(r) &&
          o("WAWebNotificationBackend")
            .showCommentNotification(r)
            .catch(
              o("WAAbortError").catchAbort(function (t) {
                o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[Comments] Aborted notification ",
                      "",
                    ])),
                  t,
                );
              }),
            );
      for (var a of n)
        o("WAWebNotificationBackend").removeCommentNotification(a);
    }
    ((l.upsertCommentModelCollection = u),
      (l.updateChatToLatest = g),
      (l.handleCommentNotification = h));
  },
  98,
);
