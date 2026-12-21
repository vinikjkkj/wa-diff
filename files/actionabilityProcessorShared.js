__d(
  "actionabilityProcessorShared",
  [
    "fbt",
    "FBLogger",
    "MAIBAToolCallStatus",
    "XFBMAIBAToolCallStatusUtils.facebook",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      if (e == null) return null;
      var n = e.trimStart();
      if (!n.startsWith("{") && !n.startsWith("[")) return null;
      try {
        return JSON.parse(e);
      } catch (e) {
        return (
          r("FBLogger")("axp_maiba_foundations_ux").warn(
            "actionability: failed to parse %s: %s",
            t,
            e instanceof Error ? e.message : String(e),
          ),
          null
        );
      }
    }
    function u(t) {
      return e(t.tool_call_args, "tool_call_args");
    }
    function c(t) {
      return e(t.tool_result, "tool_result");
    }
    function d(e) {
      return typeof e == "string" ? e : null;
    }
    function m(e) {
      var t;
      return (t = e.tool_call_id) != null ? t : "";
    }
    function p(e) {
      var t;
      return (t = o("XFBMAIBAToolCallStatusUtils.facebook").toJSEnum(
        e.tool_status,
      )) != null
        ? t
        : "COMPLETED";
    }
    function _(e) {
      return e === "CAMPAIGN_GROUP"
        ? s._(/*BTDS*/ "")
        : e === "CAMPAIGN"
          ? s._(/*BTDS*/ "")
          : e === "ADGROUP"
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    function f(e) {
      return e === "CAMPAIGN_GROUP"
        ? s._(/*BTDS*/ "")
        : e === "CAMPAIGN"
          ? s._(/*BTDS*/ "")
          : e === "ADGROUP"
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    function g(e) {
      return e === "CAMPAIGN_GROUP"
        ? s._(/*BTDS*/ "")
        : e === "CAMPAIGN"
          ? s._(/*BTDS*/ "")
          : e === "ADGROUP"
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "");
    }
    ((l.MAIBAToolCallStatus = r("MAIBAToolCallStatus")),
      (l.parseArgs = u),
      (l.parseResult = c),
      (l.asString = d),
      (l.keyOf = m),
      (l.statusOf = p),
      (l.getAdObjectLevelLabel = _),
      (l.getAdObjectLevelLabelCapitalized = f),
      (l.getAdObjectLevelLabelPlural = g));
  },
  226,
);
