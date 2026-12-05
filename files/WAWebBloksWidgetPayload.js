__d(
  "WAWebBloksWidgetPayload",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    var e = "im_a2ui",
      s = Object.freeze(["info_card", "list_card", "choices"]);
    function u(t) {
      return (t == null ? void 0 : t.type) === e;
    }
    function c(e) {
      var t = y(e, "title");
      if (t == null) return null;
      var n = t.trim();
      return n === "" ? null : n;
    }
    function d(e) {
      return y(e, "type");
    }
    function m(e) {
      var t,
        n = (t = y(e, "fallback_text")) == null ? void 0 : t.trim();
      return n == null || n === "" ? null : n;
    }
    function p(e, t) {
      return s.includes(e) || typeof t != "string"
        ? !0
        : t
            .split(",")
            .map(function (e) {
              return e.trim();
            })
            .filter(function (e) {
              return e !== "";
            })
            .includes(e);
    }
    function _(e) {
      var t = C(e);
      return t == null || "component" in t || "components" in t
        ? null
        : b(t.type);
    }
    function f(e) {
      return e.remote.isAiHub()
        ? e.fromMe
          ? null
          : "agent_chat"
        : "consumer_chat";
    }
    function g(e) {
      var t = _(e == null ? void 0 : e.data);
      return t == null ||
        p(t, o("WAWebABProps").getABPropConfigValue("a2ui_supported_elements"))
        ? null
        : t;
    }
    function h(e) {
      var t,
        n = e == null || (t = e.fallback) == null ? void 0 : t.trim();
      return n != null && n !== "" ? n : m(e == null ? void 0 : e.data);
    }
    function y(e, t) {
      var n = C(e);
      return n == null ? null : b(n[t]);
    }
    function C(e) {
      if (e == null || e === "") return null;
      try {
        var t = JSON.parse(e);
        return t == null || typeof t != "object" || Array.isArray(t)
          ? null
          : babelHelpers.extends({}, t);
      } catch (e) {
        return null;
      }
    }
    function b(e) {
      return typeof e == "string" && e.length > 0 ? e : null;
    }
    ((l.isA2UIBloksWidget = u),
      (l.readA2UITitle = c),
      (l.readA2UIComponentType = d),
      (l.readA2UIFallbackText = m),
      (l.isA2UIElementSupported = p),
      (l.readA2UIAxonComponentType = _),
      (l.getA2uiNativeBubbleChatKind = f),
      (l.readA2uiUnsupportedComponentType = g),
      (l.readA2uiTextFallback = h));
  },
  98,
);
