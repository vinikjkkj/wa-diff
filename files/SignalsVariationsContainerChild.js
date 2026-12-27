__d(
  "SignalsVariationsContainerChild",
  [
    "invariant",
    "FluxContainerSubscriptions",
    "SignalsVariationsContext",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = e.Component;
    function d(e) {
      var t;
      return (
        (t = (function (t) {
          function n(e, n) {
            var o;
            return (
              (o = t.call(this, e, n) || this),
              (o.state = {
                selectedName: o.$1().variationsStore.getSelectedName(),
              }),
              (o.context = null),
              (o.$2 = new (r("FluxContainerSubscriptions"))(
                o.constructor.name,
              )),
              (n != null && n.variationsStore) || s(0, 6102),
              o
            );
          }
          babelHelpers.inheritsLoose(n, t);
          var o = n.prototype;
          return (
            (o.componentDidMount = function () {
              var e = this;
              (this.$2.setStores([this.$1().variationsStore]),
                this.$2.addListener(function () {
                  e.setState({
                    selectedName: e.$1().variationsStore.getSelectedName(),
                  });
                }));
            }),
            (o.componentWillUnmount = function () {
              this.$2.reset();
            }),
            (o.$1 = function () {
              var e = this.context;
              return (e != null || s(0, 125145), e);
            }),
            (o.render = function () {
              return u.jsx(
                e,
                babelHelpers.extends(
                  {
                    onSelect: this.$1().onVariationChange,
                    selectedName: this.state.selectedName,
                  },
                  this.props,
                  { children: this.props.children },
                ),
              );
            }),
            n
          );
        })(c)),
        (t.contextType = r("SignalsVariationsContext")),
        t
      );
    }
    l.default = d;
  },
  98,
);
