__d(
  "WAWebCustomerManagerUiQplStore",
  [],
  function (t, n, r, o, a, i) {
    var e = new EventTarget(),
      l = {
        bundleMounted: !1,
        context: null,
        epoch: 0,
        filter: null,
        open: null,
        originalEntryPoint: null,
        search: null,
        view: null,
      },
      s = 0;
    function u() {
      return s;
    }
    function c() {
      ((s += 1), e.dispatchEvent(new Event("change")));
    }
    function d(e) {
      (l.open === e && (l.open = null),
        l.filter === e && (l.filter = null),
        l.view === e && (l.view = null),
        l.search === e && (l.search = null),
        c());
    }
    function m(e, t, n, r, o) {
      (d(e), e.attempt.end(t, n, r, void 0, o));
    }
    ((i.customerManagerUiQplEvents = e),
      (i.customerManagerUiQplState = l),
      (i.customerManagerUiQplRevision = u),
      (i.notifyCustomerManagerUiQplChanged = c),
      (i.forgetCustomerManagerUiQplRecord = d),
      (i.finishCustomerManagerUiQplRecord = m));
  },
  66,
);
