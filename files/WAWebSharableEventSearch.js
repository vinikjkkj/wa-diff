__d(
  "WAWebSharableEventSearch",
  ["WAWebL10NAccentFold", "WAWebSharableEventPeople"],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      o("WAWebSharableEventPeople").SharableEventNameSource.Contact,
      o("WAWebSharableEventPeople").SharableEventNameSource.PushName,
    ]);
    function s(e, t, n) {
      var r = o("WAWebL10NAccentFold").accentFold(t.trim());
      return r === ""
        ? e
        : e.filter(function (e) {
            var t = n == null ? void 0 : n(e);
            return (
              c(e).some(function (e) {
                return o("WAWebL10NAccentFold").accentFold(e).includes(r);
              }) || u(t, r)
            );
          });
    }
    function u(e, t) {
      return e != null && o("WAWebL10NAccentFold").accentFold(e).includes(t);
    }
    function c(t) {
      var n = [t.name];
      t.locationName != null && n.push(t.locationName);
      var r = o("WAWebSharableEventPeople").getSharableEventHostName(
        t.creatorLid,
      );
      return (e.has(r.source) && n.push(String(r.name)), n);
    }
    l.filterSharableEventsBySearch = s;
  },
  98,
);
