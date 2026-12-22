__d(
  "CometClientRootRendererUtils",
  ["ReactDOM"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = !1;
    function s() {
      return e;
    }
    function u(e, t) {
      var n = document.getElementById(e);
      return (
        n ||
          ((n = document.createElement("div")),
          (n.id = e),
          document.body.appendChild(n)),
        t && t.setupNavigationMutationRoot(n),
        n
      );
    }
    function c(t) {
      var n = t.CometVisualCompletion,
        r = t.rootComponent,
        a = t.rootElementID,
        i = t.rootOptions;
      if (!e) {
        var l = o("ReactDOM").createRoot(u(a, n), i);
        (l.render(r), (e = !0));
      }
    }
    ((l.getIsClientSideRendered = s),
      (l.getOrCreateRootElement = u),
      (l.initReactRender = c));
  },
  98,
);
