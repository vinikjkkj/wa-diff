__d(
  "WAWebSubgroupSuggestionPacers",
  ["WAWebGroupAdminRequestPacer", "WAWebSubgroupSuggestionsActionJob"],
  function (t, n, r, o, a, i, l) {
    var e = 5e3,
      s = 2,
      u = 6,
      c = 6,
      d = o("WAWebGroupAdminRequestPacer").createRequestPacer(s, e),
      m = o("WAWebGroupAdminRequestPacer").createRequestPacer(u, e),
      p = o("WAWebGroupAdminRequestPacer").createRequestPacer(c, e);
    function _(e) {
      return e ===
        o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction.APPROVE
        ? d
        : e ===
            o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
              .REJECT
          ? m
          : e ===
              o("WAWebSubgroupSuggestionsActionJob").SubgroupSuggestionAction
                .CANCEL
            ? p
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    ((l.approveSuggestionPacer = d),
      (l.rejectSuggestionPacer = m),
      (l.cancelSuggestionPacer = p),
      (l.getSubgroupSuggestionPacer = _));
  },
  98,
);
