__d(
  "WAWebConversationPanelFileDropEntry",
  [
    "WAWebConversationPanelFileDrop.react",
    "WAWebFileDropRecipientLatch",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      return s.jsx(
        r("WAWebConversationPanelFileDrop.react"),
        babelHelpers.extends({}, e),
      );
    }
    u.displayName = u.name + " [from " + i.id + "]";
    function c(e, t) {
      return o("WAWebFileDropRecipientLatch").sendThreadPanelBindsToLegacyPath(
        o("WAWebFileDropRecipientLatch").decideFileDropForPanelChat(e),
        t,
      );
    }
    ((l.startFileDropLatchAndDrawerFreeze = o(
      "WAWebFileDropRecipientLatch",
    ).startFileDropLatchAndDrawerFreeze),
      (l.renderConversationPanelFileDropTarget = u),
      (l.decideConversationFileDrop = c));
  },
  98,
);
