__d(
  "WAWebHatchJarvisMessageDrawMode",
  [
    "WAWebGroupMuseMemberAccess",
    "WAWebHatchJarvisPayload",
    "WAWebHatchJarvisReplyGate",
    "WAWebUnifiedResponseUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["sender"],
      s = new Set(["browser_task", "space_build_completed"]);
    function u(t) {
      var n = t.sender,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e),
        a = o("WAWebHatchJarvisReplyGate").getHatchJarvisDrawMode(r);
      return a === "none" &&
        c(t) &&
        o("WAWebGroupMuseMemberAccess").isGroupMuseMemberAccessOpen()
        ? "member"
        : a;
    }
    function c(e) {
      var t = e.chatId,
        n = e.hasForwardedAttribution,
        r = e.isForwarded,
        o = e.isFromMe,
        a = e.sender,
        i = e.unifiedResponse;
      return (
        a != null &&
        a.isFbidBot() &&
        !o &&
        !r &&
        !n &&
        t.isGroup() &&
        i != null &&
        d(i)
      );
    }
    function d(e) {
      var t,
        n =
          (t = o("WAWebHatchJarvisPayload").getHatchJarvisPayload(e)) == null
            ? void 0
            : t.presentation;
      return n != null
        ? s.has(n.kind)
        : e.sections.some(function (e) {
            return o("WAWebUnifiedResponseUtils")
              .getPrimitives(e.view_model)
              .some(m);
          });
    }
    function m(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.__typename === "GenAIBrowserTaskPrimitive"
        ? !0
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAISpaceCardPrimitive";
    }
    l.getHatchJarvisMessageDrawMode = u;
  },
  98,
);
