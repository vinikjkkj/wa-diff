__d(
  "WAWebContactsAndGroupsSamplePolls",
  ["WAWebContactsAndGroupsSampleData", "WAWebEventEmitter"],
  function (t, n, r, o, a, i, l) {
    var e = new Set(),
      s = new (r("WAWebEventEmitter"))(),
      u = new Map(),
      c = null;
    function d(t) {
      var n;
      return (n = p().get(t)) != null ? n : e;
    }
    function m(e, t) {
      (p().set(e, t),
        s.trigger("change"),
        o("WAWebContactsAndGroupsSampleData").showSampleDataToast());
    }
    function p() {
      var e = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (c !== e && ((u = new Map()), (c = e)), u);
    }
    ((l.samplePollVotes = s),
      (l.getSamplePollVote = d),
      (l.voteOnSamplePoll = m));
  },
  98,
);
