var Qa = Object.defineProperty;
var ei = (t, e, n) => e in t ? Qa(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var R = (t, e, n) => ei(t, typeof e != "symbol" ? e + "" : e, n);
var mn, k, A1, Me, gr, F1, R1, L1, ar, Mn, Dn, M1, pt = {}, D1 = [], ti = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, pn = Array.isArray;
function Pe(t, e) {
  for (var n in e) t[n] = e[n];
  return t;
}
function ir(t) {
  t && t.parentNode && t.parentNode.removeChild(t);
}
function N(t, e, n) {
  var r, a, i, o = {};
  for (i in e) i == "key" ? r = e[i] : i == "ref" ? a = e[i] : o[i] = e[i];
  if (arguments.length > 2 && (o.children = arguments.length > 3 ? mn.call(arguments, 2) : n), typeof t == "function" && t.defaultProps != null) for (i in t.defaultProps) o[i] === void 0 && (o[i] = t.defaultProps[i]);
  return Kt(t, o, r, a, null);
}
function Kt(t, e, n, r, a) {
  var i = { type: t, props: e, key: n, ref: r, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: a ?? ++A1, __i: -1, __u: 0 };
  return a == null && k.vnode != null && k.vnode(i), i;
}
function He(t) {
  return t.children;
}
function be(t, e) {
  this.props = t, this.context = e;
}
function rt(t, e) {
  if (e == null) return t.__ ? rt(t.__, t.__i + 1) : null;
  for (var n; e < t.__k.length; e++) if ((n = t.__k[e]) != null && n.__e != null) return n.__e;
  return typeof t.type == "function" ? rt(t) : null;
}
function U1(t) {
  var e, n;
  if ((t = t.__) != null && t.__c != null) {
    for (t.__e = t.__c.base = null, e = 0; e < t.__k.length; e++) if ((n = t.__k[e]) != null && n.__e != null) {
      t.__e = t.__c.base = n.__e;
      break;
    }
    return U1(t);
  }
}
function Un(t) {
  (!t.__d && (t.__d = !0) && Me.push(t) && !tn.__r++ || gr !== k.debounceRendering) && ((gr = k.debounceRendering) || F1)(tn);
}
function tn() {
  for (var t, e, n, r, a, i, o, d = 1; Me.length; ) Me.length > d && Me.sort(R1), t = Me.shift(), d = Me.length, t.__d && (n = void 0, a = (r = (e = t).__v).__e, i = [], o = [], e.__P && ((n = Pe({}, r)).__v = r.__v + 1, k.vnode && k.vnode(n), or(e.__P, n, r, e.__n, e.__P.namespaceURI, 32 & r.__u ? [a] : null, i, a ?? rt(r), !!(32 & r.__u), o), n.__v = r.__v, n.__.__k[n.__i] = n, j1(i, n, o), n.__e != a && U1(n)));
  tn.__r = 0;
}
function H1(t, e, n, r, a, i, o, d, s, l, c) {
  var u, $, h, v, w, p, C = r && r.__k || D1, g = e.length;
  for (s = ni(n, e, C, s, g), u = 0; u < g; u++) (h = n.__k[u]) != null && ($ = h.__i === -1 ? pt : C[h.__i] || pt, h.__i = u, p = or(t, h, $, a, i, o, d, s, l, c), v = h.__e, h.ref && $.ref != h.ref && ($.ref && dr($.ref, null, h), c.push(h.ref, h.__c || v, h)), w == null && v != null && (w = v), 4 & h.__u || $.__k === h.__k ? s = V1(h, s, t) : typeof h.type == "function" && p !== void 0 ? s = p : v && (s = v.nextSibling), h.__u &= -7);
  return n.__e = w, s;
}
function ni(t, e, n, r, a) {
  var i, o, d, s, l, c = n.length, u = c, $ = 0;
  for (t.__k = new Array(a), i = 0; i < a; i++) (o = e[i]) != null && typeof o != "boolean" && typeof o != "function" ? (s = i + $, (o = t.__k[i] = typeof o == "string" || typeof o == "number" || typeof o == "bigint" || o.constructor == String ? Kt(null, o, null, null, null) : pn(o) ? Kt(He, { children: o }, null, null, null) : o.constructor === void 0 && o.__b > 0 ? Kt(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : o).__ = t, o.__b = t.__b + 1, d = null, (l = o.__i = ri(o, n, s, u)) !== -1 && (u--, (d = n[l]) && (d.__u |= 2)), d == null || d.__v === null ? (l == -1 && $--, typeof o.type != "function" && (o.__u |= 4)) : l != s && (l == s - 1 ? $-- : l == s + 1 ? $++ : (l > s ? $-- : $++, o.__u |= 4))) : t.__k[i] = null;
  if (u) for (i = 0; i < c; i++) (d = n[i]) != null && (2 & d.__u) == 0 && (d.__e == r && (r = rt(d)), Z1(d, d));
  return r;
}
function V1(t, e, n) {
  var r, a;
  if (typeof t.type == "function") {
    for (r = t.__k, a = 0; r && a < r.length; a++) r[a] && (r[a].__ = t, e = V1(r[a], e, n));
    return e;
  }
  t.__e != e && (e && t.type && !n.contains(e) && (e = rt(t)), n.insertBefore(t.__e, e || null), e = t.__e);
  do
    e = e && e.nextSibling;
  while (e != null && e.nodeType == 8);
  return e;
}
function nn(t, e) {
  return e = e || [], t == null || typeof t == "boolean" || (pn(t) ? t.some(function(n) {
    nn(n, e);
  }) : e.push(t)), e;
}
function ri(t, e, n, r) {
  var a, i, o = t.key, d = t.type, s = e[n];
  if (s === null || s && o == s.key && d === s.type && (2 & s.__u) == 0) return n;
  if (r > (s != null && (2 & s.__u) == 0 ? 1 : 0)) for (a = n - 1, i = n + 1; a >= 0 || i < e.length; ) {
    if (a >= 0) {
      if ((s = e[a]) && (2 & s.__u) == 0 && o == s.key && d === s.type) return a;
      a--;
    }
    if (i < e.length) {
      if ((s = e[i]) && (2 & s.__u) == 0 && o == s.key && d === s.type) return i;
      i++;
    }
  }
  return -1;
}
function vr(t, e, n) {
  e[0] == "-" ? t.setProperty(e, n ?? "") : t[e] = n == null ? "" : typeof n != "number" || ti.test(e) ? n : n + "px";
}
function jt(t, e, n, r, a) {
  var i;
  e: if (e == "style") if (typeof n == "string") t.style.cssText = n;
  else {
    if (typeof r == "string" && (t.style.cssText = r = ""), r) for (e in r) n && e in n || vr(t.style, e, "");
    if (n) for (e in n) r && n[e] === r[e] || vr(t.style, e, n[e]);
  }
  else if (e[0] == "o" && e[1] == "n") i = e != (e = e.replace(L1, "$1")), e = e.toLowerCase() in t || e == "onFocusOut" || e == "onFocusIn" ? e.toLowerCase().slice(2) : e.slice(2), t.l || (t.l = {}), t.l[e + i] = n, n ? r ? n.u = r.u : (n.u = ar, t.addEventListener(e, i ? Dn : Mn, i)) : t.removeEventListener(e, i ? Dn : Mn, i);
  else {
    if (a == "http://www.w3.org/2000/svg") e = e.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
    else if (e != "width" && e != "height" && e != "href" && e != "list" && e != "form" && e != "tabIndex" && e != "download" && e != "rowSpan" && e != "colSpan" && e != "role" && e != "popover" && e in t) try {
      t[e] = n ?? "";
      break e;
    } catch {
    }
    typeof n == "function" || (n == null || n === !1 && e[4] != "-" ? t.removeAttribute(e) : t.setAttribute(e, e == "popover" && n == 1 ? "" : n));
  }
}
function yr(t) {
  return function(e) {
    if (this.l) {
      var n = this.l[e.type + t];
      if (e.t == null) e.t = ar++;
      else if (e.t < n.u) return;
      return n(k.event ? k.event(e) : e);
    }
  };
}
function or(t, e, n, r, a, i, o, d, s, l) {
  var c, u, $, h, v, w, p, C, g, L, H, X, $e, Ae, xe, Ut, Fe, dt, J = e.type;
  if (e.constructor !== void 0) return null;
  128 & n.__u && (s = !!(32 & n.__u), i = [d = e.__e = n.__e]), (c = k.__b) && c(e);
  e: if (typeof J == "function") try {
    if (C = e.props, g = "prototype" in J && J.prototype.render, L = (c = J.contextType) && r[c.__c], H = c ? L ? L.props.value : c.__ : r, n.__c ? p = (u = e.__c = n.__c).__ = u.__E : (g ? e.__c = u = new J(C, H) : (e.__c = u = new be(C, H), u.constructor = J, u.render = ii), L && L.sub(u), u.props = C, u.state || (u.state = {}), u.context = H, u.__n = r, $ = u.__d = !0, u.__h = [], u._sb = []), g && u.__s == null && (u.__s = u.state), g && J.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = Pe({}, u.__s)), Pe(u.__s, J.getDerivedStateFromProps(C, u.__s))), h = u.props, v = u.state, u.__v = e, $) g && J.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), g && u.componentDidMount != null && u.__h.push(u.componentDidMount);
    else {
      if (g && J.getDerivedStateFromProps == null && C !== h && u.componentWillReceiveProps != null && u.componentWillReceiveProps(C, H), !u.__e && (u.shouldComponentUpdate != null && u.shouldComponentUpdate(C, u.__s, H) === !1 || e.__v == n.__v)) {
        for (e.__v != n.__v && (u.props = C, u.state = u.__s, u.__d = !1), e.__e = n.__e, e.__k = n.__k, e.__k.some(function(Re) {
          Re && (Re.__ = e);
        }), X = 0; X < u._sb.length; X++) u.__h.push(u._sb[X]);
        u._sb = [], u.__h.length && o.push(u);
        break e;
      }
      u.componentWillUpdate != null && u.componentWillUpdate(C, u.__s, H), g && u.componentDidUpdate != null && u.__h.push(function() {
        u.componentDidUpdate(h, v, w);
      });
    }
    if (u.context = H, u.props = C, u.__P = t, u.__e = !1, $e = k.__r, Ae = 0, g) {
      for (u.state = u.__s, u.__d = !1, $e && $e(e), c = u.render(u.props, u.state, u.context), xe = 0; xe < u._sb.length; xe++) u.__h.push(u._sb[xe]);
      u._sb = [];
    } else do
      u.__d = !1, $e && $e(e), c = u.render(u.props, u.state, u.context), u.state = u.__s;
    while (u.__d && ++Ae < 25);
    u.state = u.__s, u.getChildContext != null && (r = Pe(Pe({}, r), u.getChildContext())), g && !$ && u.getSnapshotBeforeUpdate != null && (w = u.getSnapshotBeforeUpdate(h, v)), Fe = (Ut = c != null && c.type === He && c.key == null) ? c.props.children : c, Ut && (c.props.children = null), d = H1(t, pn(Fe) ? Fe : [Fe], e, n, r, a, i, o, d, s, l), u.base = e.__e, e.__u &= -161, u.__h.length && o.push(u), p && (u.__E = u.__ = null);
  } catch (Re) {
    if (e.__v = null, s || i != null) if (Re.then) {
      for (e.__u |= s ? 160 : 128; d && d.nodeType == 8 && d.nextSibling; ) d = d.nextSibling;
      i[i.indexOf(d)] = null, e.__e = d;
    } else for (dt = i.length; dt--; ) ir(i[dt]);
    else e.__e = n.__e, e.__k = n.__k;
    k.__e(Re, e, n);
  }
  else i == null && e.__v == n.__v ? (e.__k = n.__k, e.__e = n.__e) : d = e.__e = ai(n.__e, e, n, r, a, i, o, s, l);
  return (c = k.diffed) && c(e), 128 & e.__u ? void 0 : d;
}
function j1(t, e, n) {
  for (var r = 0; r < n.length; r++) dr(n[r], n[++r], n[++r]);
  k.__c && k.__c(e, t), t.some(function(a) {
    try {
      t = a.__h, a.__h = [], t.some(function(i) {
        i.call(a);
      });
    } catch (i) {
      k.__e(i, a.__v);
    }
  });
}
function ai(t, e, n, r, a, i, o, d, s) {
  var l, c, u, $, h, v, w, p = n.props, C = e.props, g = e.type;
  if (g == "svg" ? a = "http://www.w3.org/2000/svg" : g == "math" ? a = "http://www.w3.org/1998/Math/MathML" : a || (a = "http://www.w3.org/1999/xhtml"), i != null) {
    for (l = 0; l < i.length; l++) if ((h = i[l]) && "setAttribute" in h == !!g && (g ? h.localName == g : h.nodeType == 3)) {
      t = h, i[l] = null;
      break;
    }
  }
  if (t == null) {
    if (g == null) return document.createTextNode(C);
    t = document.createElementNS(a, g, C.is && C), d && (k.__m && k.__m(e, i), d = !1), i = null;
  }
  if (g === null) p === C || d && t.data === C || (t.data = C);
  else {
    if (i = i && mn.call(t.childNodes), p = n.props || pt, !d && i != null) for (p = {}, l = 0; l < t.attributes.length; l++) p[(h = t.attributes[l]).name] = h.value;
    for (l in p) if (h = p[l], l != "children") {
      if (l == "dangerouslySetInnerHTML") u = h;
      else if (!(l in C)) {
        if (l == "value" && "defaultValue" in C || l == "checked" && "defaultChecked" in C) continue;
        jt(t, l, null, h, a);
      }
    }
    for (l in C) h = C[l], l == "children" ? $ = h : l == "dangerouslySetInnerHTML" ? c = h : l == "value" ? v = h : l == "checked" ? w = h : d && typeof h != "function" || p[l] === h || jt(t, l, h, p[l], a);
    if (c) d || u && (c.__html === u.__html || c.__html === t.innerHTML) || (t.innerHTML = c.__html), e.__k = [];
    else if (u && (t.innerHTML = ""), H1(e.type === "template" ? t.content : t, pn($) ? $ : [$], e, n, r, g == "foreignObject" ? "http://www.w3.org/1999/xhtml" : a, i, o, i ? i[0] : n.__k && rt(n, 0), d, s), i != null) for (l = i.length; l--; ) ir(i[l]);
    d || (l = "value", g == "progress" && v == null ? t.removeAttribute("value") : v !== void 0 && (v !== t[l] || g == "progress" && !v || g == "option" && v !== p[l]) && jt(t, l, v, p[l], a), l = "checked", w !== void 0 && w !== t[l] && jt(t, l, w, p[l], a));
  }
  return t;
}
function dr(t, e, n) {
  try {
    if (typeof t == "function") {
      var r = typeof t.__u == "function";
      r && t.__u(), r && e == null || (t.__u = t(e));
    } else t.current = e;
  } catch (a) {
    k.__e(a, n);
  }
}
function Z1(t, e, n) {
  var r, a;
  if (k.unmount && k.unmount(t), (r = t.ref) && (r.current && r.current !== t.__e || dr(r, null, e)), (r = t.__c) != null) {
    if (r.componentWillUnmount) try {
      r.componentWillUnmount();
    } catch (i) {
      k.__e(i, e);
    }
    r.base = r.__P = null;
  }
  if (r = t.__k) for (a = 0; a < r.length; a++) r[a] && Z1(r[a], e, n || typeof t.type != "function");
  n || ir(t.__e), t.__c = t.__ = t.__e = void 0;
}
function ii(t, e, n) {
  return this.constructor(t, n);
}
function Hn(t, e, n) {
  var r, a, i, o;
  e == document && (e = document.documentElement), k.__ && k.__(t, e), a = (r = typeof n == "function") ? null : n && n.__k || e.__k, i = [], o = [], or(e, t = (!r && n || e).__k = N(He, null, [t]), a || pt, pt, e.namespaceURI, !r && n ? [n] : a ? null : e.firstChild ? mn.call(e.childNodes) : null, i, !r && n ? n : a ? a.__e : e.firstChild, r, o), j1(i, t, o);
}
function oi(t) {
  function e(n) {
    var r, a;
    return this.getChildContext || (r = /* @__PURE__ */ new Set(), (a = {})[e.__c] = this, this.getChildContext = function() {
      return a;
    }, this.componentWillUnmount = function() {
      r = null;
    }, this.shouldComponentUpdate = function(i) {
      this.props.value !== i.value && r.forEach(function(o) {
        o.__e = !0, Un(o);
      });
    }, this.sub = function(i) {
      r.add(i);
      var o = i.componentWillUnmount;
      i.componentWillUnmount = function() {
        r && r.delete(i), o && o.call(i);
      };
    }), n.children;
  }
  return e.__c = "__cC" + M1++, e.__ = t, e.Provider = e.__l = (e.Consumer = function(n, r) {
    return n.children(r);
  }).contextType = e, e;
}
mn = D1.slice, k = { __e: function(t, e, n, r) {
  for (var a, i, o; e = e.__; ) if ((a = e.__c) && !a.__) try {
    if ((i = a.constructor) && i.getDerivedStateFromError != null && (a.setState(i.getDerivedStateFromError(t)), o = a.__d), a.componentDidCatch != null && (a.componentDidCatch(t, r || {}), o = a.__d), o) return a.__E = a;
  } catch (d) {
    t = d;
  }
  throw t;
} }, A1 = 0, be.prototype.setState = function(t, e) {
  var n;
  n = this.__s != null && this.__s !== this.state ? this.__s : this.__s = Pe({}, this.state), typeof t == "function" && (t = t(Pe({}, n), this.props)), t && Pe(n, t), t != null && this.__v && (e && this._sb.push(e), Un(this));
}, be.prototype.forceUpdate = function(t) {
  this.__v && (this.__e = !0, t && this.__h.push(t), Un(this));
}, be.prototype.render = He, Me = [], F1 = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, R1 = function(t, e) {
  return t.__v.__b - e.__v.__b;
}, tn.__r = 0, L1 = /(PointerCapture)$|Capture$/i, ar = 0, Mn = yr(!1), Dn = yr(!0), M1 = 0;
var di = function(t) {
  return t.replace(/-([a-z])/gi, function(e, n) {
    return n.toUpperCase();
  });
}, si = function() {
  return document.currentScript || function() {
    var t = document.getElementsByTagName("script");
    return t[t.length - 1];
  }();
}, li = function(t, e) {
  e === void 0 && (e = {});
  var n = t.attributes, r = Object.assign({}, e);
  return Object.keys(n).forEach(function(a) {
    if (n.hasOwnProperty(a)) {
      var i = n[a].name;
      if (!i || typeof i != "string")
        return !1;
      var o = i.split(/(data-props?-)/).pop() || "";
      if (o = di(o), i !== o) {
        var d = n[a].nodeValue;
        r[o] = d;
      }
    }
  }), [].forEach.call(t.getElementsByTagName("script"), function(a) {
    var i = {};
    if (a.hasAttribute("type")) {
      if (a.getAttribute("type") !== "text/props" && a.getAttribute("type") !== "application/json")
        return;
      try {
        i = JSON.parse(a.innerHTML);
      } catch (o) {
        throw new Error(o);
      }
      Object.assign(r, i);
    }
  }), r;
}, ui = function(t) {
  var e = t.attributes, n = null;
  return Object.keys(e).forEach(function(r) {
    if (e.hasOwnProperty(r)) {
      var a = e[r].name;
      a === "data-mount-in" && (n = e[r].nodeValue);
    }
  }), n;
}, Cr = function(t) {
  var e = t.selector, n = t.inline, r = t.clientSpecified, a = [], i = si();
  if (n === !0) {
    var o = i.parentNode;
    a.push(o);
  }
  return r === !0 && !e && (e = ui(i)), e && [].forEach.call(document.querySelectorAll(e), function(d) {
    a.push(d);
  }), a;
}, ci = function(t, e, n, r, a) {
  e.forEach(function(i) {
    var o = i;
    if (!o._habitat) {
      o._habitat = !0;
      var d = li(i, a) || a;
      return r && (o.innerHTML = ""), Hn(N(t, d), o, n);
    }
  });
}, fi = function(t) {
  var e = t, n = null, r = function(a) {
    a === void 0 && (a = {});
    var i = a.selector;
    i === void 0 && (i = null);
    var o = a.inline;
    o === void 0 && (o = !1);
    var d = a.clean;
    d === void 0 && (d = !1);
    var s = a.clientSpecified;
    s === void 0 && (s = !1);
    var l = a.defaultProps;
    l === void 0 && (l = {});
    var c = Cr({
      selector: i,
      inline: o,
      clientSpecified: s
    }), u = function() {
      if (c.length > 0) {
        var $ = Cr({
          selector: i,
          inline: o,
          clientSpecified: s
        });
        return ci(e, $, n, d, l);
      }
    };
    u(), document.addEventListener("DOMContentLoaded", u), document.addEventListener("load", u);
  };
  return { render: r };
}, hi = 0;
function f(t, e, n, r, a, i) {
  e || (e = {});
  var o, d, s = e;
  if ("ref" in s) for (d in s = {}, e) d == "ref" ? o = e[d] : s[d] = e[d];
  var l = { type: t, props: s, key: n, ref: o, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --hi, __i: -1, __u: 0, __source: a, __self: i };
  if (typeof t == "function" && (o = t.defaultProps)) for (d in o) s[d] === void 0 && (s[d] = o[d]);
  return k.vnode && k.vnode(l), l;
}
const B1 = oi(null), I = "workspace-form", At = `data-${I}-invalid`;
var Ve, M, xn, br, _t = 0, z1 = [], V = k, Nr = V.__b, wr = V.__r, xr = V.diffed, Er = V.__c, Pr = V.unmount, Sr = V.__;
function Ft(t, e) {
  V.__h && V.__h(M, t, _t || e), _t = 0;
  var n = M.__H || (M.__H = { __: [], __h: [] });
  return t >= n.__.length && n.__.push({}), n.__[t];
}
function j(t) {
  return _t = 1, G1(q1, t);
}
function G1(t, e, n) {
  var r = Ft(Ve++, 2);
  if (r.t = t, !r.__c && (r.__ = [n ? n(e) : q1(void 0, e), function(d) {
    var s = r.__N ? r.__N[0] : r.__[0], l = r.t(s, d);
    s !== l && (r.__N = [l, r.__[1]], r.__c.setState({}));
  }], r.__c = M, !M.__f)) {
    var a = function(d, s, l) {
      if (!r.__c.__H) return !0;
      var c = r.__c.__H.__.filter(function($) {
        return !!$.__c;
      });
      if (c.every(function($) {
        return !$.__N;
      })) return !i || i.call(this, d, s, l);
      var u = r.__c.props !== d;
      return c.forEach(function($) {
        if ($.__N) {
          var h = $.__[0];
          $.__ = $.__N, $.__N = void 0, h !== $.__[0] && (u = !0);
        }
      }), i && i.call(this, d, s, l) || u;
    };
    M.__f = !0;
    var i = M.shouldComponentUpdate, o = M.componentWillUpdate;
    M.componentWillUpdate = function(d, s, l) {
      if (this.__e) {
        var c = i;
        i = void 0, a(d, s, l), i = c;
      }
      o && o.call(this, d, s, l);
    }, M.shouldComponentUpdate = a;
  }
  return r.__N || r.__;
}
function ee(t, e) {
  var n = Ft(Ve++, 3);
  !V.__s && W1(n.__H, e) && (n.__ = t, n.u = e, M.__H.__h.push(n));
}
function sr(t) {
  return _t = 5, Ge(function() {
    return { current: t };
  }, []);
}
function Ge(t, e) {
  var n = Ft(Ve++, 7);
  return W1(n.__H, e) && (n.__ = t(), n.__H = e, n.__h = t), n.__;
}
function te(t, e) {
  return _t = 8, Ge(function() {
    return t;
  }, e);
}
function $i(t) {
  var e = M.context[t.__c], n = Ft(Ve++, 9);
  return n.c = t, e ? (n.__ == null && (n.__ = !0, e.sub(M)), e.props.value) : t.__;
}
function Rt() {
  var t = Ft(Ve++, 11);
  if (!t.__) {
    for (var e = M.__v; e !== null && !e.__m && e.__ !== null; ) e = e.__;
    var n = e.__m || (e.__m = [0, 0]);
    t.__ = "P" + n[0] + "-" + n[1]++;
  }
  return t.__;
}
function mi() {
  for (var t; t = z1.shift(); ) if (t.__P && t.__H) try {
    t.__H.__h.forEach(Xt), t.__H.__h.forEach(Vn), t.__H.__h = [];
  } catch (e) {
    t.__H.__h = [], V.__e(e, t.__v);
  }
}
V.__b = function(t) {
  M = null, Nr && Nr(t);
}, V.__ = function(t, e) {
  t && e.__k && e.__k.__m && (t.__m = e.__k.__m), Sr && Sr(t, e);
}, V.__r = function(t) {
  wr && wr(t), Ve = 0;
  var e = (M = t.__c).__H;
  e && (xn === M ? (e.__h = [], M.__h = [], e.__.forEach(function(n) {
    n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
  })) : (e.__h.forEach(Xt), e.__h.forEach(Vn), e.__h = [], Ve = 0)), xn = M;
}, V.diffed = function(t) {
  xr && xr(t);
  var e = t.__c;
  e && e.__H && (e.__H.__h.length && (z1.push(e) !== 1 && br === V.requestAnimationFrame || ((br = V.requestAnimationFrame) || pi)(mi)), e.__H.__.forEach(function(n) {
    n.u && (n.__H = n.u), n.u = void 0;
  })), xn = M = null;
}, V.__c = function(t, e) {
  e.some(function(n) {
    try {
      n.__h.forEach(Xt), n.__h = n.__h.filter(function(r) {
        return !r.__ || Vn(r);
      });
    } catch (r) {
      e.some(function(a) {
        a.__h && (a.__h = []);
      }), e = [], V.__e(r, n.__v);
    }
  }), Er && Er(t, e);
}, V.unmount = function(t) {
  Pr && Pr(t);
  var e, n = t.__c;
  n && n.__H && (n.__H.__.forEach(function(r) {
    try {
      Xt(r);
    } catch (a) {
      e = a;
    }
  }), n.__H = void 0, e && V.__e(e, n.__v));
};
var Tr = typeof requestAnimationFrame == "function";
function pi(t) {
  var e, n = function() {
    clearTimeout(r), Tr && cancelAnimationFrame(e), setTimeout(t);
  }, r = setTimeout(n, 100);
  Tr && (e = requestAnimationFrame(n));
}
function Xt(t) {
  var e = M, n = t.__c;
  typeof n == "function" && (t.__c = void 0, n()), M = e;
}
function Vn(t) {
  var e = M;
  t.__c = t.__(), M = e;
}
function W1(t, e) {
  return !t || t.length !== e.length || e.some(function(n, r) {
    return n !== t[r];
  });
}
function q1(t, e) {
  return typeof e == "function" ? e(t) : e;
}
const _i = () => {
  const t = $i(B1);
  if (!t)
    throw new Error(`${I}: useFormContext must be used within a FormContext`);
  return t;
};
var Ye = /* @__PURE__ */ ((t) => (t.VIEW = "VIEW", t.START = "START", t.FIELD = "FIELD", t.SUBMIT = "SUBMIT", t))(Ye || {}), B = /* @__PURE__ */ ((t) => (t.UTM_SOURCE = "utm_source", t.UTM_MEDIUM = "utm_medium", t.UTM_CAMPAIGN = "utm_campaign", t.UTM_TERM = "utm_term", t.UTM_CONTENT = "utm_content", t.GA_CLIENT_ID = "client_id", t.GA_SESSION_ID = "session_id", t.GA_PAGE_PATH = "page_path", t.GA_PAGE_TITLE = "page_title", t.GA_EVENT_CATEGORY = "event_category", t.GA_EVENT_ACTION = "event_action", t.GA_EVENT_LABEL = "event_label", t.GA_SCREEN_RESOLUTION = "screen_resolution", t.GA_USER_AGENT = "user_agent", t.GA_LANGUAGE = "language", t.REFERRER = "referrer", t.YM_USER_ID = "ym_uid", t.YM_SESSION_ID = "ym_sid", t.YM_REFERRER = "ym_referrer", t.YM_DEVICE = "ym_device", t.YM_GEO = "ym_geo", t.YM_BROWSER = "ym_browser", t.YM_OS = "ym_os", t.FB_CAMPAIGN_ID = "fb_campaign_id", t.FB_ADSET_ID = "fb_adset_id", t.FB_AD_ID = "fb_ad_id", t.FB_REFERRAL_URL = "fb_referral_url", t.FB_EVENT_TYPE = "fb_event_type", t.FB_USER_ID = "fb_user_id", t))(B || {}), Z = /* @__PURE__ */ ((t) => (t.TEXT = "text", t.DATE = "date", t.LINK = "link", t.FILE = "file", t.PHONE = "phone", t.EMAIL = "email", t.VALUE = "value", t.SELECT = "select", t.SWITCH = "switch", t.NUMBER = "number", t.FORMULA = "formula", t.MULTITEXT = "multitext", t.MULTISELECT = "multiselect", t.PARTICIPANTS = "participants", t.COLORED_SELECT = "colored_select", t.COLORED_MULTISELECT = "colored_multiselect", t))(Z || {}), Y1 = /* @__PURE__ */ ((t) => (t.INPUT = "input", t.TEXTAREA = "textarea", t))(Y1 || {}), je = /* @__PURE__ */ ((t) => (t.NONE = "none", t.ROUNDED = "rounded", t))(je || {}), K = /* @__PURE__ */ ((t) => (t.SMALL = "small", t.MEDIUM = "medium", t.LARGE = "large", t))(K || {}), ut = /* @__PURE__ */ ((t) => (t.BUILT_IN = "built_in", t.MODAL = "modal", t))(ut || {}), A = /* @__PURE__ */ ((t) => (t.ENTITY_NAME = "entity_name", t.ENTITY_FIELD = "entity_field", t.FILE = "file", t.DELIMITER = "delimiter", t.SCHEDULE = "schedule", t.SCHEDULE_PERFORMER = "schedule_performer", t.SCHEDULE_DATE = "schedule_date", t.SCHEDULE_TIME = "schedule_time", t))(A || {});
/*! js-cookie v3.0.5 | MIT */
function Zt(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e];
    for (var r in n)
      t[r] = n[r];
  }
  return t;
}
var gi = {
  read: function(t) {
    return t[0] === '"' && (t = t.slice(1, -1)), t.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
  },
  write: function(t) {
    return encodeURIComponent(t).replace(
      /%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g,
      decodeURIComponent
    );
  }
};
function jn(t, e) {
  function n(a, i, o) {
    if (!(typeof document > "u")) {
      o = Zt({}, e, o), typeof o.expires == "number" && (o.expires = new Date(Date.now() + o.expires * 864e5)), o.expires && (o.expires = o.expires.toUTCString()), a = encodeURIComponent(a).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
      var d = "";
      for (var s in o)
        o[s] && (d += "; " + s, o[s] !== !0 && (d += "=" + o[s].split(";")[0]));
      return document.cookie = a + "=" + t.write(i, a) + d;
    }
  }
  function r(a) {
    if (!(typeof document > "u" || arguments.length && !a)) {
      for (var i = document.cookie ? document.cookie.split("; ") : [], o = {}, d = 0; d < i.length; d++) {
        var s = i[d].split("="), l = s.slice(1).join("=");
        try {
          var c = decodeURIComponent(s[0]);
          if (o[c] = t.read(l, c), a === c)
            break;
        } catch {
        }
      }
      return a ? o[a] : o;
    }
  }
  return Object.create(
    {
      set: n,
      get: r,
      remove: function(a, i) {
        n(
          a,
          "",
          Zt({}, i, {
            expires: -1
          })
        );
      },
      withAttributes: function(a) {
        return jn(this.converter, Zt({}, this.attributes, a));
      },
      withConverter: function(a) {
        return jn(Zt({}, this.converter, a), this.attributes);
      }
    },
    {
      attributes: { value: Object.freeze(e) },
      converter: { value: Object.freeze(t) }
    }
  );
}
var vi = jn(gi, { path: "/" });
class Se {
}
R(Se, "gaCookie", "_ga"), R(Se, "ymCookie", "_ym_uid"), R(Se, "get", (e) => vi.get(e));
class De {
  /**
   * Gets Google Analytics client ID. It is stored in specific cookie
   * that has several parts divided by dots. Client ID is the second and third parts combined.
   */
  static getGAUserId() {
    const e = Se.get(Se.gaCookie);
    if (e) {
      const n = e.split(".");
      if (n.length > 2)
        return `${n[2]}.${n[3]}`;
    }
    return null;
  }
  static getYMUserId() {
    const e = Se.get(Se.ymCookie);
    return e || null;
  }
  static sendFormViewEvent(e) {
    const n = this.getEventCode({ formCode: e, event: Ye.VIEW });
    this.sendAnalyticsEvent(n);
  }
  static sendFormStartEvent(e) {
    const n = this.getEventCode({ formCode: e, event: Ye.START });
    this.sendAnalyticsEvent(n);
  }
  static sendFormFieldEvent({ formCode: e, fieldId: n }) {
    const r = this.getEventCode({ formCode: e, event: Ye.FIELD, fieldId: n });
    this.sendAnalyticsEvent(r);
  }
  static sendFormSubmitEvent(e) {
    const n = this.getEventCode({ formCode: e, event: Ye.SUBMIT });
    this.sendAnalyticsEvent(n);
  }
  /**
   * Generates event code that will be provided to analytics. Consists of prefix, form code, event type,
   * and optional fieldId.
   * @param formCode Unique form code
   * @param event Event type
   * @param fieldId Optional field ID, should be provided if event type is FIELD.
   */
  static getEventCode({
    formCode: e,
    event: n,
    fieldId: r
  }) {
    const a = `${this._eventPrefix}_${e}_${n}`;
    return n === Ye.FIELD ? r ? `${a}_${r}` : (console.warn(
      `${I}: Attempted to get event code for field completion without fieldId`
    ), a) : a;
  }
  static sendAnalyticsEvent(e) {
    this.sendGoogleAnalyticsEvent(e), this.sendYandexAnalyticsEvent(e);
  }
  /**
   * Sends event to Google Analytics. Supports three approaches of using GA.
   * In the most basic case, just pushes event to dataLayer along with clientID.
   * If dataLayer is not supported, calls gtag() or older ga() function on global window object.
   */
  static sendGoogleAnalyticsEvent(e) {
    const n = this.getGAUserId();
    n && (window.dataLayer && typeof window.dataLayer.push == "function" ? window.dataLayer.push({
      event: e,
      user_id: n
    }) : typeof window.gtag == "function" && window.gtag("event", e));
  }
  /**
   * Sends event to Yandex.Metrika. First, it gets Yandex counter ids, which are stored
   * in global window object. Then, it calls global window ym() function for each counter.
   */
  static sendYandexAnalyticsEvent(e) {
    var n;
    if (typeof window.Ya == "object" && ((n = window.Ya._metrika) != null && n.counters) && window.ym && typeof window.ym == "function") {
      const r = window.Ya._metrika.counters, a = Object.keys(r);
      a.length > 0 && e && a.forEach((i) => {
        var d;
        const o = parseInt(i, 10);
        isNaN(o) || (d = window.ym) == null || d.call(window, o, "reachGoal", e);
      });
    }
  }
}
R(De, "_eventPrefix", "WORKSPACE_FORM");
class K1 {
}
R(K1, "getBorderRadiusValue", (e) => {
  switch (e) {
    case je.ROUNDED:
      return "0.5rem";
    case je.NONE:
      return 0;
    default:
      return 0;
  }
});
class X1 {
}
R(X1, "getBorderRadiusValue", (e) => {
  switch (e) {
    case je.ROUNDED:
      return "0.5rem";
    case je.NONE:
      return 0;
    default:
      return 0;
  }
});
class rn {
}
R(rn, "getFieldFontSizeValue", (e) => {
  switch (e) {
    case K.SMALL:
      return "0.75rem";
    case K.MEDIUM:
      return "1rem";
    case K.LARGE:
      return "1.25rem";
    default:
      return "1rem";
  }
}), R(rn, "getLabelFontSizeValue", (e) => {
  switch (e) {
    case K.SMALL:
      return "0.75rem";
    case K.MEDIUM:
      return "0.875rem";
    case K.LARGE:
      return "1rem";
    default:
      return "0.75rem";
  }
});
class J1 {
}
R(J1, "getFontSizeValue", (e) => {
  switch (e) {
    case K.SMALL:
      return "1.25rem";
    case K.MEDIUM:
      return "1.5rem";
    case K.LARGE:
      return "2rem";
    default:
      return "1.5rem";
  }
});
class Qe {
}
R(Qe, "getBorderRadiusValue", (e) => {
  switch (e) {
    case je.ROUNDED:
      return "1rem";
    case je.NONE:
      return 0;
    default:
      return 0;
  }
}), R(Qe, "getMaxWidthValue", ({
  maxWidthEnabled: e,
  maxWidth: n
}) => !e || !n ? "var(--workspace-form-form-layout-default-max-width)" : n), R(Qe, "getMaxHeightValue", ({
  maxHeightEnabled: e,
  maxHeight: n
}) => !e || !n ? "var(--workspace-form-form-layout-default-max-height)" : n);
class yi {
  static getBackgroundColorValue({
    // backgroundColor will arrive as HEX string
    backgroundColor: e,
    opacity: n
  }) {
    return n === 0 ? "transparent" : n === 1 ? e : `${e}${(n * 100).toString(16)}`;
  }
}
class Bt {
  static toPath({
    template: e,
    params: n
  }) {
    return e.replace(/:(\w+)/g, (r, a) => n[a]);
  }
}
const Ci = () => {
  const t = [], e = new URLSearchParams(window.location.search), n = [
    B.UTM_SOURCE,
    B.UTM_MEDIUM,
    B.UTM_CAMPAIGN,
    B.UTM_TERM,
    B.UTM_CONTENT
  ];
  n.forEach((d) => {
    const s = e.get(d);
    s && t.push({ code: d, value: s });
  }), t.length || n.forEach((d) => {
    const s = Se.get(d);
    s && t.push({ code: d, value: s });
  });
  const r = De.getGAUserId();
  r && t.push({ code: B.GA_CLIENT_ID, value: r }), [
    { code: B.GA_PAGE_PATH, value: window.location.pathname },
    { code: B.GA_PAGE_TITLE, value: document.title },
    {
      code: B.GA_SCREEN_RESOLUTION,
      value: `${window.screen.width}x${window.screen.height}`
    },
    { code: B.GA_USER_AGENT, value: navigator.userAgent },
    { code: B.GA_LANGUAGE, value: navigator.language },
    { code: B.REFERRER, value: document.referrer }
  ].forEach(({ code: d, value: s }) => t.push({ code: d, value: s }));
  const i = De.getYMUserId();
  return i && t.push({ code: B.YM_USER_ID, value: i }), [
    B.FB_CAMPAIGN_ID,
    B.FB_ADSET_ID,
    B.FB_AD_ID,
    B.FB_REFERRAL_URL
  ].forEach((d) => {
    const s = e.get(d);
    s && t.push({ code: d, value: s });
  }), t;
};
function bi(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var En = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var kr;
function Ni() {
  return kr || (kr = 1, function(t) {
    (function() {
      var e = {}.hasOwnProperty;
      function n() {
        for (var i = "", o = 0; o < arguments.length; o++) {
          var d = arguments[o];
          d && (i = a(i, r(d)));
        }
        return i;
      }
      function r(i) {
        if (typeof i == "string" || typeof i == "number")
          return i;
        if (typeof i != "object")
          return "";
        if (Array.isArray(i))
          return n.apply(null, i);
        if (i.toString !== Object.prototype.toString && !i.toString.toString().includes("[native code]"))
          return i.toString();
        var o = "";
        for (var d in i)
          e.call(i, d) && i[d] && (o = a(o, d));
        return o;
      }
      function a(i, o) {
        return o ? i ? i + " " + o : i + o : i;
      }
      t.exports ? (n.default = n, t.exports = n) : window.classNames = n;
    })();
  }(En)), En.exports;
}
var wi = Ni();
const P = /* @__PURE__ */ bi(wi);
class xi {
  constructor() {
    R(this, "baseUrl", null);
    R(this, "setBaseUrl", (e) => {
      this.baseUrl = e;
    });
    R(this, "get", async (e) => {
      if (!this.baseUrl) throw new Error("baseUrl is not set, failed to GET");
      return await (await fetch(`${this.baseUrl}${e}`)).json();
    });
    R(this, "post", async ({
      url: e,
      body: n,
      params: r
    }) => {
      if (!this.baseUrl) throw new Error("baseUrl is not set, failed to POST");
      const a = new URLSearchParams(r).toString(), i = a.length > 0 ? `?${a}` : "";
      return await (await fetch(`${this.baseUrl}${e}${i}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(n)
      })).json();
    });
    R(this, "postFormData", async ({ url: e, body: n }) => {
      if (!this.baseUrl) throw new Error("baseUrl is not set, failed to POST");
      return await (await fetch(`${this.baseUrl}${e}`, {
        method: "POST",
        body: n
      })).json();
    });
  }
}
const ct = new xi(), T = ({
  componentName: t,
  blockName: e
}) => `${I}__${t}--${e}`, Ei = (t) => {
  switch (t) {
    case Z.TEXT:
      return "text";
    case Z.LINK:
      return "url";
    case Z.PHONE:
      return "tel";
    case Z.EMAIL:
      return "email";
    case Z.VALUE:
    case Z.NUMBER:
      return "number";
    default:
      return "text";
  }
}, Pi = [
  A.SCHEDULE,
  A.SCHEDULE_PERFORMER,
  A.SCHEDULE_DATE,
  A.SCHEDULE_TIME
], Si = (t) => {
  const e = /* @__PURE__ */ new Date(), n = new Date(e.getFullYear(), e.getMonth(), 1);
  n.setHours(0, 0, 0, 0);
  const r = new Date(e.getFullYear(), e.getMonth() + 1, 0);
  return r.setHours(23, 59, 59, 999), t.fields.slice().sort((a, i) => a.sortOrder - i.sortOrder).map((a) => ({
    id: a.id,
    value: null,
    type: a.type,
    isValid: !0,
    siteFormFieldId: a.id,
    settings: a.settings ?? null,
    min: a.type === A.SCHEDULE_DATE ? n.toISOString() : void 0,
    max: a.type === A.SCHEDULE_DATE ? r.toISOString() : void 0,
    isRequired: Pi.includes(a.type) ? !0 : a.isRequired ?? null,
    label: a.type === A.DELIMITER ? null : a.label,
    placeholder: a.type === A.DELIMITER ? null : a.placeholder,
    disabled: [
      A.SCHEDULE_PERFORMER,
      A.SCHEDULE_DATE,
      A.SCHEDULE_TIME
    ].includes(a.type)
  }));
}, Ti = (t) => t.replace(/\s/g, ""), Q1 = { version: 4, country_calling_codes: { 1: ["US", "AG", "AI", "AS", "BB", "BM", "BS", "CA", "DM", "DO", "GD", "GU", "JM", "KN", "KY", "LC", "MP", "MS", "PR", "SX", "TC", "TT", "VC", "VG", "VI"], 7: ["RU", "KZ"], 20: ["EG"], 27: ["ZA"], 30: ["GR"], 31: ["NL"], 32: ["BE"], 33: ["FR"], 34: ["ES"], 36: ["HU"], 39: ["IT", "VA"], 40: ["RO"], 41: ["CH"], 43: ["AT"], 44: ["GB", "GG", "IM", "JE"], 45: ["DK"], 46: ["SE"], 47: ["NO", "SJ"], 48: ["PL"], 49: ["DE"], 51: ["PE"], 52: ["MX"], 53: ["CU"], 54: ["AR"], 55: ["BR"], 56: ["CL"], 57: ["CO"], 58: ["VE"], 60: ["MY"], 61: ["AU", "CC", "CX"], 62: ["ID"], 63: ["PH"], 64: ["NZ"], 65: ["SG"], 66: ["TH"], 81: ["JP"], 82: ["KR"], 84: ["VN"], 86: ["CN"], 90: ["TR"], 91: ["IN"], 92: ["PK"], 93: ["AF"], 94: ["LK"], 95: ["MM"], 98: ["IR"], 211: ["SS"], 212: ["MA", "EH"], 213: ["DZ"], 216: ["TN"], 218: ["LY"], 220: ["GM"], 221: ["SN"], 222: ["MR"], 223: ["ML"], 224: ["GN"], 225: ["CI"], 226: ["BF"], 227: ["NE"], 228: ["TG"], 229: ["BJ"], 230: ["MU"], 231: ["LR"], 232: ["SL"], 233: ["GH"], 234: ["NG"], 235: ["TD"], 236: ["CF"], 237: ["CM"], 238: ["CV"], 239: ["ST"], 240: ["GQ"], 241: ["GA"], 242: ["CG"], 243: ["CD"], 244: ["AO"], 245: ["GW"], 246: ["IO"], 247: ["AC"], 248: ["SC"], 249: ["SD"], 250: ["RW"], 251: ["ET"], 252: ["SO"], 253: ["DJ"], 254: ["KE"], 255: ["TZ"], 256: ["UG"], 257: ["BI"], 258: ["MZ"], 260: ["ZM"], 261: ["MG"], 262: ["RE", "YT"], 263: ["ZW"], 264: ["NA"], 265: ["MW"], 266: ["LS"], 267: ["BW"], 268: ["SZ"], 269: ["KM"], 290: ["SH", "TA"], 291: ["ER"], 297: ["AW"], 298: ["FO"], 299: ["GL"], 350: ["GI"], 351: ["PT"], 352: ["LU"], 353: ["IE"], 354: ["IS"], 355: ["AL"], 356: ["MT"], 357: ["CY"], 358: ["FI", "AX"], 359: ["BG"], 370: ["LT"], 371: ["LV"], 372: ["EE"], 373: ["MD"], 374: ["AM"], 375: ["BY"], 376: ["AD"], 377: ["MC"], 378: ["SM"], 380: ["UA"], 381: ["RS"], 382: ["ME"], 383: ["XK"], 385: ["HR"], 386: ["SI"], 387: ["BA"], 389: ["MK"], 420: ["CZ"], 421: ["SK"], 423: ["LI"], 500: ["FK"], 501: ["BZ"], 502: ["GT"], 503: ["SV"], 504: ["HN"], 505: ["NI"], 506: ["CR"], 507: ["PA"], 508: ["PM"], 509: ["HT"], 590: ["GP", "BL", "MF"], 591: ["BO"], 592: ["GY"], 593: ["EC"], 594: ["GF"], 595: ["PY"], 596: ["MQ"], 597: ["SR"], 598: ["UY"], 599: ["CW", "BQ"], 670: ["TL"], 672: ["NF"], 673: ["BN"], 674: ["NR"], 675: ["PG"], 676: ["TO"], 677: ["SB"], 678: ["VU"], 679: ["FJ"], 680: ["PW"], 681: ["WF"], 682: ["CK"], 683: ["NU"], 685: ["WS"], 686: ["KI"], 687: ["NC"], 688: ["TV"], 689: ["PF"], 690: ["TK"], 691: ["FM"], 692: ["MH"], 850: ["KP"], 852: ["HK"], 853: ["MO"], 855: ["KH"], 856: ["LA"], 880: ["BD"], 886: ["TW"], 960: ["MV"], 961: ["LB"], 962: ["JO"], 963: ["SY"], 964: ["IQ"], 965: ["KW"], 966: ["SA"], 967: ["YE"], 968: ["OM"], 970: ["PS"], 971: ["AE"], 972: ["IL"], 973: ["BH"], 974: ["QA"], 975: ["BT"], 976: ["MN"], 977: ["NP"], 992: ["TJ"], 993: ["TM"], 994: ["AZ"], 995: ["GE"], 996: ["KG"], 998: ["UZ"] }, countries: { AC: ["247", "00", "(?:[01589]\\d|[46])\\d{4}", [5, 6]], AD: ["376", "00", "(?:1|6\\d)\\d{7}|[135-9]\\d{5}", [6, 8, 9], [["(\\d{3})(\\d{3})", "$1 $2", ["[135-9]"]], ["(\\d{4})(\\d{4})", "$1 $2", ["1"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["6"]]]], AE: ["971", "00", "(?:[4-7]\\d|9[0-689])\\d{7}|800\\d{2,9}|[2-4679]\\d{7}", [5, 6, 7, 8, 9, 10, 11, 12], [["(\\d{3})(\\d{2,9})", "$1 $2", ["60|8"]], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["[236]|[479][2-8]"], "0$1"], ["(\\d{3})(\\d)(\\d{5})", "$1 $2 $3", ["[479]"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["5"], "0$1"]], "0"], AF: ["93", "00", "[2-7]\\d{8}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[2-7]"], "0$1"]], "0"], AG: ["1", "011", "(?:268|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([457]\\d{6})$|1", "268$1", 0, "268"], AI: ["1", "011", "(?:264|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([2457]\\d{6})$|1", "264$1", 0, "264"], AL: ["355", "00", "(?:700\\d\\d|900)\\d{3}|8\\d{5,7}|(?:[2-5]|6\\d)\\d{7}", [6, 7, 8, 9], [["(\\d{3})(\\d{3,4})", "$1 $2", ["80|9"], "0$1"], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["4[2-6]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2358][2-5]|4"], "0$1"], ["(\\d{3})(\\d{5})", "$1 $2", ["[23578]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["6"], "0$1"]], "0"], AM: ["374", "00", "(?:[1-489]\\d|55|60|77)\\d{6}", [8], [["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["[89]0"], "0 $1"], ["(\\d{3})(\\d{5})", "$1 $2", ["2|3[12]"], "(0$1)"], ["(\\d{2})(\\d{6})", "$1 $2", ["1|47"], "(0$1)"], ["(\\d{2})(\\d{6})", "$1 $2", ["[3-9]"], "0$1"]], "0"], AO: ["244", "00", "[29]\\d{8}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[29]"]]]], AR: ["54", "00", "(?:11|[89]\\d\\d)\\d{8}|[2368]\\d{9}", [10, 11], [["(\\d{4})(\\d{2})(\\d{4})", "$1 $2-$3", ["2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9])", "2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8]))|2(?:2[24-9]|3[1-59]|47)", "2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5[56][46]|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]", "2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|58|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|54(?:4|5[13-7]|6[89])|86[3-6]))|2(?:2[24-9]|3[1-59]|47)|38(?:[58][78]|7[378])|3(?:454|85[56])[46]|3(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"], "0$1", 1], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2-$3", ["1"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1-$2-$3", ["[68]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2-$3", ["[23]"], "0$1", 1], ["(\\d)(\\d{4})(\\d{2})(\\d{4})", "$2 15-$3-$4", ["9(?:2[2-469]|3[3-578])", "9(?:2(?:2[024-9]|3[0-59]|47|6[245]|9[02-8])|3(?:3[28]|4[03-9]|5[2-46-8]|7[1-578]|8[2-9]))", "9(?:2(?:[23]02|6(?:[25]|4[6-8])|9(?:[02356]|4[02568]|72|8[23]))|3(?:3[28]|4(?:[04679]|3[5-8]|5[4-68]|8[2379])|5(?:[2467]|3[237]|8[2-5])|7[1-578]|8(?:[2469]|3[2578]|5[4-8]|7[36-8]|8[5-8])))|92(?:2[24-9]|3[1-59]|47)", "9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3[78]|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8[23])|7[1-578]|8(?:[2469]|3[278]|5(?:[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4[35][56]|58[45]|8(?:[38]5|54|76))[4-6]", "9(?:2(?:[23]02|6(?:[25]|4(?:64|[78]))|9(?:[02356]|4(?:[0268]|5[2-6])|72|8[23]))|3(?:3[28]|4(?:[04679]|3(?:5(?:4[0-25689]|[56])|[78])|5(?:4[46]|8)|8[2379])|5(?:[2467]|3[237]|8(?:[23]|4(?:[45]|60)|5(?:4[0-39]|5|64)))|7[1-578]|8(?:[2469]|3[278]|5(?:4(?:4|5[13-7]|6[89])|[56][46]|[78])|7[378]|8(?:6[3-6]|[78]))))|92(?:2[24-9]|3[1-59]|47)|93(?:4(?:36|5[56])|8(?:[38]5|76))[4-6]"], "0$1", 0, "$1 $2 $3-$4"], ["(\\d)(\\d{2})(\\d{4})(\\d{4})", "$2 15-$3-$4", ["91"], "0$1", 0, "$1 $2 $3-$4"], ["(\\d{3})(\\d{3})(\\d{5})", "$1-$2-$3", ["8"], "0$1"], ["(\\d)(\\d{3})(\\d{3})(\\d{4})", "$2 15-$3-$4", ["9"], "0$1", 0, "$1 $2 $3-$4"]], "0", 0, "0?(?:(11|2(?:2(?:02?|[13]|2[13-79]|4[1-6]|5[2457]|6[124-8]|7[1-4]|8[13-6]|9[1267])|3(?:02?|1[467]|2[03-6]|3[13-8]|[49][2-6]|5[2-8]|[67])|4(?:7[3-578]|9)|6(?:[0136]|2[24-6]|4[6-8]?|5[15-8])|80|9(?:0[1-3]|[19]|2\\d|3[1-6]|4[02568]?|5[2-4]|6[2-46]|72?|8[23]?))|3(?:3(?:2[79]|6|8[2578])|4(?:0[0-24-9]|[12]|3[5-8]?|4[24-7]|5[4-68]?|6[02-9]|7[126]|8[2379]?|9[1-36-8])|5(?:1|2[1245]|3[237]?|4[1-46-9]|6[2-4]|7[1-6]|8[2-5]?)|6[24]|7(?:[069]|1[1568]|2[15]|3[145]|4[13]|5[14-8]|7[2-57]|8[126])|8(?:[01]|2[15-7]|3[2578]?|4[13-6]|5[4-8]?|6[1-357-9]|7[36-8]?|8[5-8]?|9[124])))15)?", "9$1"], AS: ["1", "011", "(?:[58]\\d\\d|684|900)\\d{7}", [10], 0, "1", 0, "([267]\\d{6})$|1", "684$1", 0, "684"], AT: ["43", "00", "1\\d{3,12}|2\\d{6,12}|43(?:(?:0\\d|5[02-9])\\d{3,9}|2\\d{4,5}|[3467]\\d{4}|8\\d{4,6}|9\\d{4,7})|5\\d{4,12}|8\\d{7,12}|9\\d{8,12}|(?:[367]\\d|4[0-24-9])\\d{4,11}", [4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [["(\\d)(\\d{3,12})", "$1 $2", ["1(?:11|[2-9])"], "0$1"], ["(\\d{3})(\\d{2})", "$1 $2", ["517"], "0$1"], ["(\\d{2})(\\d{3,5})", "$1 $2", ["5[079]"], "0$1"], ["(\\d{3})(\\d{3,10})", "$1 $2", ["(?:31|4)6|51|6(?:5[0-3579]|[6-9])|7(?:20|32|8)|[89]"], "0$1"], ["(\\d{4})(\\d{3,9})", "$1 $2", ["[2-467]|5[2-6]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["5"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4,7})", "$1 $2 $3", ["5"], "0$1"]], "0"], AU: ["61", "001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011", "1(?:[0-79]\\d{7}(?:\\d(?:\\d{2})?)?|8[0-24-9]\\d{7})|[2-478]\\d{8}|1\\d{4,7}", [5, 6, 7, 8, 9, 10, 12], [["(\\d{2})(\\d{3,4})", "$1 $2", ["16"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2,4})", "$1 $2 $3", ["16"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["14|4"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["[2378]"], "(0$1)"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1(?:30|[89])"]]], "0", 0, "(183[12])|0", 0, 0, 0, [["(?:(?:(?:2(?:[0-26-9]\\d|3[0-8]|4[02-9]|5[0135-9])|7(?:[013-57-9]\\d|2[0-8]))\\d|3(?:(?:[0-3589]\\d|6[1-9]|7[0-35-9])\\d|4(?:[0-578]\\d|90)))\\d\\d|8(?:51(?:0(?:0[03-9]|[12479]\\d|3[2-9]|5[0-8]|6[1-9]|8[0-7])|1(?:[0235689]\\d|1[0-69]|4[0-589]|7[0-47-9])|2(?:0[0-79]|[18][13579]|2[14-9]|3[0-46-9]|[4-6]\\d|7[89]|9[0-4])|3\\d\\d)|(?:6[0-8]|[78]\\d)\\d{3}|9(?:[02-9]\\d{3}|1(?:(?:[0-58]\\d|6[0135-9])\\d|7(?:0[0-24-9]|[1-9]\\d)|9(?:[0-46-9]\\d|5[0-79])))))\\d{3}", [9]], ["4(?:79[01]|83[0-389]|94[0-4])\\d{5}|4(?:[0-36]\\d|4[047-9]|5[0-25-9]|7[02-8]|8[0-24-9]|9[0-37-9])\\d{6}", [9]], ["180(?:0\\d{3}|2)\\d{3}", [7, 10]], ["190[0-26]\\d{6}", [10]], 0, 0, 0, ["163\\d{2,6}", [5, 6, 7, 8, 9]], ["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]], ["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [6, 8, 10, 12]]], "0011"], AW: ["297", "00", "(?:[25-79]\\d\\d|800)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[25-9]"]]]], AX: ["358", "00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))", "2\\d{4,9}|35\\d{4,5}|(?:60\\d\\d|800)\\d{4,6}|7\\d{5,11}|(?:[14]\\d|3[0-46-9]|50)\\d{4,8}", [5, 6, 7, 8, 9, 10, 11, 12], 0, "0", 0, 0, 0, 0, "18", 0, "00"], AZ: ["994", "00", "365\\d{6}|(?:[124579]\\d|60|88)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["90"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["1[28]|2|365|46", "1[28]|2|365[45]|46", "1[28]|2|365(?:4|5[02])|46"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[13-9]"], "0$1"]], "0"], BA: ["387", "00", "6\\d{8}|(?:[35689]\\d|49|70)\\d{6}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["6[1-3]|[7-9]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2-$3", ["[3-5]|6[56]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3 $4", ["6"], "0$1"]], "0"], BB: ["1", "011", "(?:246|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([2-9]\\d{6})$|1", "246$1", 0, "246"], BD: ["880", "00", "[1-469]\\d{9}|8[0-79]\\d{7,8}|[2-79]\\d{8}|[2-9]\\d{7}|[3-9]\\d{6}|[57-9]\\d{5}", [6, 7, 8, 9, 10], [["(\\d{2})(\\d{4,6})", "$1-$2", ["31[5-8]|[459]1"], "0$1"], ["(\\d{3})(\\d{3,7})", "$1-$2", ["3(?:[67]|8[013-9])|4(?:6[168]|7|[89][18])|5(?:6[128]|9)|6(?:[15]|28|4[14])|7[2-589]|8(?:0[014-9]|[12])|9[358]|(?:3[2-5]|4[235]|5[2-578]|6[0389]|76|8[3-7]|9[24])1|(?:44|66)[01346-9]"], "0$1"], ["(\\d{4})(\\d{3,6})", "$1-$2", ["[13-9]|2[23]"], "0$1"], ["(\\d)(\\d{7,8})", "$1-$2", ["2"], "0$1"]], "0"], BE: ["32", "00", "4\\d{8}|[1-9]\\d{7}", [8, 9], [["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["(?:80|9)0"], "0$1"], ["(\\d)(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[239]|4[23]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[15-8]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["4"], "0$1"]], "0"], BF: ["226", "00", "[025-7]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[025-7]"]]]], BG: ["359", "00", "00800\\d{7}|[2-7]\\d{6,7}|[89]\\d{6,8}|2\\d{5}", [6, 7, 8, 9, 12], [["(\\d)(\\d)(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["2"], "0$1"], ["(\\d{3})(\\d{4})", "$1 $2", ["43[1-6]|70[1-9]"], "0$1"], ["(\\d)(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2,3})", "$1 $2 $3", ["[356]|4[124-7]|7[1-9]|8[1-6]|9[1-7]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["(?:70|8)0"], "0$1"], ["(\\d{3})(\\d{3})(\\d{2})", "$1 $2 $3", ["43[1-7]|7"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[48]|9[08]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["9"], "0$1"]], "0"], BH: ["973", "00", "[136-9]\\d{7}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[13679]|8[02-4679]"]]]], BI: ["257", "00", "(?:[267]\\d|31)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2367]"]]]], BJ: ["229", "00", "(?:01\\d|[24-689])\\d{7}", [8, 10], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[24-689]"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["0"]]]], BL: ["590", "00", "(?:590\\d|7090)\\d{5}|(?:69|80|9\\d)\\d{7}", [9], 0, "0", 0, 0, 0, 0, 0, [["590(?:2[7-9]|3[3-7]|5[12]|87)\\d{4}"], ["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5])|4(?:0[89]|1[2-6]|9\\d)|6(?:1[016-9]|5[0-4]|[67]\\d))|7090[0-4])\\d{4}"], ["80[0-5]\\d{6}"], 0, 0, 0, 0, 0, ["9(?:(?:39[5-7]|76[018])\\d|475[0-5])\\d{4}"]]], BM: ["1", "011", "(?:441|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([2-9]\\d{6})$|1", "441$1", 0, "441"], BN: ["673", "00", "[2-578]\\d{6}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-578]"]]]], BO: ["591", "00(?:1\\d)?", "8001\\d{5}|(?:[2-467]\\d|50)\\d{6}", [8, 9], [["(\\d)(\\d{7})", "$1 $2", ["[235]|4[46]"]], ["(\\d{8})", "$1", ["[67]"]], ["(\\d{3})(\\d{2})(\\d{4})", "$1 $2 $3", ["8"]]], "0", 0, "0(1\\d)?"], BQ: ["599", "00", "(?:[34]1|7\\d)\\d{5}", [7], 0, 0, 0, 0, 0, 0, "[347]"], BR: ["55", "00(?:1[245]|2[1-35]|31|4[13]|[56]5|99)", "(?:[1-46-9]\\d\\d|5(?:[0-46-9]\\d|5[0-46-9]))\\d{8}|[1-9]\\d{9}|[3589]\\d{8}|[34]\\d{7}", [8, 9, 10, 11], [["(\\d{4})(\\d{4})", "$1-$2", ["300|4(?:0[02]|37)", "4(?:02|37)0|[34]00"]], ["(\\d{3})(\\d{2,3})(\\d{4})", "$1 $2 $3", ["(?:[358]|90)0"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2-$3", ["(?:[14689][1-9]|2[12478]|3[1-578]|5[13-5]|7[13-579])[2-57]"], "($1)"], ["(\\d{2})(\\d{5})(\\d{4})", "$1 $2-$3", ["[16][1-9]|[2-57-9]"], "($1)"]], "0", 0, "(?:0|90)(?:(1[245]|2[1-35]|31|4[13]|[56]5|99)(\\d{10,11}))?", "$2"], BS: ["1", "011", "(?:242|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([3-8]\\d{6})$|1", "242$1", 0, "242"], BT: ["975", "00", "[17]\\d{7}|[2-8]\\d{6}", [7, 8], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-68]|7[246]"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["1[67]|7"]]]], BW: ["267", "00", "(?:0800|(?:[37]|800)\\d)\\d{6}|(?:[2-6]\\d|90)\\d{5}", [7, 8, 10], [["(\\d{2})(\\d{5})", "$1 $2", ["90"]], ["(\\d{3})(\\d{4})", "$1 $2", ["[24-6]|3[15-9]"]], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[37]"]], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["0"]], ["(\\d{3})(\\d{4})(\\d{3})", "$1 $2 $3", ["8"]]]], BY: ["375", "810", "(?:[12]\\d|33|44|902)\\d{7}|8(?:0[0-79]\\d{5,7}|[1-7]\\d{9})|8(?:1[0-489]|[5-79]\\d)\\d{7}|8[1-79]\\d{6,7}|8[0-79]\\d{5}|8\\d{5}", [6, 7, 8, 9, 10, 11], [["(\\d{3})(\\d{3})", "$1 $2", ["800"], "8 $1"], ["(\\d{3})(\\d{2})(\\d{2,4})", "$1 $2 $3", ["800"], "8 $1"], ["(\\d{4})(\\d{2})(\\d{3})", "$1 $2-$3", ["1(?:5[169]|6[3-5]|7[179])|2(?:1[35]|2[34]|3[3-5])", "1(?:5[169]|6(?:3[1-3]|4|5[125])|7(?:1[3-9]|7[0-24-6]|9[2-7]))|2(?:1[35]|2[34]|3[3-5])"], "8 0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["1(?:[56]|7[467])|2[1-3]"], "8 0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["[1-4]"], "8 0$1"], ["(\\d{3})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["[89]"], "8 $1"]], "8", 0, "0|80?", 0, 0, 0, 0, "8~10"], BZ: ["501", "00", "(?:0800\\d|[2-8])\\d{6}", [7, 11], [["(\\d{3})(\\d{4})", "$1-$2", ["[2-8]"]], ["(\\d)(\\d{3})(\\d{4})(\\d{3})", "$1-$2-$3-$4", ["0"]]]], CA: ["1", "011", "[2-9]\\d{9}|3\\d{6}", [7, 10], 0, "1", 0, 0, 0, 0, 0, [["(?:2(?:04|[23]6|[48]9|50|63)|3(?:06|43|54|6[578]|82)|4(?:03|1[68]|[26]8|3[178]|50|74)|5(?:06|1[49]|48|79|8[147])|6(?:04|[18]3|39|47|72)|7(?:0[59]|42|53|78|8[02])|8(?:[06]7|19|25|7[39])|9(?:0[25]|42))[2-9]\\d{6}", [10]], ["", [10]], ["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}", [10]], ["900[2-9]\\d{6}", [10]], ["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|(?:5(?:2[125-9]|33|44|66|77|88)|6(?:22|33))[2-9]\\d{6}", [10]], 0, ["310\\d{4}", [7]], 0, ["600[2-9]\\d{6}", [10]]]], CC: ["61", "001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011", "1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}", [6, 7, 8, 9, 10, 12], 0, "0", 0, "([59]\\d{7})$|0", "8$1", 0, 0, [["8(?:51(?:0(?:02|31|60|89)|1(?:18|76)|223)|91(?:0(?:1[0-2]|29)|1(?:[28]2|50|79)|2(?:10|64)|3(?:[06]8|22)|4[29]8|62\\d|70[23]|959))\\d{3}", [9]], ["4(?:79[01]|83[0-389]|94[0-4])\\d{5}|4(?:[0-36]\\d|4[047-9]|5[0-25-9]|7[02-8]|8[0-24-9]|9[0-37-9])\\d{6}", [9]], ["180(?:0\\d{3}|2)\\d{3}", [7, 10]], ["190[0-26]\\d{6}", [10]], 0, 0, 0, 0, ["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]], ["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [6, 8, 10, 12]]], "0011"], CD: ["243", "00", "(?:(?:[189]|5\\d)\\d|2)\\d{7}|[1-68]\\d{6}", [7, 8, 9, 10], [["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["88"], "0$1"], ["(\\d{2})(\\d{5})", "$1 $2", ["[1-6]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[89]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["5"], "0$1"]], "0"], CF: ["236", "00", "(?:[27]\\d{3}|8776)\\d{4}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[278]"]]]], CG: ["242", "00", "222\\d{6}|(?:0\\d|80)\\d{7}", [9], [["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["8"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[02]"]]]], CH: ["41", "00", "8\\d{11}|[2-9]\\d{8}", [9, 12], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8[047]|90"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-79]|81"], "0$1"], ["(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["8"], "0$1"]], "0"], CI: ["225", "00", "[02]\\d{9}", [10], [["(\\d{2})(\\d{2})(\\d)(\\d{5})", "$1 $2 $3 $4", ["2"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3 $4", ["0"]]]], CK: ["682", "00", "[2-578]\\d{4}", [5], [["(\\d{2})(\\d{3})", "$1 $2", ["[2-578]"]]]], CL: ["56", "(?:0|1(?:1[0-69]|2[02-5]|5[13-58]|69|7[0167]|8[018]))0", "12300\\d{6}|6\\d{9,10}|[2-9]\\d{8}", [9, 10, 11], [["(\\d{5})(\\d{4})", "$1 $2", ["219", "2196"], "($1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["44"]], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["2[1-36]"], "($1)"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["9[2-9]"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["3[2-5]|[47]|5[1-3578]|6[13-57]|8(?:0[1-9]|[1-9])"], "($1)"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["60|8"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"]], ["(\\d{3})(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3 $4", ["60"]]]], CM: ["237", "00", "[26]\\d{8}|88\\d{6,7}", [8, 9], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["88"]], ["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["[26]|88"]]]], CN: ["86", "00|1(?:[12]\\d|79)\\d\\d00", "(?:(?:1[03-689]|2\\d)\\d\\d|6)\\d{8}|1\\d{10}|[126]\\d{6}(?:\\d(?:\\d{2})?)?|86\\d{5,6}|(?:[3-579]\\d|8[0-57-9])\\d{5,9}", [7, 8, 9, 10, 11, 12], [["(\\d{2})(\\d{5,6})", "$1 $2", ["(?:10|2[0-57-9])[19]|3(?:[157]|35|49|9[1-68])|4(?:1[124-9]|2[179]|6[47-9]|7|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80)|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:07|1[236-8]|2[5-7]|[37]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3|4[13]|5[1-5]|7[0-79]|9[0-35-9])|(?:4[35]|59|85)[1-9]", "(?:10|2[0-57-9])(?:1[02]|9[56])|8078|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))1", "10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|80781|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))12", "10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|807812|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))123", "10(?:1(?:0|23)|9[56])|2[0-57-9](?:1(?:00|23)|9[56])|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:1[124-9]|2[179]|[35][1-9]|6[47-9]|7\\d|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:078|1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|3\\d|4[13]|5[1-5]|7[0-79]|9[0-35-9]))123"], "0$1"], ["(\\d{3})(\\d{5,6})", "$1 $2", ["3(?:[157]|35|49|9[1-68])|4(?:[17]|2[179]|6[47-9]|8[23])|5(?:[1357]|2[37]|4[36]|6[1-46]|80)|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]|4[13]|5[1-5])|(?:4[35]|59|85)[1-9]", "(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[1-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))[19]", "85[23](?:10|95)|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:10|9[56])", "85[23](?:100|95)|(?:3(?:[157]\\d|35|49|9[1-68])|4(?:[17]\\d|2[179]|[35][1-9]|6[47-9]|8[23])|5(?:[1357]\\d|2[37]|4[36]|6[1-46]|80|9[1-9])|6(?:3[1-5]|6[0238]|9[12])|7(?:01|[1579]\\d|2[248]|3[014-9]|4[3-6]|6[023689])|8(?:1[236-8]|2[5-7]|[37]\\d|5[14-9]|8[36-8]|9[1-8])|9(?:0[1-3689]|1[1-79]|[379]\\d|4[13]|5[1-5]))(?:100|9[56])"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["(?:4|80)0"]], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["10|2(?:[02-57-9]|1[1-9])", "10|2(?:[02-57-9]|1[1-9])", "10[0-79]|2(?:[02-57-9]|1[1-79])|(?:10|21)8(?:0[1-9]|[1-9])"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["3(?:[3-59]|7[02-68])|4(?:[26-8]|3[3-9]|5[2-9])|5(?:3[03-9]|[468]|7[028]|9[2-46-9])|6|7(?:[0-247]|3[04-9]|5[0-4689]|6[2368])|8(?:[1-358]|9[1-7])|9(?:[013479]|5[1-5])|(?:[34]1|55|79|87)[02-9]"], "0$1", 1], ["(\\d{3})(\\d{7,8})", "$1 $2", ["9"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["80"], "0$1", 1], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["[3-578]"], "0$1", 1], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["1[3-9]"]], ["(\\d{2})(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3 $4", ["[12]"], "0$1", 1]], "0", 0, "(1(?:[12]\\d|79)\\d\\d)|0", 0, 0, 0, 0, "00"], CO: ["57", "00(?:4(?:[14]4|56)|[579])", "(?:46|60\\d\\d)\\d{6}|(?:1\\d|[39])\\d{9}", [8, 10, 11], [["(\\d{4})(\\d{4})", "$1 $2", ["46"]], ["(\\d{3})(\\d{7})", "$1 $2", ["6|90"], "($1)"], ["(\\d{3})(\\d{7})", "$1 $2", ["3[0-357]|91"]], ["(\\d)(\\d{3})(\\d{7})", "$1-$2-$3", ["1"], "0$1", 0, "$1 $2 $3"]], "0", 0, "0([3579]|4(?:[14]4|56))?"], CR: ["506", "00", "(?:8\\d|90)\\d{8}|(?:[24-8]\\d{3}|3005)\\d{4}", [8, 10], [["(\\d{4})(\\d{4})", "$1 $2", ["[2-7]|8[3-9]"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1-$2-$3", ["[89]"]]], 0, 0, "(19(?:0[0-2468]|1[09]|20|66|77|99))"], CU: ["53", "119", "(?:[2-7]|8\\d\\d)\\d{7}|[2-47]\\d{6}|[34]\\d{5}", [6, 7, 8, 10], [["(\\d{2})(\\d{4,6})", "$1 $2", ["2[1-4]|[34]"], "(0$1)"], ["(\\d)(\\d{6,7})", "$1 $2", ["7"], "(0$1)"], ["(\\d)(\\d{7})", "$1 $2", ["[56]"], "0$1"], ["(\\d{3})(\\d{7})", "$1 $2", ["8"], "0$1"]], "0"], CV: ["238", "0", "(?:[2-59]\\d\\d|800)\\d{4}", [7], [["(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3", ["[2-589]"]]]], CW: ["599", "00", "(?:[34]1|60|(?:7|9\\d)\\d)\\d{5}", [7, 8], [["(\\d{3})(\\d{4})", "$1 $2", ["[3467]"]], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["9[4-8]"]]], 0, 0, 0, 0, 0, "[69]"], CX: ["61", "001[14-689]|14(?:1[14]|34|4[17]|[56]6|7[47]|88)0011", "1(?:[0-79]\\d{8}(?:\\d{2})?|8[0-24-9]\\d{7})|[148]\\d{8}|1\\d{5,7}", [6, 7, 8, 9, 10, 12], 0, "0", 0, "([59]\\d{7})$|0", "8$1", 0, 0, [["8(?:51(?:0(?:01|30|59|88)|1(?:17|46|75)|2(?:22|35))|91(?:00[6-9]|1(?:[28]1|49|78)|2(?:09|63)|3(?:12|26|75)|4(?:56|97)|64\\d|7(?:0[01]|1[0-2])|958))\\d{3}", [9]], ["4(?:79[01]|83[0-389]|94[0-4])\\d{5}|4(?:[0-36]\\d|4[047-9]|5[0-25-9]|7[02-8]|8[0-24-9]|9[0-37-9])\\d{6}", [9]], ["180(?:0\\d{3}|2)\\d{3}", [7, 10]], ["190[0-26]\\d{6}", [10]], 0, 0, 0, 0, ["14(?:5(?:1[0458]|[23][458])|71\\d)\\d{4}", [9]], ["13(?:00\\d{6}(?:\\d{2})?|45[0-4]\\d{3})|13\\d{4}", [6, 8, 10, 12]]], "0011"], CY: ["357", "00", "(?:[279]\\d|[58]0)\\d{6}", [8], [["(\\d{2})(\\d{6})", "$1 $2", ["[257-9]"]]]], CZ: ["420", "00", "(?:[2-578]\\d|60)\\d{7}|9\\d{8,11}", [9, 10, 11, 12], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-8]|9[015-7]"]], ["(\\d{2})(\\d{3})(\\d{3})(\\d{2})", "$1 $2 $3 $4", ["96"]], ["(\\d{2})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["9"]], ["(\\d{3})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["9"]]]], DE: ["49", "00", "[2579]\\d{5,14}|49(?:[34]0|69|8\\d)\\d\\d?|49(?:37|49|60|7[089]|9\\d)\\d{1,3}|49(?:2[024-9]|3[2-689]|7[1-7])\\d{1,8}|(?:1|[368]\\d|4[0-8])\\d{3,13}|49(?:[015]\\d|2[13]|31|[46][1-8])\\d{1,9}", [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [["(\\d{2})(\\d{3,13})", "$1 $2", ["3[02]|40|[68]9"], "0$1"], ["(\\d{3})(\\d{3,12})", "$1 $2", ["2(?:0[1-389]|1[124]|2[18]|3[14])|3(?:[35-9][15]|4[015])|906|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1", "2(?:0[1-389]|12[0-8])|3(?:[35-9][15]|4[015])|906|2(?:[13][14]|2[18])|(?:2[4-9]|4[2-9]|[579][1-9]|[68][1-8])1"], "0$1"], ["(\\d{4})(\\d{2,11})", "$1 $2", ["[24-6]|3(?:[3569][02-46-9]|4[2-4679]|7[2-467]|8[2-46-8])|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]", "[24-6]|3(?:3(?:0[1-467]|2[127-9]|3[124578]|7[1257-9]|8[1256]|9[145])|4(?:2[135]|4[13578]|9[1346])|5(?:0[14]|2[1-3589]|6[1-4]|7[13468]|8[13568])|6(?:2[1-489]|3[124-6]|6[13]|7[12579]|8[1-356]|9[135])|7(?:2[1-7]|4[145]|6[1-5]|7[1-4])|8(?:21|3[1468]|6|7[1467]|8[136])|9(?:0[12479]|2[1358]|4[134679]|6[1-9]|7[136]|8[147]|9[1468]))|70[2-8]|8(?:0[2-9]|[1-8])|90[7-9]|[79][1-9]|3[68]4[1347]|3(?:47|60)[1356]|3(?:3[46]|46|5[49])[1246]|3[4579]3[1357]"], "0$1"], ["(\\d{3})(\\d{4})", "$1 $2", ["138"], "0$1"], ["(\\d{5})(\\d{2,10})", "$1 $2", ["3"], "0$1"], ["(\\d{3})(\\d{5,11})", "$1 $2", ["181"], "0$1"], ["(\\d{3})(\\d)(\\d{4,10})", "$1 $2 $3", ["1(?:3|80)|9"], "0$1"], ["(\\d{3})(\\d{7,8})", "$1 $2", ["1[67]"], "0$1"], ["(\\d{3})(\\d{7,12})", "$1 $2", ["8"], "0$1"], ["(\\d{5})(\\d{6})", "$1 $2", ["185", "1850", "18500"], "0$1"], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["7"], "0$1"], ["(\\d{4})(\\d{7})", "$1 $2", ["18[68]"], "0$1"], ["(\\d{4})(\\d{7})", "$1 $2", ["15[1279]"], "0$1"], ["(\\d{5})(\\d{6})", "$1 $2", ["15[03568]", "15(?:[0568]|31)"], "0$1"], ["(\\d{3})(\\d{8})", "$1 $2", ["18"], "0$1"], ["(\\d{3})(\\d{2})(\\d{7,8})", "$1 $2 $3", ["1(?:6[023]|7)"], "0$1"], ["(\\d{4})(\\d{2})(\\d{7})", "$1 $2 $3", ["15[279]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{8})", "$1 $2 $3", ["15"], "0$1"]], "0"], DJ: ["253", "00", "(?:2\\d|77)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[27]"]]]], DK: ["45", "00", "[2-9]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-9]"]]]], DM: ["1", "011", "(?:[58]\\d\\d|767|900)\\d{7}", [10], 0, "1", 0, "([2-7]\\d{6})$|1", "767$1", 0, "767"], DO: ["1", "011", "(?:[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, 0, 0, 0, "8001|8[024]9"], DZ: ["213", "00", "(?:[1-4]|[5-79]\\d|80)\\d{7}", [8, 9], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[1-4]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["9"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-8]"], "0$1"]], "0"], EC: ["593", "00", "1\\d{9,10}|(?:[2-7]|9\\d)\\d{7}", [8, 9, 10, 11], [["(\\d)(\\d{3})(\\d{4})", "$1 $2-$3", ["[2-7]"], "(0$1)", 0, "$1-$2-$3"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["9"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["1"]]], "0"], EE: ["372", "00", "8\\d{9}|[4578]\\d{7}|(?:[3-8]\\d|90)\\d{5}", [7, 8, 10], [["(\\d{3})(\\d{4})", "$1 $2", ["[369]|4[3-8]|5(?:[0-2]|5[0-478]|6[45])|7[1-9]|88", "[369]|4[3-8]|5(?:[02]|1(?:[0-8]|95)|5[0-478]|6(?:4[0-4]|5[1-589]))|7[1-9]|88"]], ["(\\d{4})(\\d{3,4})", "$1 $2", ["[45]|8(?:00|[1-49])", "[45]|8(?:00[1-9]|[1-49])"]], ["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["7"]], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"]]]], EG: ["20", "00", "[189]\\d{8,9}|[24-6]\\d{8}|[135]\\d{7}", [8, 9, 10], [["(\\d)(\\d{7,8})", "$1 $2", ["[23]"], "0$1"], ["(\\d{2})(\\d{6,7})", "$1 $2", ["1[35]|[4-6]|8[2468]|9[235-7]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[89]"], "0$1"], ["(\\d{2})(\\d{8})", "$1 $2", ["1"], "0$1"]], "0"], EH: ["212", "00", "[5-8]\\d{8}", [9], 0, "0", 0, 0, 0, 0, "528[89]"], ER: ["291", "00", "[178]\\d{6}", [7], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[178]"], "0$1"]], "0"], ES: ["34", "00", "[5-9]\\d{8}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[89]00"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-9]"]]]], ET: ["251", "00", "(?:11|[2-579]\\d)\\d{7}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[1-579]"], "0$1"]], "0"], FI: ["358", "00|99(?:[01469]|5(?:[14]1|3[23]|5[59]|77|88|9[09]))", "[1-35689]\\d{4}|7\\d{10,11}|(?:[124-7]\\d|3[0-46-9])\\d{8}|[1-9]\\d{5,8}", [5, 6, 7, 8, 9, 10, 11, 12], [["(\\d{5})", "$1", ["20[2-59]"], "0$1"], ["(\\d{3})(\\d{3,7})", "$1 $2", ["(?:[1-3]0|[68])0|70[07-9]"], "0$1"], ["(\\d{2})(\\d{4,8})", "$1 $2", ["[14]|2[09]|50|7[135]"], "0$1"], ["(\\d{2})(\\d{6,10})", "$1 $2", ["7"], "0$1"], ["(\\d)(\\d{4,9})", "$1 $2", ["(?:19|[2568])[1-8]|3(?:0[1-9]|[1-9])|9"], "0$1"]], "0", 0, 0, 0, 0, "1[03-79]|[2-9]", 0, "00"], FJ: ["679", "0(?:0|52)", "45\\d{5}|(?:0800\\d|[235-9])\\d{6}", [7, 11], [["(\\d{3})(\\d{4})", "$1 $2", ["[235-9]|45"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["0"]]], 0, 0, 0, 0, 0, 0, 0, "00"], FK: ["500", "00", "[2-7]\\d{4}", [5]], FM: ["691", "00", "(?:[39]\\d\\d|820)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[389]"]]]], FO: ["298", "00", "[2-9]\\d{5}", [6], [["(\\d{6})", "$1", ["[2-9]"]]], 0, 0, "(10(?:01|[12]0|88))"], FR: ["33", "00", "[1-9]\\d{8}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0 $1"], ["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["[1-79]"], "0$1"]], "0"], GA: ["241", "00", "(?:[067]\\d|11)\\d{6}|[2-7]\\d{6}", [7, 8], [["(\\d)(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-7]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["0"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["11|[67]"], "0$1"]], 0, 0, "0(11\\d{6}|60\\d{6}|61\\d{6}|6[256]\\d{6}|7[467]\\d{6})", "$1"], GB: ["44", "00", "[1-357-9]\\d{9}|[18]\\d{8}|8\\d{6}", [7, 9, 10], [["(\\d{3})(\\d{4})", "$1 $2", ["800", "8001", "80011", "800111", "8001111"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3", ["845", "8454", "84546", "845464"], "0$1"], ["(\\d{3})(\\d{6})", "$1 $2", ["800"], "0$1"], ["(\\d{5})(\\d{4,5})", "$1 $2", ["1(?:38|5[23]|69|76|94)", "1(?:(?:38|69)7|5(?:24|39)|768|946)", "1(?:3873|5(?:242|39[4-6])|(?:697|768)[347]|9467)"], "0$1"], ["(\\d{4})(\\d{5,6})", "$1 $2", ["1(?:[2-69][02-9]|[78])"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["[25]|7(?:0|6[02-9])", "[25]|7(?:0|6(?:[03-9]|2[356]))"], "0$1"], ["(\\d{4})(\\d{6})", "$1 $2", ["7"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[1389]"], "0$1"]], "0", 0, 0, 0, 0, 0, [["(?:1(?:1(?:3(?:[0-58]\\d\\d|73[0-35])|4(?:(?:[0-5]\\d|70)\\d|69[7-9])|(?:(?:5[0-26-9]|[78][0-49])\\d|6(?:[0-4]\\d|50))\\d)|(?:2(?:(?:0[024-9]|2[3-9]|3[3-79]|4[1-689]|[58][02-9]|6[0-47-9]|7[013-9]|9\\d)\\d|1(?:[0-7]\\d|8[0-3]))|(?:3(?:0\\d|1[0-8]|[25][02-9]|3[02-579]|[468][0-46-9]|7[1-35-79]|9[2-578])|4(?:0[03-9]|[137]\\d|[28][02-57-9]|4[02-69]|5[0-8]|[69][0-79])|5(?:0[1-35-9]|[16]\\d|2[024-9]|3[015689]|4[02-9]|5[03-9]|7[0-35-9]|8[0-468]|9[0-57-9])|6(?:0[034689]|1\\d|2[0-35689]|[38][013-9]|4[1-467]|5[0-69]|6[13-9]|7[0-8]|9[0-24578])|7(?:0[0246-9]|2\\d|3[0236-8]|4[03-9]|5[0-46-9]|6[013-9]|7[0-35-9]|8[024-9]|9[02-9])|8(?:0[35-9]|2[1-57-9]|3[02-578]|4[0-578]|5[124-9]|6[2-69]|7\\d|8[02-9]|9[02569])|9(?:0[02-589]|[18]\\d|2[02-689]|3[1-57-9]|4[2-9]|5[0-579]|6[2-47-9]|7[0-24578]|9[2-57]))\\d)\\d)|2(?:0[013478]|3[0189]|4[017]|8[0-46-9]|9[0-2])\\d{3})\\d{4}|1(?:2(?:0(?:46[1-4]|87[2-9])|545[1-79]|76(?:2\\d|3[1-8]|6[1-6])|9(?:7(?:2[0-4]|3[2-5])|8(?:2[2-8]|7[0-47-9]|8[3-5])))|3(?:6(?:38[2-5]|47[23])|8(?:47[04-9]|64[0157-9]))|4(?:044[1-7]|20(?:2[23]|8\\d)|6(?:0(?:30|5[2-57]|6[1-8]|7[2-8])|140)|8(?:052|87[1-3]))|5(?:2(?:4(?:3[2-79]|6\\d)|76\\d)|6(?:26[06-9]|686))|6(?:06(?:4\\d|7[4-79])|295[5-7]|35[34]\\d|47(?:24|61)|59(?:5[08]|6[67]|74)|9(?:55[0-4]|77[23]))|7(?:26(?:6[13-9]|7[0-7])|(?:442|688)\\d|50(?:2[0-3]|[3-68]2|76))|8(?:27[56]\\d|37(?:5[2-5]|8[239])|843[2-58])|9(?:0(?:0(?:6[1-8]|85)|52\\d)|3583|4(?:66[1-8]|9(?:2[01]|81))|63(?:23|3[1-4])|9561))\\d{3}", [9, 10]], ["7(?:457[0-57-9]|700[01]|911[028])\\d{5}|7(?:[1-3]\\d\\d|4(?:[0-46-9]\\d|5[0-689])|5(?:0[0-8]|[13-9]\\d|2[0-35-9])|7(?:0[1-9]|[1-7]\\d|8[02-9]|9[0-689])|8(?:[014-9]\\d|[23][0-8])|9(?:[024-9]\\d|1[02-9]|3[0-689]))\\d{6}", [10]], ["80[08]\\d{7}|800\\d{6}|8001111"], ["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[2-49]))\\d{7}|845464\\d", [7, 10]], ["70\\d{8}", [10]], 0, ["(?:3[0347]|55)\\d{8}", [10]], ["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}", [10]], ["56\\d{8}", [10]]], 0, " x"], GD: ["1", "011", "(?:473|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([2-9]\\d{6})$|1", "473$1", 0, "473"], GE: ["995", "00", "(?:[3-57]\\d\\d|800)\\d{6}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["70"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["32"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[57]"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[348]"], "0$1"]], "0"], GF: ["594", "00", "(?:[56]94\\d|7093)\\d{5}|(?:80|9\\d)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-7]|9[47]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[89]"], "0$1"]], "0"], GG: ["44", "00", "(?:1481|[357-9]\\d{3})\\d{6}|8\\d{6}(?:\\d{2})?", [7, 9, 10], 0, "0", 0, "([25-9]\\d{5})$|0", "1481$1", 0, 0, [["1481[25-9]\\d{5}", [10]], ["7(?:(?:781|839)\\d|911[17])\\d{5}", [10]], ["80[08]\\d{7}|800\\d{6}|8001111"], ["(?:8(?:4[2-5]|7[0-3])|9(?:[01]\\d|8[0-3]))\\d{7}|845464\\d", [7, 10]], ["70\\d{8}", [10]], 0, ["(?:3[0347]|55)\\d{8}", [10]], ["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}", [10]], ["56\\d{8}", [10]]]], GH: ["233", "00", "(?:[235]\\d{3}|800)\\d{5}", [8, 9], [["(\\d{3})(\\d{5})", "$1 $2", ["8"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[235]"], "0$1"]], "0"], GI: ["350", "00", "(?:[25]\\d|60)\\d{6}", [8], [["(\\d{3})(\\d{5})", "$1 $2", ["2"]]]], GL: ["299", "00", "(?:19|[2-689]\\d|70)\\d{4}", [6], [["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["19|[2-9]"]]]], GM: ["220", "00", "[2-9]\\d{6}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-9]"]]]], GN: ["224", "00", "722\\d{6}|(?:3|6\\d)\\d{7}", [8, 9], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["3"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[67]"]]]], GP: ["590", "00", "(?:590\\d|7090)\\d{5}|(?:69|80|9\\d)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-79]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0$1"]], "0", 0, 0, 0, 0, 0, [["590(?:0[1-68]|[14][0-24-9]|2[0-68]|3[1-9]|5[3-579]|[68][0-689]|7[08]|9\\d)\\d{4}"], ["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5])|4(?:0[89]|1[2-6]|9\\d)|6(?:1[016-9]|5[0-4]|[67]\\d))|7090[0-4])\\d{4}"], ["80[0-5]\\d{6}"], 0, 0, 0, 0, 0, ["9(?:(?:39[5-7]|76[018])\\d|475[0-5])\\d{4}"]]], GQ: ["240", "00", "222\\d{6}|(?:3\\d|55|[89]0)\\d{7}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[235]"]], ["(\\d{3})(\\d{6})", "$1 $2", ["[89]"]]]], GR: ["30", "00", "5005000\\d{3}|8\\d{9,11}|(?:[269]\\d|70)\\d{8}", [10, 11, 12], [["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["21|7"]], ["(\\d{4})(\\d{6})", "$1 $2", ["2(?:2|3[2-57-9]|4[2-469]|5[2-59]|6[2-9]|7[2-69]|8[2-49])|5"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[2689]"]], ["(\\d{3})(\\d{3,4})(\\d{5})", "$1 $2 $3", ["8"]]]], GT: ["502", "00", "80\\d{6}|(?:1\\d{3}|[2-7])\\d{7}", [8, 11], [["(\\d{4})(\\d{4})", "$1 $2", ["[2-8]"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"]]]], GU: ["1", "011", "(?:[58]\\d\\d|671|900)\\d{7}", [10], 0, "1", 0, "([2-9]\\d{6})$|1", "671$1", 0, "671"], GW: ["245", "00", "[49]\\d{8}|4\\d{6}", [7, 9], [["(\\d{3})(\\d{4})", "$1 $2", ["40"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[49]"]]]], GY: ["592", "001", "(?:[2-8]\\d{3}|9008)\\d{3}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-9]"]]]], HK: ["852", "00(?:30|5[09]|[126-9]?)", "8[0-46-9]\\d{6,7}|9\\d{4,7}|(?:[2-7]|9\\d{3})\\d{7}", [5, 6, 7, 8, 9, 11], [["(\\d{3})(\\d{2,5})", "$1 $2", ["900", "9003"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[2-7]|8[1-4]|9(?:0[1-9]|[1-8])"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"]], ["(\\d{3})(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["9"]]], 0, 0, 0, 0, 0, 0, 0, "00"], HN: ["504", "00", "8\\d{10}|[237-9]\\d{7}", [8, 11], [["(\\d{4})(\\d{4})", "$1-$2", ["[237-9]"]]]], HR: ["385", "00", "(?:[24-69]\\d|3[0-79])\\d{7}|80\\d{5,7}|[1-79]\\d{7}|6\\d{5,6}", [6, 7, 8, 9], [["(\\d{2})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["6[01]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["8"], "0$1"], ["(\\d)(\\d{4})(\\d{3})", "$1 $2 $3", ["1"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["6|7[245]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["9"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2-57]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"], "0$1"]], "0"], HT: ["509", "00", "(?:[2-489]\\d|55)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["[2-589]"]]]], HU: ["36", "00", "[235-7]\\d{8}|[1-9]\\d{7}", [8, 9], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "(06 $1)"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[27][2-9]|3[2-7]|4[24-9]|5[2-79]|6|8[2-57-9]|9[2-69]"], "(06 $1)"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2-9]"], "06 $1"]], "06"], ID: ["62", "00[89]", "00[1-9]\\d{9,14}|(?:[1-36]|8\\d{5})\\d{6}|00\\d{9}|[1-9]\\d{8,10}|[2-9]\\d{7}", [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["15"]], ["(\\d{2})(\\d{5,9})", "$1 $2", ["2[124]|[36]1"], "(0$1)"], ["(\\d{3})(\\d{5,7})", "$1 $2", ["800"], "0$1"], ["(\\d{3})(\\d{5,8})", "$1 $2", ["[2-79]"], "(0$1)"], ["(\\d{3})(\\d{3,4})(\\d{3})", "$1-$2-$3", ["8[1-35-9]"], "0$1"], ["(\\d{3})(\\d{6,8})", "$1 $2", ["1"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["804"], "0$1"], ["(\\d{3})(\\d)(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["80"], "0$1"], ["(\\d{3})(\\d{4})(\\d{4,5})", "$1-$2-$3", ["8"], "0$1"]], "0"], IE: ["353", "00", "(?:1\\d|[2569])\\d{6,8}|4\\d{6,9}|7\\d{8}|8\\d{8,9}", [7, 8, 9, 10], [["(\\d{2})(\\d{5})", "$1 $2", ["2[24-9]|47|58|6[237-9]|9[35-9]"], "(0$1)"], ["(\\d{3})(\\d{5})", "$1 $2", ["[45]0"], "(0$1)"], ["(\\d)(\\d{3,4})(\\d{4})", "$1 $2 $3", ["1"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2569]|4[1-69]|7[14]"], "(0$1)"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["70"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["81"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[78]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1"]], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["4"], "(0$1)"], ["(\\d{2})(\\d)(\\d{3})(\\d{4})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], IL: ["972", "0(?:0|1[2-9])", "1\\d{6}(?:\\d{3,5})?|[57]\\d{8}|[1-489]\\d{7}", [7, 8, 9, 10, 11, 12], [["(\\d{4})(\\d{3})", "$1-$2", ["125"]], ["(\\d{4})(\\d{2})(\\d{2})", "$1-$2-$3", ["121"]], ["(\\d)(\\d{3})(\\d{4})", "$1-$2-$3", ["[2-489]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1-$2-$3", ["[57]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1-$2-$3", ["12"]], ["(\\d{4})(\\d{6})", "$1-$2", ["159"]], ["(\\d)(\\d{3})(\\d{3})(\\d{3})", "$1-$2-$3-$4", ["1[7-9]"]], ["(\\d{3})(\\d{1,2})(\\d{3})(\\d{4})", "$1-$2 $3-$4", ["15"]]], "0"], IM: ["44", "00", "1624\\d{6}|(?:[3578]\\d|90)\\d{8}", [10], 0, "0", 0, "([25-8]\\d{5})$|0", "1624$1", 0, "74576|(?:16|7[56])24"], IN: ["91", "00", "(?:000800|[2-9]\\d\\d)\\d{7}|1\\d{7,12}", [8, 9, 10, 11, 12, 13], [["(\\d{8})", "$1", ["5(?:0|2[23]|3[03]|[67]1|88)", "5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|888)", "5(?:0|2(?:21|3)|3(?:0|3[23])|616|717|8888)"], 0, 1], ["(\\d{4})(\\d{4,5})", "$1 $2", ["180", "1800"], 0, 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["140"], 0, 1], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["11|2[02]|33|4[04]|79[1-7]|80[2-46]", "11|2[02]|33|4[04]|79(?:[1-6]|7[19])|80(?:[2-4]|6[0-589])", "11|2[02]|33|4[04]|79(?:[124-6]|3(?:[02-9]|1[0-24-9])|7(?:1|9[1-6]))|80(?:[2-4]|6[0-589])"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["1(?:2[0-249]|3[0-25]|4[145]|[68]|7[1257])|2(?:1[257]|3[013]|4[01]|5[0137]|6[0158]|78|8[1568])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|5[12]|[78]1)|6(?:12|[2-4]1|5[17]|6[13]|80)|7(?:12|3[134]|4[47]|61|88)|8(?:16|2[014]|3[126]|6[136]|7[078]|8[34]|91)|(?:43|59|75)[15]|(?:1[59]|29|67|72)[14]", "1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|674|7(?:(?:2[14]|3[34]|5[15])[2-6]|61[346]|88[0-8])|8(?:70[2-6]|84[235-7]|91[3-7])|(?:1(?:29|60|8[06])|261|552|6(?:12|[2-47]1|5[17]|6[13]|80)|7(?:12|31|4[47])|8(?:16|2[014]|3[126]|6[136]|7[78]|83))[2-7]", "1(?:2[0-24]|3[0-25]|4[145]|[59][14]|6[1-9]|7[1257]|8[1-57-9])|2(?:1[257]|3[013]|4[01]|5[0137]|6[058]|78|8[1568]|9[14])|3(?:26|4[1-3]|5[34]|6[01489]|7[02-46]|8[159])|4(?:1[36]|2[1-47]|3[15]|5[12]|6[0-26-9]|7[0-24-9]|8[013-57]|9[014-7])|5(?:1[025]|22|[36][25]|4[28]|[578]1|9[15])|6(?:12(?:[2-6]|7[0-8])|74[2-7])|7(?:(?:2[14]|5[15])[2-6]|3171|61[346]|88(?:[2-7]|82))|8(?:70[2-6]|84(?:[2356]|7[19])|91(?:[3-6]|7[19]))|73[134][2-6]|(?:74[47]|8(?:16|2[014]|3[126]|6[136]|7[78]|83))(?:[2-6]|7[19])|(?:1(?:29|60|8[06])|261|552|6(?:[2-4]1|5[17]|6[13]|7(?:1|4[0189])|80)|7(?:12|88[01]))[2-7]"], "0$1", 1], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2[2457-9]|3[2-5]|4[235-7]|5[2-689]|6[24578]|7[235689]|8[1-6])|7(?:1[013-9]|28|3[129]|4[1-35689]|5[29]|6[02-5]|70)|807", "1(?:[2-479]|5[0235-9])|[2-5]|6(?:1[1358]|2(?:[2457]|84|95)|3(?:[2-4]|55)|4[235-7]|5[2-689]|6[24578]|7[235689]|8[1-6])|7(?:1(?:[013-8]|9[6-9])|28[6-8]|3(?:17|2[0-49]|9[2-57])|4(?:1[2-4]|[29][0-7]|3[0-8]|[56]|8[0-24-7])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4|5[0-367])|70[13-7])|807[19]", "1(?:[2-479]|5(?:[0236-9]|5[013-9]))|[2-5]|6(?:2(?:84|95)|355|83)|73179|807(?:1|9[1-3])|(?:1552|6(?:1[1358]|2[2457]|3[2-4]|4[235-7]|5[2-689]|6[24578]|7[235689]|8[124-6])\\d|7(?:1(?:[013-8]\\d|9[6-9])|28[6-8]|3(?:2[0-49]|9[2-57])|4(?:1[2-4]|[29][0-7]|3[0-8]|[56]\\d|8[0-24-7])|5(?:2[1-3]|9[0-6])|6(?:0[5689]|2[5-9]|3[02-8]|4\\d|5[0-367])|70[13-7]))[2-7]"], "0$1", 1], ["(\\d{5})(\\d{5})", "$1 $2", ["[6-9]"], "0$1", 1], ["(\\d{4})(\\d{2,4})(\\d{4})", "$1 $2 $3", ["1(?:6|8[06])", "1(?:6|8[06]0)"], 0, 1], ["(\\d{4})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["18"], 0, 1]], "0"], IO: ["246", "00", "3\\d{6}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["3"]]]], IQ: ["964", "00", "(?:1|7\\d\\d)\\d{7}|[2-6]\\d{7,8}", [8, 9, 10], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2-6]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["7"], "0$1"]], "0"], IR: ["98", "00", "[1-9]\\d{9}|(?:[1-8]\\d\\d|9)\\d{3,4}", [4, 5, 6, 7, 10], [["(\\d{4,5})", "$1", ["96"], "0$1"], ["(\\d{2})(\\d{4,5})", "$1 $2", ["(?:1[137]|2[13-68]|3[1458]|4[145]|5[1468]|6[16]|7[1467]|8[13467])[12689]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["9"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["[1-8]"], "0$1"]], "0"], IS: ["354", "00|1(?:0(?:01|[12]0)|100)", "(?:38\\d|[4-9])\\d{6}", [7, 9], [["(\\d{3})(\\d{4})", "$1 $2", ["[4-9]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["3"]]], 0, 0, 0, 0, 0, 0, 0, "00"], IT: ["39", "00", "0\\d{5,10}|1\\d{8,10}|3(?:[0-8]\\d{7,10}|9\\d{7,8})|(?:43|55|70)\\d{8}|8\\d{5}(?:\\d{2,4})?", [6, 7, 8, 9, 10, 11, 12], [["(\\d{2})(\\d{4,6})", "$1 $2", ["0[26]"]], ["(\\d{3})(\\d{3,6})", "$1 $2", ["0[13-57-9][0159]|8(?:03|4[17]|9[2-5])", "0[13-57-9][0159]|8(?:03|4[17]|9(?:2|3[04]|[45][0-4]))"]], ["(\\d{4})(\\d{2,6})", "$1 $2", ["0(?:[13-579][2-46-8]|8[236-8])"]], ["(\\d{4})(\\d{4})", "$1 $2", ["894"]], ["(\\d{2})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["0[26]|5"]], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["1(?:44|[679])|[378]|43"]], ["(\\d{3})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["0[13-57-9][0159]|14"]], ["(\\d{2})(\\d{4})(\\d{5})", "$1 $2 $3", ["0[26]"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["0"]], ["(\\d{3})(\\d{4})(\\d{4,5})", "$1 $2 $3", ["3"]]], 0, 0, 0, 0, 0, 0, [["0669[0-79]\\d{1,6}|0(?:1(?:[0159]\\d|[27][1-5]|31|4[1-4]|6[1356]|8[2-57])|2\\d\\d|3(?:[0159]\\d|2[1-4]|3[12]|[48][1-6]|6[2-59]|7[1-7])|4(?:[0159]\\d|[23][1-9]|4[245]|6[1-5]|7[1-4]|81)|5(?:[0159]\\d|2[1-5]|3[2-6]|4[1-79]|6[4-6]|7[1-578]|8[3-8])|6(?:[0-57-9]\\d|6[0-8])|7(?:[0159]\\d|2[12]|3[1-7]|4[2-46]|6[13569]|7[13-6]|8[1-59])|8(?:[0159]\\d|2[3-578]|3[1-356]|[6-8][1-5])|9(?:[0159]\\d|[238][1-5]|4[12]|6[1-8]|7[1-6]))\\d{2,7}", [6, 7, 8, 9, 10, 11]], ["3[2-9]\\d{7,8}|(?:31|43)\\d{8}", [9, 10]], ["80(?:0\\d{3}|3)\\d{3}", [6, 9]], ["(?:0878\\d{3}|89(?:2\\d|3[04]|4(?:[0-4]|[5-9]\\d\\d)|5[0-4]))\\d\\d|(?:1(?:44|6[346])|89(?:38|5[5-9]|9))\\d{6}", [6, 8, 9, 10]], ["1(?:78\\d|99)\\d{6}", [9, 10]], ["3[2-8]\\d{9,10}", [11, 12]], 0, 0, ["55\\d{8}", [10]], ["84(?:[08]\\d{3}|[17])\\d{3}", [6, 9]]]], JE: ["44", "00", "1534\\d{6}|(?:[3578]\\d|90)\\d{8}", [10], 0, "0", 0, "([0-24-8]\\d{5})$|0", "1534$1", 0, 0, [["1534[0-24-8]\\d{5}"], ["7(?:(?:(?:50|82)9|937)\\d|7(?:00[378]|97\\d))\\d{5}"], ["80(?:07(?:35|81)|8901)\\d{4}"], ["(?:8(?:4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|90(?:066[59]|1810|71(?:07|55)))\\d{4}"], ["701511\\d{4}"], 0, ["(?:3(?:0(?:07(?:35|81)|8901)|3\\d{4}|4(?:4(?:4(?:05|42|69)|703)|5(?:041|800))|7(?:0002|1206))|55\\d{4})\\d{4}"], ["76(?:464|652)\\d{5}|76(?:0[0-28]|2[356]|34|4[01347]|5[49]|6[0-369]|77|8[14]|9[139])\\d{6}"], ["56\\d{8}"]]], JM: ["1", "011", "(?:[58]\\d\\d|658|900)\\d{7}", [10], 0, "1", 0, 0, 0, 0, "658|876"], JO: ["962", "00", "(?:(?:[2689]|7\\d)\\d|32|53)\\d{6}", [8, 9], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["[2356]|87"], "(0$1)"], ["(\\d{3})(\\d{5,6})", "$1 $2", ["[89]"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["70"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["7"], "0$1"]], "0"], JP: ["81", "010", "00[1-9]\\d{6,14}|[25-9]\\d{9}|(?:00|[1-9]\\d\\d)\\d{6}", [8, 9, 10, 11, 12, 13, 14, 15, 16, 17], [["(\\d{3})(\\d{3})(\\d{3})", "$1-$2-$3", ["(?:12|57|99)0"], "0$1"], ["(\\d{4})(\\d)(\\d{4})", "$1-$2-$3", ["1(?:26|3[79]|4[56]|5[4-68]|6[3-5])|499|5(?:76|97)|746|8(?:3[89]|47|51)|9(?:80|9[16])", "1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:76|97)9|7468|8(?:3(?:8[7-9]|96)|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]", "1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:769|979[2-69])|7468|8(?:3(?:8[7-9]|96[2457-9])|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1-$2-$3", ["60"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1-$2-$3", ["3|4(?:2[09]|7[01])|6[1-9]", "3|4(?:2(?:0|9[02-69])|7(?:0[019]|1))|6[1-9]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1-$2-$3", ["1(?:1|5[45]|77|88|9[69])|2(?:2[1-37]|3[0-269]|4[59]|5|6[24]|7[1-358]|8[1369]|9[0-38])|4(?:[28][1-9]|3[0-57]|[45]|6[248]|7[2-579]|9[29])|5(?:2|3[0459]|4[0-369]|5[29]|8[02389]|9[0-389])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9[2-6])|8(?:2[124589]|3[26-9]|49|51|6|7[0-468]|8[68]|9[019])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9[1-489])", "1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2(?:[127]|3[014-9])|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9[19])|62|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|8[1-9]|9[29])|5(?:2|3(?:[045]|9[0-8])|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0-2469])|3(?:[29]|60)|49|51|6(?:[0-24]|36|5[0-3589]|7[23]|9[01459])|7[0-468]|8[68])|9(?:[23][1-9]|4[15]|5[138]|6[1-3]|7[156]|8[189]|9(?:[1289]|3[34]|4[0178]))|(?:264|837)[016-9]|2(?:57|93)[015-9]|(?:25[0468]|422|838)[01]|(?:47[59]|59[89]|8(?:6[68]|9))[019]", "1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2[127]|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9(?:17|99))|6(?:2|4[016-9])|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|9[29])|5(?:2|3(?:[045]|9(?:[0-58]|6[4-9]|7[0-35689]))|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0169])|3(?:[29]|60|7(?:[017-9]|6[6-8]))|49|51|6(?:[0-24]|36[2-57-9]|5(?:[0-389]|5[23])|6(?:[01]|9[178])|7(?:2[2-468]|3[78])|9[0145])|7[0-468]|8[68])|9(?:4[15]|5[138]|7[156]|8[189]|9(?:[1289]|3(?:31|4[357])|4[0178]))|(?:8294|96)[1-3]|2(?:57|93)[015-9]|(?:223|8699)[014-9]|(?:25[0468]|422|838)[01]|(?:48|8292|9[23])[1-9]|(?:47[59]|59[89]|8(?:68|9))[019]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{4})", "$1-$2-$3", ["[14]|[289][2-9]|5[3-9]|7[2-4679]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1-$2-$3", ["800"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1-$2-$3", ["[25-9]"], "0$1"]], "0", 0, "(000[259]\\d{6})$|(?:(?:003768)0?)|0", "$1"], KE: ["254", "000", "(?:[17]\\d\\d|900)\\d{6}|(?:2|80)0\\d{6,7}|[4-6]\\d{6,8}", [7, 8, 9, 10], [["(\\d{2})(\\d{5,7})", "$1 $2", ["[24-6]"], "0$1"], ["(\\d{3})(\\d{6})", "$1 $2", ["[17]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[89]"], "0$1"]], "0"], KG: ["996", "00", "8\\d{9}|[235-9]\\d{8}", [9, 10], [["(\\d{4})(\\d{5})", "$1 $2", ["3(?:1[346]|[24-79])"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[235-79]|88"], "0$1"], ["(\\d{3})(\\d{3})(\\d)(\\d{2,3})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], KH: ["855", "00[14-9]", "1\\d{9}|[1-9]\\d{7,8}", [8, 9, 10], [["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[1-9]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1"]]], "0"], KI: ["686", "00", "(?:[37]\\d|6[0-79])\\d{6}|(?:[2-48]\\d|50)\\d{3}", [5, 8], 0, "0"], KM: ["269", "00", "[3478]\\d{6}", [7], [["(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3", ["[3478]"]]]], KN: ["1", "011", "(?:[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([2-7]\\d{6})$|1", "869$1", 0, "869"], KP: ["850", "00|99", "85\\d{6}|(?:19\\d|[2-7])\\d{7}", [8, 10], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"], "0$1"], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["[2-7]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "0$1"]], "0"], KR: ["82", "00(?:[125689]|3(?:[46]5|91)|7(?:00|27|3|55|6[126]))", "00[1-9]\\d{8,11}|(?:[12]|5\\d{3})\\d{7}|[13-6]\\d{9}|(?:[1-6]\\d|80)\\d{7}|[3-6]\\d{4,5}|(?:00|7)0\\d{8}", [5, 6, 8, 9, 10, 11, 12, 13, 14], [["(\\d{2})(\\d{3,4})", "$1-$2", ["(?:3[1-3]|[46][1-4]|5[1-5])1"], "0$1"], ["(\\d{4})(\\d{4})", "$1-$2", ["1"]], ["(\\d)(\\d{3,4})(\\d{4})", "$1-$2-$3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1-$2-$3", ["[36]0|8"], "0$1"], ["(\\d{2})(\\d{3,4})(\\d{4})", "$1-$2-$3", ["[1346]|5[1-5]"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1-$2-$3", ["[57]"], "0$1"], ["(\\d{2})(\\d{5})(\\d{4})", "$1-$2-$3", ["5"], "0$1"]], "0", 0, "0(8(?:[1-46-8]|5\\d\\d))?"], KW: ["965", "00", "18\\d{5}|(?:[2569]\\d|41)\\d{6}", [7, 8], [["(\\d{4})(\\d{3,4})", "$1 $2", ["[169]|2(?:[235]|4[1-35-9])|52"]], ["(\\d{3})(\\d{5})", "$1 $2", ["[245]"]]]], KY: ["1", "011", "(?:345|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([2-9]\\d{6})$|1", "345$1", 0, "345"], KZ: ["7", "810", "(?:33622|8\\d{8})\\d{5}|[78]\\d{9}", [10, 14], 0, "8", 0, 0, 0, 0, "33|7", 0, "8~10"], LA: ["856", "00", "[23]\\d{9}|3\\d{8}|(?:[235-8]\\d|41)\\d{6}", [8, 9, 10], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["2[13]|3[14]|[4-8]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3 $4", ["30[0135-9]"], "0$1"], ["(\\d{2})(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["[23]"], "0$1"]], "0"], LB: ["961", "00", "[27-9]\\d{7}|[13-9]\\d{6}", [7, 8], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[13-69]|7(?:[2-57]|62|8[0-7]|9[04-9])|8[02-9]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[27-9]"]]], "0"], LC: ["1", "011", "(?:[58]\\d\\d|758|900)\\d{7}", [10], 0, "1", 0, "([2-8]\\d{6})$|1", "758$1", 0, "758"], LI: ["423", "00", "[68]\\d{8}|(?:[2378]\\d|90)\\d{5}", [7, 9], [["(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3", ["[2379]|8(?:0[09]|7)", "[2379]|8(?:0(?:02|9)|7)"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["69"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["6"]]], "0", 0, "(1001)|0"], LK: ["94", "00", "[1-9]\\d{8}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["7"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[1-689]"], "0$1"]], "0"], LR: ["231", "00", "(?:[245]\\d|33|77|88)\\d{7}|(?:2\\d|[4-6])\\d{6}", [7, 8, 9], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["4[67]|[56]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[2-578]"], "0$1"]], "0"], LS: ["266", "00", "(?:[256]\\d\\d|800)\\d{5}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[2568]"]]]], LT: ["370", "00", "(?:[3469]\\d|52|[78]0)\\d{6}", [8], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["52[0-7]"], "(0-$1)", 1], ["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["[7-9]"], "0 $1", 1], ["(\\d{2})(\\d{6})", "$1 $2", ["37|4(?:[15]|6[1-8])"], "(0-$1)", 1], ["(\\d{3})(\\d{5})", "$1 $2", ["[3-6]"], "(0-$1)", 1]], "0", 0, "[08]"], LU: ["352", "00", "35[013-9]\\d{4,8}|6\\d{8}|35\\d{2,4}|(?:[2457-9]\\d|3[0-46-9])\\d{2,9}", [4, 5, 6, 7, 8, 9, 10, 11], [["(\\d{2})(\\d{3})", "$1 $2", ["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]], ["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["2(?:0[2-689]|[2-9])|[3-57]|8(?:0[2-9]|[13-9])|9(?:0[89]|[2-579])"]], ["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["20[2-689]"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})", "$1 $2 $3 $4", ["2(?:[0367]|4[3-8])"]], ["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["80[01]|90[015]"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3 $4", ["20"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["6"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})(\\d{1,2})", "$1 $2 $3 $4 $5", ["2(?:[0367]|4[3-8])"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{1,5})", "$1 $2 $3 $4", ["[3-57]|8[13-9]|9(?:0[89]|[2-579])|(?:2|80)[2-9]"]]], 0, 0, "(15(?:0[06]|1[12]|[35]5|4[04]|6[26]|77|88|99)\\d)"], LV: ["371", "00", "(?:[268]\\d|90)\\d{6}", [8], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[269]|8[01]"]]]], LY: ["218", "00", "[2-9]\\d{8}", [9], [["(\\d{2})(\\d{7})", "$1-$2", ["[2-9]"], "0$1"]], "0"], MA: ["212", "00", "[5-8]\\d{8}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["5[45]"], "0$1"], ["(\\d{4})(\\d{5})", "$1-$2", ["5(?:2[2-46-9]|3[3-9]|9)|8(?:0[89]|92)"], "0$1"], ["(\\d{2})(\\d{7})", "$1-$2", ["8"], "0$1"], ["(\\d{3})(\\d{6})", "$1-$2", ["[5-7]"], "0$1"]], "0", 0, 0, 0, 0, 0, [["5(?:2(?:[0-25-79]\\d|3[1-578]|4[02-46-8]|8[0235-7])|3(?:[0-47]\\d|5[02-9]|6[02-8]|8[014-9]|9[3-9])|(?:4[067]|5[03])\\d)\\d{5}"], ["(?:6(?:[0-79]\\d|8[0-247-9])|7(?:[0167]\\d|2[0-467]|5[0-3]|8[0-5]))\\d{6}"], ["80[0-7]\\d{6}"], ["89\\d{7}"], 0, 0, 0, 0, ["(?:592(?:4[0-2]|93)|80[89]\\d\\d)\\d{4}"]]], MC: ["377", "00", "(?:[3489]|6\\d)\\d{7}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["4"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[389]"]], ["(\\d)(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4 $5", ["6"], "0$1"]], "0"], MD: ["373", "00", "(?:[235-7]\\d|[89]0)\\d{6}", [8], [["(\\d{3})(\\d{5})", "$1 $2", ["[89]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["22|3"], "0$1"], ["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["[25-7]"], "0$1"]], "0"], ME: ["382", "00", "(?:20|[3-79]\\d)\\d{6}|80\\d{6,7}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[2-9]"], "0$1"]], "0"], MF: ["590", "00", "(?:590\\d|7090)\\d{5}|(?:69|80|9\\d)\\d{7}", [9], 0, "0", 0, 0, 0, 0, 0, [["590(?:0[079]|[14]3|[27][79]|3[03-7]|5[0-268]|87)\\d{4}"], ["(?:69(?:0\\d\\d|1(?:2[2-9]|3[0-5])|4(?:0[89]|1[2-6]|9\\d)|6(?:1[016-9]|5[0-4]|[67]\\d))|7090[0-4])\\d{4}"], ["80[0-5]\\d{6}"], 0, 0, 0, 0, 0, ["9(?:(?:39[5-7]|76[018])\\d|475[0-5])\\d{4}"]]], MG: ["261", "00", "[23]\\d{8}", [9], [["(\\d{2})(\\d{2})(\\d{3})(\\d{2})", "$1 $2 $3 $4", ["[23]"], "0$1"]], "0", 0, "([24-9]\\d{6})$|0", "20$1"], MH: ["692", "011", "329\\d{4}|(?:[256]\\d|45)\\d{5}", [7], [["(\\d{3})(\\d{4})", "$1-$2", ["[2-6]"]]], "1"], MK: ["389", "00", "[2-578]\\d{7}", [8], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["2|34[47]|4(?:[37]7|5[47]|64)"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[347]"], "0$1"], ["(\\d{3})(\\d)(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[58]"], "0$1"]], "0"], ML: ["223", "00", "[24-9]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[24-9]"]]]], MM: ["95", "00", "1\\d{5,7}|95\\d{6}|(?:[4-7]|9[0-46-9])\\d{6,8}|(?:2|8\\d)\\d{5,8}", [6, 7, 8, 9, 10], [["(\\d)(\\d{2})(\\d{3})", "$1 $2 $3", ["16|2"], "0$1"], ["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["4(?:[2-46]|5[3-5])|5|6(?:[1-689]|7[235-7])|7(?:[0-4]|5[2-7])|8[1-5]|(?:60|86)[23]"], "0$1"], ["(\\d)(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[12]|452|678|86", "[12]|452|6788|86"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[4-7]|8[1-35]"], "0$1"], ["(\\d)(\\d{3})(\\d{4,6})", "$1 $2 $3", ["9(?:2[0-4]|[35-9]|4[137-9])"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"], "0$1"], ["(\\d)(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["92"], "0$1"], ["(\\d)(\\d{5})(\\d{4})", "$1 $2 $3", ["9"], "0$1"]], "0"], MN: ["976", "001", "[12]\\d{7,9}|[5-9]\\d{7}", [8, 9, 10], [["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["[12]1"], "0$1"], ["(\\d{4})(\\d{4})", "$1 $2", ["[5-9]"]], ["(\\d{3})(\\d{5,6})", "$1 $2", ["[12]2[1-3]"], "0$1"], ["(\\d{4})(\\d{5,6})", "$1 $2", ["[12](?:27|3[2-8]|4[2-68]|5[1-4689])", "[12](?:27|3[2-8]|4[2-68]|5[1-4689])[0-3]"], "0$1"], ["(\\d{5})(\\d{4,5})", "$1 $2", ["[12]"], "0$1"]], "0"], MO: ["853", "00", "0800\\d{3}|(?:28|[68]\\d)\\d{6}", [7, 8], [["(\\d{4})(\\d{3})", "$1 $2", ["0"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[268]"]]]], MP: ["1", "011", "[58]\\d{9}|(?:67|90)0\\d{7}", [10], 0, "1", 0, "([2-9]\\d{6})$|1", "670$1", 0, "670"], MQ: ["596", "00", "(?:596\\d|7091)\\d{5}|(?:69|[89]\\d)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-79]|8(?:0[6-9]|[36])"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], MR: ["222", "00", "(?:[2-4]\\d\\d|800)\\d{5}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-48]"]]]], MS: ["1", "011", "(?:[58]\\d\\d|664|900)\\d{7}", [10], 0, "1", 0, "([34]\\d{6})$|1", "664$1", 0, "664"], MT: ["356", "00", "3550\\d{4}|(?:[2579]\\d\\d|800)\\d{5}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[2357-9]"]]]], MU: ["230", "0(?:0|[24-7]0|3[03])", "(?:[57]|8\\d\\d)\\d{7}|[2-468]\\d{6}", [7, 8, 10], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-46]|8[013]"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[57]"]], ["(\\d{5})(\\d{5})", "$1 $2", ["8"]]], 0, 0, 0, 0, 0, 0, 0, "020"], MV: ["960", "0(?:0|19)", "(?:800|9[0-57-9]\\d)\\d{7}|[34679]\\d{6}", [7, 10], [["(\\d{3})(\\d{4})", "$1-$2", ["[34679]"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[89]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], MW: ["265", "00", "(?:[1289]\\d|31|77)\\d{7}|1\\d{6}", [7, 9], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["1[2-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[137-9]"], "0$1"]], "0"], MX: ["52", "0[09]", "[2-9]\\d{9}", [10], [["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["33|5[56]|81"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[2-9]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], MY: ["60", "00", "1\\d{8,9}|(?:3\\d|[4-9])\\d{7}", [8, 9, 10], [["(\\d)(\\d{3})(\\d{4})", "$1-$2 $3", ["[4-79]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1-$2 $3", ["1(?:[02469]|[378][1-9]|53)|8", "1(?:[02469]|[37][1-9]|53|8(?:[1-46-9]|5[7-9]))|8"], "0$1"], ["(\\d)(\\d{4})(\\d{4})", "$1-$2 $3", ["3"], "0$1"], ["(\\d)(\\d{3})(\\d{2})(\\d{4})", "$1-$2-$3-$4", ["1(?:[367]|80)"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1-$2 $3", ["15"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4})", "$1-$2 $3", ["1"], "0$1"]], "0"], MZ: ["258", "00", "(?:2|8\\d)\\d{7}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2|8[2-79]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["8"]]]], NA: ["264", "00", "[68]\\d{7,8}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["88"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["6"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["87"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"], "0$1"]], "0"], NC: ["687", "00", "(?:050|[2-57-9]\\d\\d)\\d{3}", [6], [["(\\d{2})(\\d{2})(\\d{2})", "$1.$2.$3", ["[02-57-9]"]]]], NE: ["227", "00", "[027-9]\\d{7}", [8], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["08"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[089]|2[013]|7[0467]"]]]], NF: ["672", "00", "[13]\\d{5}", [6], [["(\\d{2})(\\d{4})", "$1 $2", ["1[0-3]"]], ["(\\d)(\\d{5})", "$1 $2", ["[13]"]]], 0, 0, "([0-258]\\d{4})$", "3$1"], NG: ["234", "009", "38\\d{6}|[78]\\d{9,13}|(?:20|9\\d)\\d{8}", [8, 10, 11, 12, 13, 14], [["(\\d{2})(\\d{3})(\\d{2,3})", "$1 $2 $3", ["3"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[7-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["20[129]"], "0$1"], ["(\\d{4})(\\d{2})(\\d{4})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{3})(\\d{4})(\\d{4,5})", "$1 $2 $3", ["[78]"], "0$1"], ["(\\d{3})(\\d{5})(\\d{5,6})", "$1 $2 $3", ["[78]"], "0$1"]], "0"], NI: ["505", "00", "(?:1800|[25-8]\\d{3})\\d{4}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[125-8]"]]]], NL: ["31", "00", "(?:[124-7]\\d\\d|3(?:[02-9]\\d|1[0-8]))\\d{6}|8\\d{6,9}|9\\d{6,10}|1\\d{4,5}", [5, 6, 7, 8, 9, 10, 11], [["(\\d{3})(\\d{4,7})", "$1 $2", ["[89]0"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["66"], "0$1"], ["(\\d)(\\d{8})", "$1 $2", ["6"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["1[16-8]|2[259]|3[124]|4[17-9]|5[124679]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[1-578]|91"], "0$1"], ["(\\d{3})(\\d{3})(\\d{5})", "$1 $2 $3", ["9"], "0$1"]], "0"], NO: ["47", "00", "(?:0|[2-9]\\d{3})\\d{4}", [5, 8], [["(\\d{3})(\\d{2})(\\d{3})", "$1 $2 $3", ["8"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[2-79]"]]], 0, 0, 0, 0, 0, "[02-689]|7[0-8]"], NP: ["977", "00", "(?:1\\d|9)\\d{9}|[1-9]\\d{7}", [8, 10, 11], [["(\\d)(\\d{7})", "$1-$2", ["1[2-6]"], "0$1"], ["(\\d{2})(\\d{6})", "$1-$2", ["1[01]|[2-8]|9(?:[1-59]|[67][2-6])"], "0$1"], ["(\\d{3})(\\d{7})", "$1-$2", ["9"]]], "0"], NR: ["674", "00", "(?:444|(?:55|8\\d)\\d|666)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[4-68]"]]]], NU: ["683", "00", "(?:[4-7]|888\\d)\\d{3}", [4, 7], [["(\\d{3})(\\d{4})", "$1 $2", ["8"]]]], NZ: ["64", "0(?:0|161)", "[1289]\\d{9}|50\\d{5}(?:\\d{2,3})?|[27-9]\\d{7,8}|(?:[34]\\d|6[0-35-9])\\d{6}|8\\d{4,6}", [5, 6, 7, 8, 9, 10], [["(\\d{2})(\\d{3,8})", "$1 $2", ["8[1-79]"], "0$1"], ["(\\d{3})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["50[036-8]|8|90", "50(?:[0367]|88)|8|90"], "0$1"], ["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["24|[346]|7[2-57-9]|9[2-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2(?:10|74)|[589]"], "0$1"], ["(\\d{2})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["1|2[028]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,5})", "$1 $2 $3", ["2(?:[169]|7[0-35-9])|7"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, "00"], OM: ["968", "00", "(?:1505|[279]\\d{3}|500)\\d{4}|800\\d{5,6}", [7, 8, 9], [["(\\d{3})(\\d{4,6})", "$1 $2", ["[58]"]], ["(\\d{2})(\\d{6})", "$1 $2", ["2"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[179]"]]]], PA: ["507", "00", "(?:00800|8\\d{3})\\d{6}|[68]\\d{7}|[1-57-9]\\d{6}", [7, 8, 10, 11], [["(\\d{3})(\\d{4})", "$1-$2", ["[1-57-9]"]], ["(\\d{4})(\\d{4})", "$1-$2", ["[68]"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"]]]], PE: ["51", "00|19(?:1[124]|77|90)00", "(?:[14-8]|9\\d)\\d{7}", [8, 9], [["(\\d{3})(\\d{5})", "$1 $2", ["80"], "(0$1)"], ["(\\d)(\\d{7})", "$1 $2", ["1"], "(0$1)"], ["(\\d{2})(\\d{6})", "$1 $2", ["[4-8]"], "(0$1)"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["9"]]], "0", 0, 0, 0, 0, 0, 0, "00", " Anexo "], PF: ["689", "00", "4\\d{5}(?:\\d{2})?|8\\d{7,8}", [6, 8, 9], [["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["44"]], ["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["4|8[7-9]"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"]]]], PG: ["675", "00|140[1-3]", "(?:180|[78]\\d{3})\\d{4}|(?:[2-589]\\d|64)\\d{5}", [7, 8], [["(\\d{3})(\\d{4})", "$1 $2", ["18|[2-69]|85"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[78]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], PH: ["63", "00", "(?:[2-7]|9\\d)\\d{8}|2\\d{5}|(?:1800|8)\\d{7,9}", [6, 8, 9, 10, 11, 12, 13], [["(\\d)(\\d{5})", "$1 $2", ["2"], "(0$1)"], ["(\\d{4})(\\d{4,6})", "$1 $2", ["3(?:23|39|46)|4(?:2[3-6]|[35]9|4[26]|76)|544|88[245]|(?:52|64|86)2", "3(?:230|397|461)|4(?:2(?:35|[46]4|51)|396|4(?:22|63)|59[347]|76[15])|5(?:221|446)|642[23]|8(?:622|8(?:[24]2|5[13]))"], "(0$1)"], ["(\\d{5})(\\d{4})", "$1 $2", ["346|4(?:27|9[35])|883", "3469|4(?:279|9(?:30|56))|8834"], "(0$1)"], ["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["2"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[3-7]|8[2-8]"], "(0$1)"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["[89]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"]], ["(\\d{4})(\\d{1,2})(\\d{3})(\\d{4})", "$1 $2 $3 $4", ["1"]]], "0"], PK: ["92", "00", "122\\d{6}|[24-8]\\d{10,11}|9(?:[013-9]\\d{8,10}|2(?:[01]\\d\\d|2(?:[06-8]\\d|1[01]))\\d{7})|(?:[2-8]\\d{3}|92(?:[0-7]\\d|8[1-9]))\\d{6}|[24-9]\\d{8}|[89]\\d{7}", [8, 9, 10, 11, 12], [["(\\d{3})(\\d{3})(\\d{2,7})", "$1 $2 $3", ["[89]0"], "0$1"], ["(\\d{4})(\\d{5})", "$1 $2", ["1"]], ["(\\d{3})(\\d{6,7})", "$1 $2", ["2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:2[2-8]|3[27-9]|4[2-6]|6[3569]|9[25-8])", "9(?:2[3-8]|98)|(?:2(?:3[2358]|4[2-4]|9[2-8])|45[3479]|54[2-467]|60[468]|72[236]|8(?:2[2-689]|3[23578]|4[3478]|5[2356])|9(?:22|3[27-9]|4[2-6]|6[3569]|9[25-7]))[2-9]"], "(0$1)"], ["(\\d{2})(\\d{7,8})", "$1 $2", ["(?:2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91)[2-9]"], "(0$1)"], ["(\\d{5})(\\d{5})", "$1 $2", ["58"], "(0$1)"], ["(\\d{3})(\\d{7})", "$1 $2", ["3"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["2[125]|4[0-246-9]|5[1-35-7]|6[1-8]|7[14]|8[16]|91"], "(0$1)"], ["(\\d{3})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["[24-9]"], "(0$1)"]], "0"], PL: ["48", "00", "(?:6|8\\d\\d)\\d{7}|[1-9]\\d{6}(?:\\d{2})?|[26]\\d{5}", [6, 7, 8, 9, 10], [["(\\d{5})", "$1", ["19"]], ["(\\d{3})(\\d{3})", "$1 $2", ["11|20|64"]], ["(\\d{2})(\\d{2})(\\d{3})", "$1 $2 $3", ["(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])1", "(?:1[2-8]|2[2-69]|3[2-4]|4[1-468]|5[24-689]|6[1-3578]|7[14-7]|8[1-79]|9[145])19"]], ["(\\d{3})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["64"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["21|39|45|5[0137]|6[0469]|7[02389]|8(?:0[14]|8)"]], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["1[2-8]|[2-7]|8[1-79]|9[145]"]], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["8"]]]], PM: ["508", "00", "[45]\\d{5}|(?:708|8\\d\\d)\\d{6}", [6, 9], [["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["[45]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["7"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"], "0$1"]], "0"], PR: ["1", "011", "(?:[589]\\d\\d|787)\\d{7}", [10], 0, "1", 0, 0, 0, 0, "787|939"], PS: ["970", "00", "[2489]2\\d{6}|(?:1\\d|5)\\d{8}", [8, 9, 10], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["[2489]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["5"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1"]]], "0"], PT: ["351", "00", "1693\\d{5}|(?:[26-9]\\d|30)\\d{7}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["2[12]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["16|[236-9]"]]]], PW: ["680", "01[12]", "(?:[24-8]\\d\\d|345|900)\\d{4}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-9]"]]]], PY: ["595", "00", "59\\d{4,6}|9\\d{5,10}|(?:[2-46-8]\\d|5[0-8])\\d{4,7}", [6, 7, 8, 9, 10, 11], [["(\\d{3})(\\d{3,6})", "$1 $2", ["[2-9]0"], "0$1"], ["(\\d{2})(\\d{5})", "$1 $2", ["[26]1|3[289]|4[1246-8]|7[1-3]|8[1-36]"], "(0$1)"], ["(\\d{3})(\\d{4,5})", "$1 $2", ["2[279]|3[13-5]|4[359]|5|6(?:[34]|7[1-46-8])|7[46-8]|85"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2[14-68]|3[26-9]|4[1246-8]|6(?:1|75)|7[1-35]|8[1-36]"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["87"]], ["(\\d{3})(\\d{6})", "$1 $2", ["9(?:[5-79]|8[1-7])"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-8]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["9"]]], "0"], QA: ["974", "00", "800\\d{4}|(?:2|800)\\d{6}|(?:0080|[3-7])\\d{7}", [7, 8, 9, 11], [["(\\d{3})(\\d{4})", "$1 $2", ["2[16]|8"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[3-7]"]]]], RE: ["262", "00", "709\\d{6}|(?:26|[689]\\d)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[26-9]"], "0$1"]], "0", 0, 0, 0, 0, 0, [["26(?:2\\d\\d|3(?:0\\d|1[0-6]))\\d{4}"], ["(?:69(?:2\\d\\d|3(?:[06][0-6]|1[013]|2[0-2]|3[0-39]|4\\d|5[0-5]|7[0-37]|8[0-8]|9[0-479]))|7092[0-3])\\d{4}"], ["80\\d{7}"], ["89[1-37-9]\\d{6}"], 0, 0, 0, 0, ["9(?:399[0-3]|479[0-5]|76(?:2[278]|3[0-37]))\\d{4}"], ["8(?:1[019]|2[0156]|84|90)\\d{6}"]]], RO: ["40", "00", "(?:[236-8]\\d|90)\\d{7}|[23]\\d{5}", [6, 9], [["(\\d{3})(\\d{3})", "$1 $2", ["2[3-6]", "2[3-6]\\d9"], "0$1"], ["(\\d{2})(\\d{4})", "$1 $2", ["219|31"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[23]1"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[236-9]"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, 0, " int "], RS: ["381", "00", "38[02-9]\\d{6,9}|6\\d{7,9}|90\\d{4,8}|38\\d{5,6}|(?:7\\d\\d|800)\\d{3,9}|(?:[12]\\d|3[0-79])\\d{5,10}", [6, 7, 8, 9, 10, 11, 12], [["(\\d{3})(\\d{3,9})", "$1 $2", ["(?:2[389]|39)0|[7-9]"], "0$1"], ["(\\d{2})(\\d{5,10})", "$1 $2", ["[1-36]"], "0$1"]], "0"], RU: ["7", "810", "8\\d{13}|[347-9]\\d{9}", [10, 14], [["(\\d{4})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["7(?:1[0-8]|2[1-9])", "7(?:1(?:[0-356]2|4[29]|7|8[27])|2(?:1[23]|[2-9]2))", "7(?:1(?:[0-356]2|4[29]|7|8[27])|2(?:13[03-69]|62[013-9]))|72[1-57-9]2"], "8 ($1)", 1], ["(\\d{5})(\\d)(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["7(?:1[0-68]|2[1-9])", "7(?:1(?:[06][3-6]|[18]|2[35]|[3-5][3-5])|2(?:[13][3-5]|[24-689]|7[457]))", "7(?:1(?:0(?:[356]|4[023])|[18]|2(?:3[013-9]|5)|3[45]|43[013-79]|5(?:3[1-8]|4[1-7]|5)|6(?:3[0-35-9]|[4-6]))|2(?:1(?:3[178]|[45])|[24-689]|3[35]|7[457]))|7(?:14|23)4[0-8]|71(?:33|45)[1-79]"], "8 ($1)", 1], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["7"], "8 ($1)", 1], ["(\\d{3})(\\d{3})(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["[349]|8(?:[02-7]|1[1-8])"], "8 ($1)", 1], ["(\\d{4})(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["8"], "8 ($1)"]], "8", 0, 0, 0, 0, "3[04-689]|[489]", 0, "8~10"], RW: ["250", "00", "(?:06|[27]\\d\\d|[89]00)\\d{6}", [8, 9], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["0"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["2"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[7-9]"], "0$1"]], "0"], SA: ["966", "00", "92\\d{7}|(?:[15]|8\\d)\\d{8}", [9, 10], [["(\\d{4})(\\d{5})", "$1 $2", ["9"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["5"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["81"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"]]], "0"], SB: ["677", "0[01]", "[6-9]\\d{6}|[1-6]\\d{4}", [5, 7], [["(\\d{2})(\\d{5})", "$1 $2", ["6[89]|7|8[4-9]|9(?:[1-8]|9[0-8])"]]]], SC: ["248", "010|0[0-2]", "(?:[2489]\\d|64)\\d{5}", [7], [["(\\d)(\\d{3})(\\d{3})", "$1 $2 $3", ["[246]|9[57]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], SD: ["249", "00", "[19]\\d{8}", [9], [["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[19]"], "0$1"]], "0"], SE: ["46", "00", "(?:[26]\\d\\d|9)\\d{9}|[1-9]\\d{8}|[1-689]\\d{7}|[1-4689]\\d{6}|2\\d{5}", [6, 7, 8, 9, 10, 12], [["(\\d{2})(\\d{2,3})(\\d{2})", "$1-$2 $3", ["20"], "0$1", 0, "$1 $2 $3"], ["(\\d{3})(\\d{4})", "$1-$2", ["9(?:00|39|44|9)"], "0$1", 0, "$1 $2"], ["(\\d{2})(\\d{3})(\\d{2})", "$1-$2 $3", ["[12][136]|3[356]|4[0246]|6[03]|90[1-9]"], "0$1", 0, "$1 $2 $3"], ["(\\d)(\\d{2,3})(\\d{2})(\\d{2})", "$1-$2 $3 $4", ["8"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{3})(\\d{2,3})(\\d{2})", "$1-$2 $3", ["1[2457]|2(?:[247-9]|5[0138])|3[0247-9]|4[1357-9]|5[0-35-9]|6(?:[125689]|4[02-57]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"], "0$1", 0, "$1 $2 $3"], ["(\\d{3})(\\d{2,3})(\\d{3})", "$1-$2 $3", ["9(?:00|39|44)"], "0$1", 0, "$1 $2 $3"], ["(\\d{2})(\\d{2,3})(\\d{2})(\\d{2})", "$1-$2 $3 $4", ["1[13689]|2[0136]|3[1356]|4[0246]|54|6[03]|90[1-9]"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1-$2 $3 $4", ["10|7"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d)(\\d{3})(\\d{3})(\\d{2})", "$1-$2 $3 $4", ["8"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1-$2 $3 $4", ["[13-5]|2(?:[247-9]|5[0138])|6(?:[124-689]|7[0-2])|9(?:[125-8]|3[02-5]|4[0-3])"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{3})(\\d{2})(\\d{2})(\\d{3})", "$1-$2 $3 $4", ["9"], "0$1", 0, "$1 $2 $3 $4"], ["(\\d{3})(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1-$2 $3 $4 $5", ["[26]"], "0$1", 0, "$1 $2 $3 $4 $5"]], "0"], SG: ["65", "0[0-3]\\d", "(?:(?:1\\d|8)\\d\\d|7000)\\d{7}|[3689]\\d{7}", [8, 10, 11], [["(\\d{4})(\\d{4})", "$1 $2", ["[369]|8(?:0[1-9]|[1-9])"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"]], ["(\\d{4})(\\d{4})(\\d{3})", "$1 $2 $3", ["7"]], ["(\\d{4})(\\d{3})(\\d{4})", "$1 $2 $3", ["1"]]]], SH: ["290", "00", "(?:[256]\\d|8)\\d{3}", [4, 5], 0, 0, 0, 0, 0, 0, "[256]"], SI: ["386", "00|10(?:22|66|88|99)", "[1-7]\\d{7}|8\\d{4,7}|90\\d{4,6}", [5, 6, 7, 8], [["(\\d{2})(\\d{3,6})", "$1 $2", ["8[09]|9"], "0$1"], ["(\\d{3})(\\d{5})", "$1 $2", ["59|8"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[37][01]|4[0139]|51|6"], "0$1"], ["(\\d)(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[1-57]"], "(0$1)"]], "0", 0, 0, 0, 0, 0, 0, "00"], SJ: ["47", "00", "0\\d{4}|(?:[489]\\d|79)\\d{6}", [5, 8], 0, 0, 0, 0, 0, 0, "79"], SK: ["421", "00", "[2-689]\\d{8}|[2-59]\\d{6}|[2-5]\\d{5}", [6, 7, 9], [["(\\d)(\\d{2})(\\d{3,4})", "$1 $2 $3", ["21"], "0$1"], ["(\\d{2})(\\d{2})(\\d{2,3})", "$1 $2 $3", ["[3-5][1-8]1", "[3-5][1-8]1[67]"], "0$1"], ["(\\d)(\\d{3})(\\d{3})(\\d{2})", "$1/$2 $3 $4", ["2"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[689]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1/$2 $3 $4", ["[3-5]"], "0$1"]], "0"], SL: ["232", "00", "(?:[237-9]\\d|66)\\d{6}", [8], [["(\\d{2})(\\d{6})", "$1 $2", ["[236-9]"], "(0$1)"]], "0"], SM: ["378", "00", "(?:0549|[5-7]\\d)\\d{6}", [8, 10], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[5-7]"]], ["(\\d{4})(\\d{6})", "$1 $2", ["0"]]], 0, 0, "([89]\\d{5})$", "0549$1"], SN: ["221", "00", "(?:[378]\\d|93)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"]], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[379]"]]]], SO: ["252", "00", "[346-9]\\d{8}|[12679]\\d{7}|[1-5]\\d{6}|[1348]\\d{5}", [6, 7, 8, 9], [["(\\d{2})(\\d{4})", "$1 $2", ["8[125]"]], ["(\\d{6})", "$1", ["[134]"]], ["(\\d)(\\d{6})", "$1 $2", ["[15]|2[0-79]|3[0-46-8]|4[0-7]"]], ["(\\d)(\\d{7})", "$1 $2", ["(?:2|90)4|[67]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[348]|64|79|90"]], ["(\\d{2})(\\d{5,7})", "$1 $2", ["1|28|6[0-35-9]|7[67]|9[2-9]"]]], "0"], SR: ["597", "00", "(?:[2-5]|68|[78]\\d)\\d{5}", [6, 7], [["(\\d{2})(\\d{2})(\\d{2})", "$1-$2-$3", ["56"]], ["(\\d{3})(\\d{3})", "$1-$2", ["[2-5]"]], ["(\\d{3})(\\d{4})", "$1-$2", ["[6-8]"]]]], SS: ["211", "00", "[19]\\d{8}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[19]"], "0$1"]], "0"], ST: ["239", "00", "(?:22|9\\d)\\d{5}", [7], [["(\\d{3})(\\d{4})", "$1 $2", ["[29]"]]]], SV: ["503", "00", "[267]\\d{7}|(?:80\\d|900)\\d{4}(?:\\d{4})?", [7, 8, 11], [["(\\d{3})(\\d{4})", "$1 $2", ["[89]"]], ["(\\d{4})(\\d{4})", "$1 $2", ["[267]"]], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["[89]"]]]], SX: ["1", "011", "7215\\d{6}|(?:[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "(5\\d{6})$|1", "721$1", 0, "721"], SY: ["963", "00", "[1-359]\\d{8}|[1-5]\\d{7}", [8, 9], [["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[1-4]|5[1-3]"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[59]"], "0$1", 1]], "0"], SZ: ["268", "00", "0800\\d{4}|(?:[237]\\d|900)\\d{6}", [8, 9], [["(\\d{4})(\\d{4})", "$1 $2", ["[0237]"]], ["(\\d{5})(\\d{4})", "$1 $2", ["9"]]]], TA: ["290", "00", "8\\d{3}", [4], 0, 0, 0, 0, 0, 0, "8"], TC: ["1", "011", "(?:[58]\\d\\d|649|900)\\d{7}", [10], 0, "1", 0, "([2-479]\\d{6})$|1", "649$1", 0, "649"], TD: ["235", "00|16", "(?:22|[689]\\d|77)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[26-9]"]]], 0, 0, 0, 0, 0, 0, 0, "00"], TG: ["228", "00", "[279]\\d{7}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[279]"]]]], TH: ["66", "00[1-9]", "(?:001800|[2-57]|[689]\\d)\\d{7}|1\\d{7,9}", [8, 9, 10, 13], [["(\\d)(\\d{3})(\\d{4})", "$1 $2 $3", ["2"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[13-9]"], "0$1"], ["(\\d{4})(\\d{3})(\\d{3})", "$1 $2 $3", ["1"]]], "0"], TJ: ["992", "810", "[0-57-9]\\d{8}", [9], [["(\\d{6})(\\d)(\\d{2})", "$1 $2 $3", ["331", "3317"]], ["(\\d{3})(\\d{2})(\\d{4})", "$1 $2 $3", ["44[02-479]|[34]7"]], ["(\\d{4})(\\d)(\\d{4})", "$1 $2 $3", ["3(?:[1245]|3[12])"]], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[0-57-9]"]]], 0, 0, 0, 0, 0, 0, 0, "8~10"], TK: ["690", "00", "[2-47]\\d{3,6}", [4, 5, 6, 7]], TL: ["670", "00", "7\\d{7}|(?:[2-47]\\d|[89]0)\\d{5}", [7, 8], [["(\\d{3})(\\d{4})", "$1 $2", ["[2-489]|70"]], ["(\\d{4})(\\d{4})", "$1 $2", ["7"]]]], TM: ["993", "810", "(?:[1-6]\\d|71)\\d{6}", [8], [["(\\d{2})(\\d{2})(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["12"], "(8 $1)"], ["(\\d{3})(\\d)(\\d{2})(\\d{2})", "$1 $2-$3-$4", ["[1-5]"], "(8 $1)"], ["(\\d{2})(\\d{6})", "$1 $2", ["[67]"], "8 $1"]], "8", 0, 0, 0, 0, 0, 0, "8~10"], TN: ["216", "00", "[2-57-9]\\d{7}", [8], [["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-57-9]"]]]], TO: ["676", "00", "(?:0800|(?:[5-8]\\d\\d|999)\\d)\\d{3}|[2-8]\\d{4}", [5, 7], [["(\\d{2})(\\d{3})", "$1-$2", ["[2-4]|50|6[09]|7[0-24-69]|8[05]"]], ["(\\d{4})(\\d{3})", "$1 $2", ["0"]], ["(\\d{3})(\\d{4})", "$1 $2", ["[5-9]"]]]], TR: ["90", "00", "4\\d{6}|8\\d{11,12}|(?:[2-58]\\d\\d|900)\\d{7}", [7, 10, 12, 13], [["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["512|8[01589]|90"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["5(?:[0-59]|61)", "5(?:[0-59]|61[06])", "5(?:[0-59]|61[06]1)"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[24][1-8]|3[1-9]"], "(0$1)", 1], ["(\\d{3})(\\d{3})(\\d{6,7})", "$1 $2 $3", ["80"], "0$1", 1]], "0"], TT: ["1", "011", "(?:[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([2-46-8]\\d{6})$|1", "868$1", 0, "868"], TV: ["688", "00", "(?:2|7\\d\\d|90)\\d{4}", [5, 6, 7], [["(\\d{2})(\\d{3})", "$1 $2", ["2"]], ["(\\d{2})(\\d{4})", "$1 $2", ["90"]], ["(\\d{2})(\\d{5})", "$1 $2", ["7"]]]], TW: ["886", "0(?:0[25-79]|19)", "[2-689]\\d{8}|7\\d{9,10}|[2-8]\\d{7}|2\\d{6}", [7, 8, 9, 10, 11], [["(\\d{2})(\\d)(\\d{4})", "$1 $2 $3", ["202"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[258]0"], "0$1"], ["(\\d)(\\d{3,4})(\\d{4})", "$1 $2 $3", ["[23568]|4(?:0[02-48]|[1-47-9])|7[1-9]", "[23568]|4(?:0[2-48]|[1-47-9])|(?:400|7)[1-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[49]"], "0$1"], ["(\\d{2})(\\d{4})(\\d{4,5})", "$1 $2 $3", ["7"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, 0, "#"], TZ: ["255", "00[056]", "(?:[25-8]\\d|41|90)\\d{7}", [9], [["(\\d{3})(\\d{2})(\\d{4})", "$1 $2 $3", ["[89]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[24]"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["5"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[67]"], "0$1"]], "0"], UA: ["380", "00", "[89]\\d{9}|[3-9]\\d{8}", [9, 10], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["6[12][29]|(?:3[1-8]|4[136-8]|5[12457]|6[49])2|(?:56|65)[24]", "6[12][29]|(?:35|4[1378]|5[12457]|6[49])2|(?:56|65)[24]|(?:3[1-46-8]|46)2[013-9]"], "0$1"], ["(\\d{4})(\\d{5})", "$1 $2", ["3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6[0135689]|7[4-6])|6(?:[12][3-7]|[459])", "3[1-8]|4(?:[1367]|[45][6-9]|8[4-6])|5(?:[1-5]|6(?:[015689]|3[02389])|7[4-6])|6(?:[12][3-7]|[459])"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[3-7]|89|9[1-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[89]"], "0$1"]], "0", 0, 0, 0, 0, 0, 0, "0~0"], UG: ["256", "00[057]", "800\\d{6}|(?:[29]0|[347]\\d)\\d{7}", [9], [["(\\d{4})(\\d{5})", "$1 $2", ["202", "2024"], "0$1"], ["(\\d{3})(\\d{6})", "$1 $2", ["[27-9]|4(?:6[45]|[7-9])"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["[34]"], "0$1"]], "0"], US: ["1", "011", "[2-9]\\d{9}|3\\d{6}", [10], [["(\\d{3})(\\d{4})", "$1-$2", ["310"], 0, 1], ["(\\d{3})(\\d{3})(\\d{4})", "($1) $2-$3", ["[2-9]"], 0, 1, "$1-$2-$3"]], "1", 0, 0, 0, 0, 0, [["(?:3052(?:0[0-8]|[1-9]\\d)|5056(?:[0-35-9]\\d|4[468]))\\d{4}|(?:2742|305[3-9]|472[247-9]|505[2-57-9]|983[2-47-9])\\d{6}|(?:2(?:0[1-35-9]|1[02-9]|2[03-57-9]|3[1459]|4[08]|5[1-46]|6[0279]|7[0269]|8[13])|3(?:0[1-47-9]|1[02-9]|2[0135-79]|3[0-24679]|4[167]|5[0-2]|6[01349]|8[056])|4(?:0[124-9]|1[02-579]|2[3-5]|3[0245]|4[023578]|58|6[349]|7[0589]|8[04])|5(?:0[1-47-9]|1[0235-8]|20|3[0149]|4[01]|5[179]|6[1-47]|7[0-5]|8[0256])|6(?:0[1-35-9]|1[024-9]|2[03689]|3[016]|4[0156]|5[01679]|6[0-279]|78|8[0-29])|7(?:0[1-46-8]|1[2-9]|2[04-8]|3[0-247]|4[037]|5[47]|6[02359]|7[0-59]|8[156])|8(?:0[1-68]|1[02-8]|2[068]|3[0-2589]|4[03578]|5[046-9]|6[02-5]|7[028])|9(?:0[1346-9]|1[02-9]|2[0589]|3[0146-8]|4[01357-9]|5[12469]|7[0-389]|8[04-69]))[2-9]\\d{6}"], [""], ["8(?:00|33|44|55|66|77|88)[2-9]\\d{6}"], ["900[2-9]\\d{6}"], ["52(?:3(?:[2-46-9][02-9]\\d|5(?:[02-46-9]\\d|5[0-46-9]))|4(?:[2-478][02-9]\\d|5(?:[034]\\d|2[024-9]|5[0-46-9])|6(?:0[1-9]|[2-9]\\d)|9(?:[05-9]\\d|2[0-5]|49)))\\d{4}|52[34][2-9]1[02-9]\\d{4}|5(?:00|2[125-9]|33|44|66|77|88)[2-9]\\d{6}"], 0, 0, 0, ["305209\\d{4}"]]], UY: ["598", "0(?:0|1[3-9]\\d)", "0004\\d{2,9}|[1249]\\d{7}|(?:[49]\\d|80)\\d{5}", [6, 7, 8, 9, 10, 11, 12, 13], [["(\\d{3})(\\d{3,4})", "$1 $2", ["0"]], ["(\\d{3})(\\d{4})", "$1 $2", ["[49]0|8"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["9"], "0$1"], ["(\\d{4})(\\d{4})", "$1 $2", ["[124]"]], ["(\\d{3})(\\d{3})(\\d{2,4})", "$1 $2 $3", ["0"]], ["(\\d{3})(\\d{3})(\\d{3})(\\d{2,4})", "$1 $2 $3 $4", ["0"]]], "0", 0, 0, 0, 0, 0, 0, "00", " int. "], UZ: ["998", "00", "(?:20|33|[5-9]\\d)\\d{7}", [9], [["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["[235-9]"]]]], VA: ["39", "00", "0\\d{5,10}|3[0-8]\\d{7,10}|55\\d{8}|8\\d{5}(?:\\d{2,4})?|(?:1\\d|39)\\d{7,8}", [6, 7, 8, 9, 10, 11, 12], 0, 0, 0, 0, 0, 0, "06698"], VC: ["1", "011", "(?:[58]\\d\\d|784|900)\\d{7}", [10], 0, "1", 0, "([2-7]\\d{6})$|1", "784$1", 0, "784"], VE: ["58", "00", "[68]00\\d{7}|(?:[24]\\d|[59]0)\\d{8}", [10], [["(\\d{3})(\\d{7})", "$1-$2", ["[24-689]"], "0$1"]], "0"], VG: ["1", "011", "(?:284|[58]\\d\\d|900)\\d{7}", [10], 0, "1", 0, "([2-578]\\d{6})$|1", "284$1", 0, "284"], VI: ["1", "011", "[58]\\d{9}|(?:34|90)0\\d{7}", [10], 0, "1", 0, "([2-9]\\d{6})$|1", "340$1", 0, "340"], VN: ["84", "00", "[12]\\d{9}|[135-9]\\d{8}|[16]\\d{7}|[16-8]\\d{6}", [7, 8, 9, 10], [["(\\d{2})(\\d{5})", "$1 $2", ["80"], "0$1", 1], ["(\\d{4})(\\d{4,6})", "$1 $2", ["1"], 0, 1], ["(\\d{2})(\\d{3})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["6"], "0$1", 1], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[357-9]"], "0$1", 1], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["2[48]"], "0$1", 1], ["(\\d{3})(\\d{4})(\\d{3})", "$1 $2 $3", ["2"], "0$1", 1]], "0"], VU: ["678", "00", "[57-9]\\d{6}|(?:[238]\\d|48)\\d{3}", [5, 7], [["(\\d{3})(\\d{4})", "$1 $2", ["[57-9]"]]]], WF: ["681", "00", "(?:40|72|8\\d{4})\\d{4}|[89]\\d{5}", [6, 9], [["(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3", ["[47-9]"]], ["(\\d{3})(\\d{2})(\\d{2})(\\d{2})", "$1 $2 $3 $4", ["8"]]]], WS: ["685", "0", "(?:[2-6]|8\\d{5})\\d{4}|[78]\\d{6}|[68]\\d{5}", [5, 6, 7, 10], [["(\\d{5})", "$1", ["[2-5]|6[1-9]"]], ["(\\d{3})(\\d{3,7})", "$1 $2", ["[68]"]], ["(\\d{2})(\\d{5})", "$1 $2", ["7"]]]], XK: ["383", "00", "2\\d{7,8}|3\\d{7,11}|(?:4\\d\\d|[89]00)\\d{5}", [8, 9, 10, 11, 12], [["(\\d{3})(\\d{5})", "$1 $2", ["[89]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3})", "$1 $2 $3", ["[2-4]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["2|39"], "0$1"], ["(\\d{2})(\\d{7,10})", "$1 $2", ["3"], "0$1"]], "0"], YE: ["967", "00", "(?:1|7\\d)\\d{7}|[1-7]\\d{6}", [7, 8, 9], [["(\\d)(\\d{3})(\\d{3,4})", "$1 $2 $3", ["[1-6]|7(?:[24-6]|8[0-7])"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["7"], "0$1"]], "0"], YT: ["262", "00", "7093\\d{5}|(?:80|9\\d)\\d{7}|(?:26|63)9\\d{6}", [9], 0, "0", 0, 0, 0, 0, 0, [["269(?:0[0-467]|15|5[0-4]|6\\d|[78]0)\\d{4}"], ["(?:639(?:0[0-79]|1[019]|[267]\\d|3[09]|40|5[05-9]|9[04-79])|7093[5-7])\\d{4}"], ["80\\d{7}"], 0, 0, 0, 0, 0, ["9(?:(?:39|47)8[01]|769\\d)\\d{4}"]]], ZA: ["27", "00", "[1-79]\\d{8}|8\\d{4,9}", [5, 6, 7, 8, 9, 10], [["(\\d{2})(\\d{3,4})", "$1 $2", ["8[1-4]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{2,3})", "$1 $2 $3", ["8[1-4]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["860"], "0$1"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["[1-9]"], "0$1"], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["8"], "0$1"]], "0"], ZM: ["260", "00", "800\\d{6}|(?:21|63|[79]\\d)\\d{7}", [9], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[28]"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["[79]"], "0$1"]], "0"], ZW: ["263", "00", "2(?:[0-57-9]\\d{6,8}|6[0-24-9]\\d{6,7})|[38]\\d{9}|[35-8]\\d{8}|[3-6]\\d{7}|[1-689]\\d{6}|[1-3569]\\d{5}|[1356]\\d{4}", [5, 6, 7, 8, 9, 10], [["(\\d{3})(\\d{3,5})", "$1 $2", ["2(?:0[45]|2[278]|[49]8)|3(?:[09]8|17)|6(?:[29]8|37|75)|[23][78]|(?:33|5[15]|6[68])[78]"], "0$1"], ["(\\d)(\\d{3})(\\d{2,4})", "$1 $2 $3", ["[49]"], "0$1"], ["(\\d{3})(\\d{4})", "$1 $2", ["80"], "0$1"], ["(\\d{2})(\\d{7})", "$1 $2", ["24|8[13-59]|(?:2[05-79]|39|5[45]|6[15-8])2", "2(?:02[014]|4|[56]20|[79]2)|392|5(?:42|525)|6(?:[16-8]21|52[013])|8[13-59]"], "(0$1)"], ["(\\d{2})(\\d{3})(\\d{4})", "$1 $2 $3", ["7"], "0$1"], ["(\\d{3})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["2(?:1[39]|2[0157]|[378]|[56][14])|3(?:12|29)", "2(?:1[39]|2[0157]|[378]|[56][14])|3(?:123|29)"], "0$1"], ["(\\d{4})(\\d{6})", "$1 $2", ["8"], "0$1"], ["(\\d{2})(\\d{3,5})", "$1 $2", ["1|2(?:0[0-36-9]|12|29|[56])|3(?:1[0-689]|[24-6])|5(?:[0236-9]|1[2-4])|6(?:[013-59]|7[0-46-9])|(?:33|55|6[68])[0-69]|(?:29|3[09]|62)[0-79]"], "0$1"], ["(\\d{2})(\\d{3})(\\d{3,4})", "$1 $2 $3", ["29[013-9]|39|54"], "0$1"], ["(\\d{4})(\\d{3,5})", "$1 $2", ["(?:25|54)8", "258|5483"], "0$1"]], "0"] }, nonGeographic: { 800: ["800", 0, "(?:00|[1-9]\\d)\\d{6}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["\\d"]]], 0, 0, 0, 0, 0, 0, [0, 0, ["(?:00|[1-9]\\d)\\d{6}"]]], 808: ["808", 0, "[1-9]\\d{7}", [8], [["(\\d{4})(\\d{4})", "$1 $2", ["[1-9]"]]], 0, 0, 0, 0, 0, 0, [0, 0, 0, 0, 0, 0, 0, 0, 0, ["[1-9]\\d{7}"]]], 870: ["870", 0, "7\\d{11}|[235-7]\\d{8}", [9, 12], [["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["[235-7]"]]], 0, 0, 0, 0, 0, 0, [0, ["(?:[356]|774[45])\\d{8}|7[6-8]\\d{7}"], 0, 0, 0, 0, 0, 0, ["2\\d{8}", [9]]]], 878: ["878", 0, "10\\d{10}", [12], [["(\\d{2})(\\d{5})(\\d{5})", "$1 $2 $3", ["1"]]], 0, 0, 0, 0, 0, 0, [0, 0, 0, 0, 0, 0, 0, 0, ["10\\d{10}"]]], 881: ["881", 0, "6\\d{9}|[0-36-9]\\d{8}", [9, 10], [["(\\d)(\\d{3})(\\d{5})", "$1 $2 $3", ["[0-37-9]"]], ["(\\d)(\\d{3})(\\d{5,6})", "$1 $2 $3", ["6"]]], 0, 0, 0, 0, 0, 0, [0, ["6\\d{9}|[0-36-9]\\d{8}"]]], 882: ["882", 0, "[13]\\d{6}(?:\\d{2,5})?|[19]\\d{7}|(?:[25]\\d\\d|4)\\d{7}(?:\\d{2})?", [7, 8, 9, 10, 11, 12], [["(\\d{2})(\\d{5})", "$1 $2", ["16|342"]], ["(\\d{2})(\\d{6})", "$1 $2", ["49"]], ["(\\d{2})(\\d{2})(\\d{4})", "$1 $2 $3", ["1[36]|9"]], ["(\\d{2})(\\d{4})(\\d{3})", "$1 $2 $3", ["3[23]"]], ["(\\d{2})(\\d{3,4})(\\d{4})", "$1 $2 $3", ["16"]], ["(\\d{2})(\\d{4})(\\d{4})", "$1 $2 $3", ["10|23|3(?:[15]|4[57])|4|51"]], ["(\\d{3})(\\d{4})(\\d{4})", "$1 $2 $3", ["34"]], ["(\\d{2})(\\d{4,5})(\\d{5})", "$1 $2 $3", ["[1-35]"]]], 0, 0, 0, 0, 0, 0, [0, ["342\\d{4}|(?:337|49)\\d{6}|(?:3(?:2|47|7\\d{3})|50\\d{3})\\d{7}", [7, 8, 9, 10, 12]], 0, 0, 0, ["348[57]\\d{7}", [11]], 0, 0, ["1(?:3(?:0[0347]|[13][0139]|2[035]|4[013568]|6[0459]|7[06]|8[15-8]|9[0689])\\d{4}|6\\d{5,10})|(?:345\\d|9[89])\\d{6}|(?:10|2(?:3|85\\d)|3(?:[15]|[69]\\d\\d)|4[15-8]|51)\\d{8}"]]], 883: ["883", 0, "(?:[1-4]\\d|51)\\d{6,10}", [8, 9, 10, 11, 12], [["(\\d{3})(\\d{3})(\\d{2,8})", "$1 $2 $3", ["[14]|2[24-689]|3[02-689]|51[24-9]"]], ["(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3", ["510"]], ["(\\d{3})(\\d{3})(\\d{4})", "$1 $2 $3", ["21"]], ["(\\d{4})(\\d{4})(\\d{4})", "$1 $2 $3", ["51[13]"]], ["(\\d{3})(\\d{3})(\\d{3})(\\d{3})", "$1 $2 $3 $4", ["[235]"]]], 0, 0, 0, 0, 0, 0, [0, 0, 0, 0, 0, 0, 0, 0, ["(?:2(?:00\\d\\d|10)|(?:370[1-9]|51\\d0)\\d)\\d{7}|51(?:00\\d{5}|[24-9]0\\d{4,7})|(?:1[0-79]|2[24-689]|3[02-689]|4[0-4])0\\d{5,9}"]]], 888: ["888", 0, "\\d{11}", [11], [["(\\d{3})(\\d{3})(\\d{5})", "$1 $2 $3"]], 0, 0, 0, 0, 0, 0, [0, 0, 0, 0, 0, 0, ["\\d{11}"]]], 979: ["979", 0, "[1359]\\d{8}", [9], [["(\\d)(\\d{4})(\\d{4})", "$1 $2 $3", ["[1359]"]]], 0, 0, 0, 0, 0, 0, [0, 0, 0, ["[1359]\\d{8}"]]] } };
function ea(t, e) {
  var n = Array.prototype.slice.call(e);
  return n.push(Q1), t.apply(this, n);
}
function Zn(t) {
  "@babel/helpers - typeof";
  return Zn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Zn(t);
}
function ki(t, e, n) {
  return Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function Oi(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function Ii(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), e && gt(t, e);
}
function Ai(t) {
  var e = na();
  return function() {
    var r = vt(t), a;
    if (e) {
      var i = vt(this).constructor;
      a = Reflect.construct(r, arguments, i);
    } else
      a = r.apply(this, arguments);
    return Fi(this, a);
  };
}
function Fi(t, e) {
  if (e && (Zn(e) === "object" || typeof e == "function"))
    return e;
  if (e !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return ta(t);
}
function ta(t) {
  if (t === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return t;
}
function Bn(t) {
  var e = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
  return Bn = function(r) {
    if (r === null || !Ri(r)) return r;
    if (typeof r != "function")
      throw new TypeError("Super expression must either be null or a function");
    if (typeof e < "u") {
      if (e.has(r)) return e.get(r);
      e.set(r, a);
    }
    function a() {
      return Jt(r, arguments, vt(this).constructor);
    }
    return a.prototype = Object.create(r.prototype, { constructor: { value: a, enumerable: !1, writable: !0, configurable: !0 } }), gt(a, r);
  }, Bn(t);
}
function Jt(t, e, n) {
  return na() ? Jt = Reflect.construct : Jt = function(a, i, o) {
    var d = [null];
    d.push.apply(d, i);
    var s = Function.bind.apply(a, d), l = new s();
    return o && gt(l, o.prototype), l;
  }, Jt.apply(null, arguments);
}
function na() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
  if (typeof Proxy == "function") return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    })), !0;
  } catch {
    return !1;
  }
}
function Ri(t) {
  return Function.toString.call(t).indexOf("[native code]") !== -1;
}
function gt(t, e) {
  return gt = Object.setPrototypeOf || function(r, a) {
    return r.__proto__ = a, r;
  }, gt(t, e);
}
function vt(t) {
  return vt = Object.setPrototypeOf ? Object.getPrototypeOf : function(n) {
    return n.__proto__ || Object.getPrototypeOf(n);
  }, vt(t);
}
var me = /* @__PURE__ */ function(t) {
  Ii(n, t);
  var e = Ai(n);
  function n(r) {
    var a;
    return Oi(this, n), a = e.call(this, r), Object.setPrototypeOf(ta(a), n.prototype), a.name = a.constructor.name, a;
  }
  return ki(n);
}(/* @__PURE__ */ Bn(Error)), lr = 2, Li = 17, Mi = 3, q = "0-9０-９٠-٩۰-۹", Di = "-‐-―−ー－", Ui = "／/", Hi = "．.", Vi = "  ­​⁠　", ji = "()（）［］\\[\\]", Zi = "~⁓∼～", ce = "".concat(Di).concat(Ui).concat(Hi).concat(Vi).concat(ji).concat(Zi), _n = "+＋";
function Or(t, e) {
  t = t.split("-"), e = e.split("-");
  for (var n = t[0].split("."), r = e[0].split("."), a = 0; a < 3; a++) {
    var i = Number(n[a]), o = Number(r[a]);
    if (i > o) return 1;
    if (o > i) return -1;
    if (!isNaN(i) && isNaN(o)) return 1;
    if (isNaN(i) && !isNaN(o)) return -1;
  }
  return t[1] && e[1] ? t[1] > e[1] ? 1 : t[1] < e[1] ? -1 : 0 : !t[1] && e[1] ? 1 : t[1] && !e[1] ? -1 : 0;
}
var Bi = {}.constructor;
function mt(t) {
  return t != null && t.constructor === Bi;
}
function zn(t) {
  "@babel/helpers - typeof";
  return zn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, zn(t);
}
function gn(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function zi(t, e) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, r.key, r);
  }
}
function vn(t, e, n) {
  return e && zi(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
var Gi = "1.2.0", Wi = "1.7.35", Ir = " ext. ", qi = /^\d+$/, z = /* @__PURE__ */ function() {
  function t(e) {
    gn(this, t), Ji(e), this.metadata = e, ra.call(this, e);
  }
  return vn(t, [{
    key: "getCountries",
    value: function() {
      return Object.keys(this.metadata.countries).filter(function(n) {
        return n !== "001";
      });
    }
  }, {
    key: "getCountryMetadata",
    value: function(n) {
      return this.metadata.countries[n];
    }
  }, {
    key: "nonGeographic",
    value: function() {
      if (!(this.v1 || this.v2 || this.v3))
        return this.metadata.nonGeographic || this.metadata.nonGeographical;
    }
  }, {
    key: "hasCountry",
    value: function(n) {
      return this.getCountryMetadata(n) !== void 0;
    }
  }, {
    key: "hasCallingCode",
    value: function(n) {
      if (this.getCountryCodesForCallingCode(n))
        return !0;
      if (this.nonGeographic()) {
        if (this.nonGeographic()[n])
          return !0;
      } else {
        var r = this.countryCallingCodes()[n];
        if (r && r.length === 1 && r[0] === "001")
          return !0;
      }
    }
  }, {
    key: "isNonGeographicCallingCode",
    value: function(n) {
      return this.nonGeographic() ? !!this.nonGeographic()[n] : !this.getCountryCodesForCallingCode(n);
    }
    // Deprecated.
  }, {
    key: "country",
    value: function(n) {
      return this.selectNumberingPlan(n);
    }
  }, {
    key: "selectNumberingPlan",
    value: function(n, r) {
      if (n && qi.test(n) && (r = n, n = null), n && n !== "001") {
        if (!this.hasCountry(n))
          throw new Error("Unknown country: ".concat(n));
        this.numberingPlan = new Ar(this.getCountryMetadata(n), this);
      } else if (r) {
        if (!this.hasCallingCode(r))
          throw new Error("Unknown calling code: ".concat(r));
        this.numberingPlan = new Ar(this.getNumberingPlanMetadata(r), this);
      } else
        this.numberingPlan = void 0;
      return this;
    }
  }, {
    key: "getCountryCodesForCallingCode",
    value: function(n) {
      var r = this.countryCallingCodes()[n];
      if (r)
        return r.length === 1 && r[0].length === 3 ? void 0 : r;
    }
  }, {
    key: "getCountryCodeForCallingCode",
    value: function(n) {
      var r = this.getCountryCodesForCallingCode(n);
      if (r)
        return r[0];
    }
  }, {
    key: "getNumberingPlanMetadata",
    value: function(n) {
      var r = this.getCountryCodeForCallingCode(n);
      if (r)
        return this.getCountryMetadata(r);
      if (this.nonGeographic()) {
        var a = this.nonGeographic()[n];
        if (a)
          return a;
      } else {
        var i = this.countryCallingCodes()[n];
        if (i && i.length === 1 && i[0] === "001")
          return this.metadata.countries["001"];
      }
    }
    // Deprecated.
  }, {
    key: "countryCallingCode",
    value: function() {
      return this.numberingPlan.callingCode();
    }
    // Deprecated.
  }, {
    key: "IDDPrefix",
    value: function() {
      return this.numberingPlan.IDDPrefix();
    }
    // Deprecated.
  }, {
    key: "defaultIDDPrefix",
    value: function() {
      return this.numberingPlan.defaultIDDPrefix();
    }
    // Deprecated.
  }, {
    key: "nationalNumberPattern",
    value: function() {
      return this.numberingPlan.nationalNumberPattern();
    }
    // Deprecated.
  }, {
    key: "possibleLengths",
    value: function() {
      return this.numberingPlan.possibleLengths();
    }
    // Deprecated.
  }, {
    key: "formats",
    value: function() {
      return this.numberingPlan.formats();
    }
    // Deprecated.
  }, {
    key: "nationalPrefixForParsing",
    value: function() {
      return this.numberingPlan.nationalPrefixForParsing();
    }
    // Deprecated.
  }, {
    key: "nationalPrefixTransformRule",
    value: function() {
      return this.numberingPlan.nationalPrefixTransformRule();
    }
    // Deprecated.
  }, {
    key: "leadingDigits",
    value: function() {
      return this.numberingPlan.leadingDigits();
    }
    // Deprecated.
  }, {
    key: "hasTypes",
    value: function() {
      return this.numberingPlan.hasTypes();
    }
    // Deprecated.
  }, {
    key: "type",
    value: function(n) {
      return this.numberingPlan.type(n);
    }
    // Deprecated.
  }, {
    key: "ext",
    value: function() {
      return this.numberingPlan.ext();
    }
  }, {
    key: "countryCallingCodes",
    value: function() {
      return this.v1 ? this.metadata.country_phone_code_to_countries : this.metadata.country_calling_codes;
    }
    // Deprecated.
  }, {
    key: "chooseCountryByCountryCallingCode",
    value: function(n) {
      return this.selectNumberingPlan(n);
    }
  }, {
    key: "hasSelectedNumberingPlan",
    value: function() {
      return this.numberingPlan !== void 0;
    }
  }]), t;
}(), Ar = /* @__PURE__ */ function() {
  function t(e, n) {
    gn(this, t), this.globalMetadataObject = n, this.metadata = e, ra.call(this, n.metadata);
  }
  return vn(t, [{
    key: "callingCode",
    value: function() {
      return this.metadata[0];
    }
    // Formatting information for regions which share
    // a country calling code is contained by only one region
    // for performance reasons. For example, for NANPA region
    // ("North American Numbering Plan Administration",
    //  which includes USA, Canada, Cayman Islands, Bahamas, etc)
    // it will be contained in the metadata for `US`.
  }, {
    key: "getDefaultCountryMetadataForRegion",
    value: function() {
      return this.globalMetadataObject.getNumberingPlanMetadata(this.callingCode());
    }
    // Is always present.
  }, {
    key: "IDDPrefix",
    value: function() {
      if (!(this.v1 || this.v2))
        return this.metadata[1];
    }
    // Is only present when a country supports multiple IDD prefixes.
  }, {
    key: "defaultIDDPrefix",
    value: function() {
      if (!(this.v1 || this.v2))
        return this.metadata[12];
    }
  }, {
    key: "nationalNumberPattern",
    value: function() {
      return this.v1 || this.v2 ? this.metadata[1] : this.metadata[2];
    }
    // "possible length" data is always present in Google's metadata.
  }, {
    key: "possibleLengths",
    value: function() {
      if (!this.v1)
        return this.metadata[this.v2 ? 2 : 3];
    }
  }, {
    key: "_getFormats",
    value: function(n) {
      return n[this.v1 ? 2 : this.v2 ? 3 : 4];
    }
    // For countries of the same region (e.g. NANPA)
    // formats are all stored in the "main" country for that region.
    // E.g. "RU" and "KZ", "US" and "CA".
  }, {
    key: "formats",
    value: function() {
      var n = this, r = this._getFormats(this.metadata) || this._getFormats(this.getDefaultCountryMetadataForRegion()) || [];
      return r.map(function(a) {
        return new Yi(a, n);
      });
    }
  }, {
    key: "nationalPrefix",
    value: function() {
      return this.metadata[this.v1 ? 3 : this.v2 ? 4 : 5];
    }
  }, {
    key: "_getNationalPrefixFormattingRule",
    value: function(n) {
      return n[this.v1 ? 4 : this.v2 ? 5 : 6];
    }
    // For countries of the same region (e.g. NANPA)
    // national prefix formatting rule is stored in the "main" country for that region.
    // E.g. "RU" and "KZ", "US" and "CA".
  }, {
    key: "nationalPrefixFormattingRule",
    value: function() {
      return this._getNationalPrefixFormattingRule(this.metadata) || this._getNationalPrefixFormattingRule(this.getDefaultCountryMetadataForRegion());
    }
  }, {
    key: "_nationalPrefixForParsing",
    value: function() {
      return this.metadata[this.v1 ? 5 : this.v2 ? 6 : 7];
    }
  }, {
    key: "nationalPrefixForParsing",
    value: function() {
      return this._nationalPrefixForParsing() || this.nationalPrefix();
    }
  }, {
    key: "nationalPrefixTransformRule",
    value: function() {
      return this.metadata[this.v1 ? 6 : this.v2 ? 7 : 8];
    }
  }, {
    key: "_getNationalPrefixIsOptionalWhenFormatting",
    value: function() {
      return !!this.metadata[this.v1 ? 7 : this.v2 ? 8 : 9];
    }
    // For countries of the same region (e.g. NANPA)
    // "national prefix is optional when formatting" flag is
    // stored in the "main" country for that region.
    // E.g. "RU" and "KZ", "US" and "CA".
  }, {
    key: "nationalPrefixIsOptionalWhenFormattingInNationalFormat",
    value: function() {
      return this._getNationalPrefixIsOptionalWhenFormatting(this.metadata) || this._getNationalPrefixIsOptionalWhenFormatting(this.getDefaultCountryMetadataForRegion());
    }
  }, {
    key: "leadingDigits",
    value: function() {
      return this.metadata[this.v1 ? 8 : this.v2 ? 9 : 10];
    }
  }, {
    key: "types",
    value: function() {
      return this.metadata[this.v1 ? 9 : this.v2 ? 10 : 11];
    }
  }, {
    key: "hasTypes",
    value: function() {
      return this.types() && this.types().length === 0 ? !1 : !!this.types();
    }
  }, {
    key: "type",
    value: function(n) {
      if (this.hasTypes() && Fr(this.types(), n))
        return new Xi(Fr(this.types(), n), this);
    }
  }, {
    key: "ext",
    value: function() {
      return this.v1 || this.v2 ? Ir : this.metadata[13] || Ir;
    }
  }]), t;
}(), Yi = /* @__PURE__ */ function() {
  function t(e, n) {
    gn(this, t), this._format = e, this.metadata = n;
  }
  return vn(t, [{
    key: "pattern",
    value: function() {
      return this._format[0];
    }
  }, {
    key: "format",
    value: function() {
      return this._format[1];
    }
  }, {
    key: "leadingDigitsPatterns",
    value: function() {
      return this._format[2] || [];
    }
  }, {
    key: "nationalPrefixFormattingRule",
    value: function() {
      return this._format[3] || this.metadata.nationalPrefixFormattingRule();
    }
  }, {
    key: "nationalPrefixIsOptionalWhenFormattingInNationalFormat",
    value: function() {
      return !!this._format[4] || this.metadata.nationalPrefixIsOptionalWhenFormattingInNationalFormat();
    }
  }, {
    key: "nationalPrefixIsMandatoryWhenFormattingInNationalFormat",
    value: function() {
      return this.usesNationalPrefix() && !this.nationalPrefixIsOptionalWhenFormattingInNationalFormat();
    }
    // Checks whether national prefix formatting rule contains national prefix.
  }, {
    key: "usesNationalPrefix",
    value: function() {
      return !!(this.nationalPrefixFormattingRule() && // Check that national prefix formatting rule is not a "dummy" one.
      !Ki.test(this.nationalPrefixFormattingRule()));
    }
  }, {
    key: "internationalFormat",
    value: function() {
      return this._format[5] || this.format();
    }
  }]), t;
}(), Ki = /^\(?\$1\)?$/, Xi = /* @__PURE__ */ function() {
  function t(e, n) {
    gn(this, t), this.type = e, this.metadata = n;
  }
  return vn(t, [{
    key: "pattern",
    value: function() {
      return this.metadata.v1 ? this.type : this.type[0];
    }
  }, {
    key: "possibleLengths",
    value: function() {
      if (!this.metadata.v1)
        return this.type[1] || this.metadata.possibleLengths();
    }
  }]), t;
}();
function Fr(t, e) {
  switch (e) {
    case "FIXED_LINE":
      return t[0];
    case "MOBILE":
      return t[1];
    case "TOLL_FREE":
      return t[2];
    case "PREMIUM_RATE":
      return t[3];
    case "PERSONAL_NUMBER":
      return t[4];
    case "VOICEMAIL":
      return t[5];
    case "UAN":
      return t[6];
    case "PAGER":
      return t[7];
    case "VOIP":
      return t[8];
    case "SHARED_COST":
      return t[9];
  }
}
function Ji(t) {
  if (!t)
    throw new Error("[libphonenumber-js] `metadata` argument not passed. Check your arguments.");
  if (!mt(t) || !mt(t.countries))
    throw new Error("[libphonenumber-js] `metadata` argument was passed but it's not a valid metadata. Must be an object having `.countries` child object property. Got ".concat(mt(t) ? "an object of shape: { " + Object.keys(t).join(", ") + " }" : "a " + Qi(t) + ": " + t, "."));
}
var Qi = function(e) {
  return zn(e);
};
function ur(t, e) {
  if (e = new z(e), e.hasCountry(t))
    return e.country(t).countryCallingCode();
  throw new Error("Unknown country: ".concat(t));
}
function e0(t, e) {
  return e.countries.hasOwnProperty(t);
}
function ra(t) {
  var e = t.version;
  typeof e == "number" ? (this.v1 = e === 1, this.v2 = e === 2, this.v3 = e === 3, this.v4 = e === 4) : e ? Or(e, Gi) === -1 ? this.v2 = !0 : Or(e, Wi) === -1 ? this.v3 = !0 : this.v4 = !0 : this.v1 = !0;
}
var t0 = ";ext=", We = function(e) {
  return "([".concat(q, "]{1,").concat(e, "})");
};
function aa(t) {
  var e = "20", n = "15", r = "9", a = "6", i = "[  \\t,]*", o = "[:\\.．]?[  \\t,-]*", d = "#?", s = "(?:e?xt(?:ensi(?:ó?|ó))?n?|ｅ?ｘｔｎ?|доб|anexo)", l = "(?:[xｘ#＃~～]|int|ｉｎｔ)", c = "[- ]+", u = "[  \\t]*", $ = "(?:,{2}|;)", h = t0 + We(e), v = i + s + o + We(e) + d, w = i + l + o + We(r) + d, p = c + We(a) + "#", C = u + $ + o + We(n) + d, g = u + "(?:,)+" + o + We(r) + d;
  return h + "|" + v + "|" + w + "|" + p + "|" + C + "|" + g;
}
var n0 = "[" + q + "]{" + lr + "}", r0 = "[" + _n + "]{0,1}(?:[" + ce + "]*[" + q + "]){3,}[" + ce + q + "]*", a0 = new RegExp("^[" + _n + "]{0,1}(?:[" + ce + "]*[" + q + "]){1,2}$", "i"), i0 = r0 + // Phone number extensions
"(?:" + aa() + ")?", o0 = new RegExp(
  // Either a short two-digit-only phone number
  "^" + n0 + "$|^" + i0 + "$",
  "i"
);
function d0(t) {
  return t.length >= lr && o0.test(t);
}
function s0(t) {
  return a0.test(t);
}
var Rr = new RegExp("(?:" + aa() + ")$", "i");
function l0(t) {
  var e = t.search(Rr);
  if (e < 0)
    return {};
  for (var n = t.slice(0, e), r = t.match(Rr), a = 1; a < r.length; ) {
    if (r[a])
      return {
        number: n,
        ext: r[a]
      };
    a++;
  }
}
function u0(t, e) {
  var n = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = c0(t)) || e) {
    n && (t = n);
    var r = 0;
    return function() {
      return r >= t.length ? { done: !0 } : { done: !1, value: t[r++] };
    };
  }
  throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function c0(t, e) {
  if (t) {
    if (typeof t == "string") return Lr(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Lr(t, e);
  }
}
function Lr(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
var f0 = {
  0: "0",
  1: "1",
  2: "2",
  3: "3",
  4: "4",
  5: "5",
  6: "6",
  7: "7",
  8: "8",
  9: "9",
  "０": "0",
  // Fullwidth digit 0
  "１": "1",
  // Fullwidth digit 1
  "２": "2",
  // Fullwidth digit 2
  "３": "3",
  // Fullwidth digit 3
  "４": "4",
  // Fullwidth digit 4
  "５": "5",
  // Fullwidth digit 5
  "６": "6",
  // Fullwidth digit 6
  "７": "7",
  // Fullwidth digit 7
  "８": "8",
  // Fullwidth digit 8
  "９": "9",
  // Fullwidth digit 9
  "٠": "0",
  // Arabic-indic digit 0
  "١": "1",
  // Arabic-indic digit 1
  "٢": "2",
  // Arabic-indic digit 2
  "٣": "3",
  // Arabic-indic digit 3
  "٤": "4",
  // Arabic-indic digit 4
  "٥": "5",
  // Arabic-indic digit 5
  "٦": "6",
  // Arabic-indic digit 6
  "٧": "7",
  // Arabic-indic digit 7
  "٨": "8",
  // Arabic-indic digit 8
  "٩": "9",
  // Arabic-indic digit 9
  "۰": "0",
  // Eastern-Arabic digit 0
  "۱": "1",
  // Eastern-Arabic digit 1
  "۲": "2",
  // Eastern-Arabic digit 2
  "۳": "3",
  // Eastern-Arabic digit 3
  "۴": "4",
  // Eastern-Arabic digit 4
  "۵": "5",
  // Eastern-Arabic digit 5
  "۶": "6",
  // Eastern-Arabic digit 6
  "۷": "7",
  // Eastern-Arabic digit 7
  "۸": "8",
  // Eastern-Arabic digit 8
  "۹": "9"
  // Eastern-Arabic digit 9
};
function ia(t) {
  return f0[t];
}
function an(t) {
  for (var e = "", n = u0(t.split("")), r; !(r = n()).done; ) {
    var a = r.value, i = ia(a);
    i && (e += i);
  }
  return e;
}
function h0(t, e) {
  var n = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = $0(t)) || e) {
    n && (t = n);
    var r = 0;
    return function() {
      return r >= t.length ? { done: !0 } : { done: !1, value: t[r++] };
    };
  }
  throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $0(t, e) {
  if (t) {
    if (typeof t == "string") return Mr(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Mr(t, e);
  }
}
function Mr(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
function Dr(t) {
  for (var e = "", n = h0(t.split("")), r; !(r = n()).done; ) {
    var a = r.value;
    e += m0(a, e) || "";
  }
  return e;
}
function m0(t, e, n) {
  return t === "+" ? e ? void 0 : "+" : ia(t);
}
function Lt(t, e) {
  return p0(t, void 0, e);
}
function p0(t, e, n) {
  var r = n.type(e), a = r && r.possibleLengths() || n.possibleLengths();
  if (!a)
    return "IS_POSSIBLE";
  var i = t.length, o = a[0];
  return o === i ? "IS_POSSIBLE" : o > i ? "TOO_SHORT" : a[a.length - 1] < i ? "TOO_LONG" : a.indexOf(i, 1) >= 0 ? "IS_POSSIBLE" : "INVALID_LENGTH";
}
function _0(t, e, n) {
  if (e === void 0 && (e = {}), n = new z(n), e.v2) {
    if (!t.countryCallingCode)
      throw new Error("Invalid phone number object passed");
    n.selectNumberingPlan(t.countryCallingCode);
  } else {
    if (!t.phone)
      return !1;
    if (t.country) {
      if (!n.hasCountry(t.country))
        throw new Error("Unknown country: ".concat(t.country));
      n.country(t.country);
    } else {
      if (!t.countryCallingCode)
        throw new Error("Invalid phone number object passed");
      n.selectNumberingPlan(t.countryCallingCode);
    }
  }
  if (n.possibleLengths())
    return oa(t.phone || t.nationalNumber, n);
  if (t.countryCallingCode && n.isNonGeographicCallingCode(t.countryCallingCode))
    return !0;
  throw new Error('Missing "possibleLengths" in metadata. Perhaps the metadata has been generated before v1.0.18.');
}
function oa(t, e) {
  switch (Lt(t, e)) {
    case "IS_POSSIBLE":
      return !0;
    // This library ignores "local-only" phone numbers (for simplicity).
    // See the readme for more info on what are "local-only" phone numbers.
    // case 'IS_POSSIBLE_LOCAL_ONLY':
    // 	return !isInternational
    default:
      return !1;
  }
}
function Ne(t, e) {
  return t = t || "", new RegExp("^(?:" + e + ")$").test(t);
}
function g0(t, e) {
  var n = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = v0(t)) || e) {
    n && (t = n);
    var r = 0;
    return function() {
      return r >= t.length ? { done: !0 } : { done: !1, value: t[r++] };
    };
  }
  throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function v0(t, e) {
  if (t) {
    if (typeof t == "string") return Ur(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Ur(t, e);
  }
}
function Ur(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
var y0 = ["MOBILE", "PREMIUM_RATE", "TOLL_FREE", "SHARED_COST", "VOIP", "PERSONAL_NUMBER", "PAGER", "UAN", "VOICEMAIL"];
function cr(t, e, n) {
  if (e = e || {}, !(!t.country && !t.countryCallingCode)) {
    n = new z(n), n.selectNumberingPlan(t.country, t.countryCallingCode);
    var r = e.v2 ? t.nationalNumber : t.phone;
    if (Ne(r, n.nationalNumberPattern())) {
      if (Pn(r, "FIXED_LINE", n))
        return n.type("MOBILE") && n.type("MOBILE").pattern() === "" || !n.type("MOBILE") || Pn(r, "MOBILE", n) ? "FIXED_LINE_OR_MOBILE" : "FIXED_LINE";
      for (var a = g0(y0), i; !(i = a()).done; ) {
        var o = i.value;
        if (Pn(r, o, n))
          return o;
      }
    }
  }
}
function Pn(t, e, n) {
  return e = n.type(e), !e || !e.pattern() || e.possibleLengths() && e.possibleLengths().indexOf(t.length) < 0 ? !1 : Ne(t, e.pattern());
}
function C0(t, e, n) {
  if (e = e || {}, n = new z(n), n.selectNumberingPlan(t.country, t.countryCallingCode), n.hasTypes())
    return cr(t, e, n.metadata) !== void 0;
  var r = e.v2 ? t.nationalNumber : t.phone;
  return Ne(r, n.nationalNumberPattern());
}
function b0(t, e, n) {
  var r = new z(n), a = r.getCountryCodesForCallingCode(t);
  return a ? a.filter(function(i) {
    return N0(e, i, n);
  }) : [];
}
function N0(t, e, n) {
  var r = new z(n);
  return r.selectNumberingPlan(e), r.numberingPlan.possibleLengths().indexOf(t.length) >= 0;
}
function da(t) {
  return t.replace(new RegExp("[".concat(ce, "]+"), "g"), " ").trim();
}
var sa = /(\$\d)/;
function la(t, e, n) {
  var r = n.useInternationalFormat, a = n.withNationalPrefix;
  n.carrierCode, n.metadata;
  var i = t.replace(new RegExp(e.pattern()), r ? e.internationalFormat() : (
    // This library doesn't use `domestic_carrier_code_formatting_rule`,
    // because that one is only used when formatting phone numbers
    // for dialing from a mobile phone, and this is not a dialing library.
    // carrierCode && format.domesticCarrierCodeFormattingRule()
    // 	// First, replace the $CC in the formatting rule with the desired carrier code.
    // 	// Then, replace the $FG in the formatting rule with the first group
    // 	// and the carrier code combined in the appropriate way.
    // 	? format.format().replace(FIRST_GROUP_PATTERN, format.domesticCarrierCodeFormattingRule().replace('$CC', carrierCode))
    // 	: (
    // 		withNationalPrefix && format.nationalPrefixFormattingRule()
    // 			? format.format().replace(FIRST_GROUP_PATTERN, format.nationalPrefixFormattingRule())
    // 			: format.format()
    // 	)
    a && e.nationalPrefixFormattingRule() ? e.format().replace(sa, e.nationalPrefixFormattingRule()) : e.format()
  ));
  return r ? da(i) : i;
}
var w0 = /^[\d]+(?:[~\u2053\u223C\uFF5E][\d]+)?$/;
function x0(t, e, n) {
  var r = new z(n);
  if (r.selectNumberingPlan(t, e), r.defaultIDDPrefix())
    return r.defaultIDDPrefix();
  if (w0.test(r.IDDPrefix()))
    return r.IDDPrefix();
}
function E0(t) {
  var e = t.number, n = t.ext;
  if (!e)
    return "";
  if (e[0] !== "+")
    throw new Error('"formatRFC3966()" expects "number" to be in E.164 format.');
  return "tel:".concat(e).concat(n ? ";ext=" + n : "");
}
function P0(t, e) {
  var n = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = S0(t)) || e) {
    n && (t = n);
    var r = 0;
    return function() {
      return r >= t.length ? { done: !0 } : { done: !1, value: t[r++] };
    };
  }
  throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function S0(t, e) {
  if (t) {
    if (typeof t == "string") return Hr(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Hr(t, e);
  }
}
function Hr(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
function Vr(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    e && (r = r.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function jr(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Vr(Object(n), !0).forEach(function(r) {
      T0(t, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Vr(Object(n)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return t;
}
function T0(t, e, n) {
  return e in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
var Zr = {
  formatExtension: function(e, n, r) {
    return "".concat(e).concat(r.ext()).concat(n);
  }
};
function k0(t, e, n, r) {
  if (n ? n = jr(jr({}, Zr), n) : n = Zr, r = new z(r), t.country && t.country !== "001") {
    if (!r.hasCountry(t.country))
      throw new Error("Unknown country: ".concat(t.country));
    r.country(t.country);
  } else if (t.countryCallingCode)
    r.selectNumberingPlan(t.countryCallingCode);
  else return t.phone || "";
  var a = r.countryCallingCode(), i = n.v2 ? t.nationalNumber : t.phone, o;
  switch (e) {
    case "NATIONAL":
      return i ? (o = on(i, t.carrierCode, "NATIONAL", r, n), Sn(o, t.ext, r, n.formatExtension)) : "";
    case "INTERNATIONAL":
      return i ? (o = on(i, null, "INTERNATIONAL", r, n), o = "+".concat(a, " ").concat(o), Sn(o, t.ext, r, n.formatExtension)) : "+".concat(a);
    case "E.164":
      return "+".concat(a).concat(i);
    case "RFC3966":
      return E0({
        number: "+".concat(a).concat(i),
        ext: t.ext
      });
    // For reference, here's Google's IDD formatter:
    // https://github.com/google/libphonenumber/blob/32719cf74e68796788d1ca45abc85dcdc63ba5b9/java/libphonenumber/src/com/google/i18n/phonenumbers/PhoneNumberUtil.java#L1546
    // Not saying that this IDD formatter replicates it 1:1, but it seems to work.
    // Who would even need to format phone numbers in IDD format anyway?
    case "IDD":
      if (!n.fromCountry)
        return;
      var d = I0(i, t.carrierCode, a, n.fromCountry, r);
      return Sn(d, t.ext, r, n.formatExtension);
    default:
      throw new Error('Unknown "format" argument passed to "formatNumber()": "'.concat(e, '"'));
  }
}
function on(t, e, n, r, a) {
  var i = O0(r.formats(), t);
  return i ? la(t, i, {
    useInternationalFormat: n === "INTERNATIONAL",
    withNationalPrefix: !(i.nationalPrefixIsOptionalWhenFormattingInNationalFormat() && a && a.nationalPrefix === !1),
    carrierCode: e,
    metadata: r
  }) : t;
}
function O0(t, e) {
  for (var n = P0(t), r; !(r = n()).done; ) {
    var a = r.value;
    if (a.leadingDigitsPatterns().length > 0) {
      var i = a.leadingDigitsPatterns()[a.leadingDigitsPatterns().length - 1];
      if (e.search(i) !== 0)
        continue;
    }
    if (Ne(e, a.pattern()))
      return a;
  }
}
function Sn(t, e, n, r) {
  return e ? r(t, e, n) : t;
}
function I0(t, e, n, r, a) {
  var i = ur(r, a.metadata);
  if (i === n) {
    var o = on(t, e, "NATIONAL", a);
    return n === "1" ? n + " " + o : o;
  }
  var d = x0(r, void 0, a.metadata);
  if (d)
    return "".concat(d, " ").concat(n, " ").concat(on(t, null, "INTERNATIONAL", a));
}
function Br(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    e && (r = r.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function zr(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Br(Object(n), !0).forEach(function(r) {
      A0(t, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Br(Object(n)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return t;
}
function A0(t, e, n) {
  return e in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function F0(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function R0(t, e) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, r.key, r);
  }
}
function L0(t, e, n) {
  return e && R0(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
var ua = /* @__PURE__ */ function() {
  function t(e, n, r) {
    if (F0(this, t), !e)
      throw new TypeError("`country` or `countryCallingCode` not passed");
    if (!n)
      throw new TypeError("`nationalNumber` not passed");
    if (!r)
      throw new TypeError("`metadata` not passed");
    var a = D0(e, r), i = a.country, o = a.countryCallingCode;
    this.country = i, this.countryCallingCode = o, this.nationalNumber = n, this.number = "+" + this.countryCallingCode + this.nationalNumber, this.getMetadata = function() {
      return r;
    };
  }
  return L0(t, [{
    key: "setExt",
    value: function(n) {
      this.ext = n;
    }
  }, {
    key: "getPossibleCountries",
    value: function() {
      return this.country ? [this.country] : b0(this.countryCallingCode, this.nationalNumber, this.getMetadata());
    }
  }, {
    key: "isPossible",
    value: function() {
      return _0(this, {
        v2: !0
      }, this.getMetadata());
    }
  }, {
    key: "isValid",
    value: function() {
      return C0(this, {
        v2: !0
      }, this.getMetadata());
    }
  }, {
    key: "isNonGeographic",
    value: function() {
      var n = new z(this.getMetadata());
      return n.isNonGeographicCallingCode(this.countryCallingCode);
    }
  }, {
    key: "isEqual",
    value: function(n) {
      return this.number === n.number && this.ext === n.ext;
    }
    // This function was originally meant to be an equivalent for `validatePhoneNumberLength()`,
    // but later it was found out that it doesn't include the possible `TOO_SHORT` result
    // returned from `parsePhoneNumberWithError()` in the original `validatePhoneNumberLength()`,
    // so eventually I simply commented out this method from the `PhoneNumber` class
    // and just left the `validatePhoneNumberLength()` function, even though that one would require
    // and additional step to also validate the actual country / calling code of the phone number.
    // validateLength() {
    // 	const metadata = new Metadata(this.getMetadata())
    // 	metadata.selectNumberingPlan(this.countryCallingCode)
    // 	const result = checkNumberLength(this.nationalNumber, metadata)
    // 	if (result !== 'IS_POSSIBLE') {
    // 		return result
    // 	}
    // }
  }, {
    key: "getType",
    value: function() {
      return cr(this, {
        v2: !0
      }, this.getMetadata());
    }
  }, {
    key: "format",
    value: function(n, r) {
      return k0(this, n, r ? zr(zr({}, r), {}, {
        v2: !0
      }) : {
        v2: !0
      }, this.getMetadata());
    }
  }, {
    key: "formatNational",
    value: function(n) {
      return this.format("NATIONAL", n);
    }
  }, {
    key: "formatInternational",
    value: function(n) {
      return this.format("INTERNATIONAL", n);
    }
  }, {
    key: "getURI",
    value: function(n) {
      return this.format("RFC3966", n);
    }
  }]), t;
}(), M0 = function(e) {
  return /^[A-Z]{2}$/.test(e);
};
function D0(t, e) {
  var n, r, a = new z(e);
  return M0(t) ? (n = t, a.selectNumberingPlan(n), r = a.countryCallingCode()) : r = t, {
    country: n,
    countryCallingCode: r
  };
}
var U0 = new RegExp("([" + q + "])");
function ca(t, e, n, r) {
  if (e) {
    var a = new z(r);
    a.selectNumberingPlan(e, n);
    var i = new RegExp(a.IDDPrefix());
    if (t.search(i) === 0) {
      t = t.slice(t.match(i)[0].length);
      var o = t.match(U0);
      if (!(o && o[1] != null && o[1].length > 0 && o[1] === "0"))
        return t;
    }
  }
}
function Gn(t, e) {
  if (t && e.numberingPlan.nationalPrefixForParsing()) {
    var n = new RegExp("^(?:" + e.numberingPlan.nationalPrefixForParsing() + ")"), r = n.exec(t);
    if (r) {
      var a, i, o = r.length - 1, d = o > 0 && r[o];
      if (e.nationalPrefixTransformRule() && d)
        a = t.replace(n, e.nationalPrefixTransformRule()), o > 1 && (i = r[1]);
      else {
        var s = r[0];
        a = t.slice(s.length), d && (i = r[1]);
      }
      var l;
      if (d) {
        var c = t.indexOf(r[1]), u = t.slice(0, c);
        u === e.numberingPlan.nationalPrefix() && (l = e.numberingPlan.nationalPrefix());
      } else
        l = r[0];
      return {
        nationalNumber: a,
        nationalPrefix: l,
        carrierCode: i
      };
    }
  }
  return {
    nationalNumber: t
  };
}
function Wn(t, e) {
  var n = Gn(t, e), r = n.carrierCode, a = n.nationalNumber;
  if (a !== t) {
    if (!H0(t, a, e))
      return {
        nationalNumber: t
      };
    if (e.possibleLengths() && !V0(a, e))
      return {
        nationalNumber: t
      };
  }
  return {
    nationalNumber: a,
    carrierCode: r
  };
}
function H0(t, e, n) {
  return !(Ne(t, n.nationalNumberPattern()) && !Ne(e, n.nationalNumberPattern()));
}
function V0(t, e) {
  switch (Lt(t, e)) {
    case "TOO_SHORT":
    case "INVALID_LENGTH":
      return !1;
    default:
      return !0;
  }
}
function fa(t, e, n, r) {
  var a = e ? ur(e, r) : n;
  if (t.indexOf(a) === 0) {
    r = new z(r), r.selectNumberingPlan(e, n);
    var i = t.slice(a.length), o = Wn(i, r), d = o.nationalNumber, s = Wn(t, r), l = s.nationalNumber;
    if (!Ne(l, r.nationalNumberPattern()) && Ne(d, r.nationalNumberPattern()) || Lt(l, r) === "TOO_LONG")
      return {
        countryCallingCode: a,
        number: i
      };
  }
  return {
    number: t
  };
}
function ha(t, e, n, r) {
  if (!t)
    return {};
  var a;
  if (t[0] !== "+") {
    var i = ca(t, e, n, r);
    if (i && i !== t)
      a = !0, t = "+" + i;
    else {
      if (e || n) {
        var o = fa(t, e, n, r), d = o.countryCallingCode, s = o.number;
        if (d)
          return {
            countryCallingCodeSource: "FROM_NUMBER_WITHOUT_PLUS_SIGN",
            countryCallingCode: d,
            number: s
          };
      }
      return {
        // No need to set it to `UNSPECIFIED`. It can be just `undefined`.
        // countryCallingCodeSource: 'UNSPECIFIED',
        number: t
      };
    }
  }
  if (t[1] === "0")
    return {};
  r = new z(r);
  for (var l = 2; l - 1 <= Mi && l <= t.length; ) {
    var c = t.slice(1, l);
    if (r.hasCallingCode(c))
      return r.selectNumberingPlan(c), {
        countryCallingCodeSource: a ? "FROM_NUMBER_WITH_IDD" : "FROM_NUMBER_WITH_PLUS_SIGN",
        countryCallingCode: c,
        number: t.slice(l)
      };
    l++;
  }
  return {};
}
function j0(t, e) {
  var n = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = Z0(t)) || e) {
    n && (t = n);
    var r = 0;
    return function() {
      return r >= t.length ? { done: !0 } : { done: !1, value: t[r++] };
    };
  }
  throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Z0(t, e) {
  if (t) {
    if (typeof t == "string") return Gr(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Gr(t, e);
  }
}
function Gr(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
function $a(t, e) {
  var n = e.countries;
  e.defaultCountry;
  var r = e.metadata;
  r = new z(r);
  for (var a = j0(n), i; !(i = a()).done; ) {
    var o = i.value;
    if (r.country(o), r.leadingDigits()) {
      if (t && t.search(r.leadingDigits()) === 0)
        return o;
    } else if (cr({
      phone: t,
      country: o
    }, void 0, r.metadata))
      return o;
  }
}
function ma(t, e) {
  var n = e.nationalNumber, r = e.defaultCountry, a = e.metadata, i = a.getCountryCodesForCallingCode(t);
  if (i)
    return i.length === 1 ? i[0] : $a(n, {
      countries: i,
      defaultCountry: r,
      metadata: a.metadata
    });
}
var pa = "+", B0 = "[\\-\\.\\(\\)]?", Wr = "([" + q + "]|" + B0 + ")", z0 = "^\\" + pa + Wr + "*[" + q + "]" + Wr + "*$", G0 = new RegExp(z0, "g"), qn = q, W0 = "[" + qn + "]+((\\-)*[" + qn + "])*", q0 = "a-zA-Z", Y0 = "[" + q0 + "]+((\\-)*[" + qn + "])*", K0 = "^(" + W0 + "\\.)*" + Y0 + "\\.?$", X0 = new RegExp(K0, "g"), qr = "tel:", Yn = ";phone-context=", J0 = ";isub=";
function Q0(t) {
  var e = t.indexOf(Yn);
  if (e < 0)
    return null;
  var n = e + Yn.length;
  if (n >= t.length)
    return "";
  var r = t.indexOf(";", n);
  return r >= 0 ? t.substring(n, r) : t.substring(n);
}
function eo(t) {
  return t === null ? !0 : t.length === 0 ? !1 : G0.test(t) || X0.test(t);
}
function to(t, e) {
  var n = e.extractFormattedPhoneNumber, r = Q0(t);
  if (!eo(r))
    throw new me("NOT_A_NUMBER");
  var a;
  if (r === null)
    a = n(t) || "";
  else {
    a = "", r.charAt(0) === pa && (a += r);
    var i = t.indexOf(qr), o;
    i >= 0 ? o = i + qr.length : o = 0;
    var d = t.indexOf(Yn);
    a += t.substring(o, d);
  }
  var s = a.indexOf(J0);
  if (s > 0 && (a = a.substring(0, s)), a !== "")
    return a;
}
var no = 250, ro = new RegExp("[" + _n + q + "]"), ao = new RegExp("[^" + q + "#]+$");
function io(t, e, n) {
  if (e = e || {}, n = new z(n), e.defaultCountry && !n.hasCountry(e.defaultCountry))
    throw e.v2 ? new me("INVALID_COUNTRY") : new Error("Unknown country: ".concat(e.defaultCountry));
  var r = so(t, e.v2, e.extract), a = r.number, i = r.ext, o = r.error;
  if (!a) {
    if (e.v2)
      throw o === "TOO_SHORT" ? new me("TOO_SHORT") : new me("NOT_A_NUMBER");
    return {};
  }
  var d = uo(a, e.defaultCountry, e.defaultCallingCode, n), s = d.country, l = d.nationalNumber, c = d.countryCallingCode, u = d.countryCallingCodeSource, $ = d.carrierCode;
  if (!n.hasSelectedNumberingPlan()) {
    if (e.v2)
      throw new me("INVALID_COUNTRY");
    return {};
  }
  if (!l || l.length < lr) {
    if (e.v2)
      throw new me("TOO_SHORT");
    return {};
  }
  if (l.length > Li) {
    if (e.v2)
      throw new me("TOO_LONG");
    return {};
  }
  if (e.v2) {
    var h = new ua(c, l, n.metadata);
    return s && (h.country = s), $ && (h.carrierCode = $), i && (h.ext = i), h.__countryCallingCodeSource = u, h;
  }
  var v = (e.extended ? n.hasSelectedNumberingPlan() : s) ? Ne(l, n.nationalNumberPattern()) : !1;
  return e.extended ? {
    country: s,
    countryCallingCode: c,
    carrierCode: $,
    valid: v,
    possible: v ? !0 : !!(e.extended === !0 && n.possibleLengths() && oa(l, n)),
    phone: l,
    ext: i
  } : v ? lo(s, l, i) : {};
}
function oo(t, e, n) {
  if (t) {
    if (t.length > no) {
      if (n)
        throw new me("TOO_LONG");
      return;
    }
    if (e === !1)
      return t;
    var r = t.search(ro);
    if (!(r < 0))
      return t.slice(r).replace(ao, "");
  }
}
function so(t, e, n) {
  var r = to(t, {
    extractFormattedPhoneNumber: function(o) {
      return oo(o, n, e);
    }
  });
  if (!r)
    return {};
  if (!d0(r))
    return s0(r) ? {
      error: "TOO_SHORT"
    } : {};
  var a = l0(r);
  return a.ext ? a : {
    number: r
  };
}
function lo(t, e, n) {
  var r = {
    country: t,
    phone: e
  };
  return n && (r.ext = n), r;
}
function uo(t, e, n, r) {
  var a = ha(Dr(t), e, n, r.metadata), i = a.countryCallingCodeSource, o = a.countryCallingCode, d = a.number, s;
  if (o)
    r.selectNumberingPlan(o);
  else if (d && (e || n))
    r.selectNumberingPlan(e, n), e && (s = e), o = n || ur(e, r.metadata);
  else return {};
  if (!d)
    return {
      countryCallingCodeSource: i,
      countryCallingCode: o
    };
  var l = Wn(Dr(d), r), c = l.nationalNumber, u = l.carrierCode, $ = ma(o, {
    nationalNumber: c,
    defaultCountry: e,
    metadata: r
  });
  return $ && (s = $, $ === "001" || r.country(s)), {
    country: s,
    countryCallingCode: o,
    countryCallingCodeSource: i,
    nationalNumber: c,
    carrierCode: u
  };
}
function Yr(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    e && (r = r.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function Kr(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Yr(Object(n), !0).forEach(function(r) {
      co(t, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Yr(Object(n)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return t;
}
function co(t, e, n) {
  return e in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function _a(t, e, n) {
  return io(t, Kr(Kr({}, e), {}, {
    v2: !0
  }), n);
}
function Xr(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    e && (r = r.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function fo(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Xr(Object(n), !0).forEach(function(r) {
      ho(t, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Xr(Object(n)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return t;
}
function ho(t, e, n) {
  return e in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function $o(t, e) {
  return go(t) || _o(t, e) || po(t, e) || mo();
}
function mo() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function po(t, e) {
  if (t) {
    if (typeof t == "string") return Jr(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return Jr(t, e);
  }
}
function Jr(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
function _o(t, e) {
  var n = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n != null) {
    var r = [], a = !0, i = !1, o, d;
    try {
      for (n = n.call(t); !(a = (o = n.next()).done) && (r.push(o.value), !(e && r.length === e)); a = !0)
        ;
    } catch (s) {
      i = !0, d = s;
    } finally {
      try {
        !a && n.return != null && n.return();
      } finally {
        if (i) throw d;
      }
    }
    return r;
  }
}
function go(t) {
  if (Array.isArray(t)) return t;
}
function ga(t) {
  var e = Array.prototype.slice.call(t), n = $o(e, 4), r = n[0], a = n[1], i = n[2], o = n[3], d, s, l;
  if (typeof r == "string")
    d = r;
  else throw new TypeError("A text for parsing must be a string.");
  if (!a || typeof a == "string")
    o ? (s = i, l = o) : (s = void 0, l = i), a && (s = fo({
      defaultCountry: a
    }, s));
  else if (mt(a))
    i ? (s = a, l = i) : l = a;
  else throw new Error("Invalid second argument: ".concat(a));
  return {
    text: d,
    options: s,
    metadata: l
  };
}
function Qr(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    e && (r = r.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function e1(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Qr(Object(n), !0).forEach(function(r) {
      vo(t, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Qr(Object(n)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return t;
}
function vo(t, e, n) {
  return e in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function yo(t, e, n) {
  e && e.defaultCountry && !e0(e.defaultCountry, n) && (e = e1(e1({}, e), {}, {
    defaultCountry: void 0
  }));
  try {
    return _a(t, e, n);
  } catch (r) {
    if (!(r instanceof me)) throw r;
  }
}
function t1(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    e && (r = r.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function n1(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? t1(Object(n), !0).forEach(function(r) {
      Co(t, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : t1(Object(n)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return t;
}
function Co(t, e, n) {
  return e in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function bo() {
  var t = ga(arguments), e = t.text, n = t.options, r = t.metadata;
  n = n1(n1({}, n), {}, {
    extract: !1
  });
  var a = yo(e, n, r);
  return a && a.isValid() || !1;
}
function r1(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    e && (r = r.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function a1(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? r1(Object(n), !0).forEach(function(r) {
      No(t, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : r1(Object(n)).forEach(function(r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return t;
}
function No(t, e, n) {
  return e in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function wo() {
  var t = ga(arguments), e = t.text, n = t.options, r = t.metadata;
  n = a1(a1({}, n), {}, {
    extract: !1
  });
  try {
    var a = _a(e, n, r);
    r = new z(r), r.selectNumberingPlan(a.countryCallingCode);
    var i = Lt(a.nationalNumber, r);
    if (i !== "IS_POSSIBLE")
      return i;
  } catch (o) {
    if (o instanceof me)
      return o.message;
    throw o;
  }
}
function xo(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function Eo(t, e) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, r.key, r);
  }
}
function Po(t, e, n) {
  return e && Eo(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
var So = /* @__PURE__ */ function() {
  function t(e) {
    var n = e.onCountryChange, r = e.onCallingCodeChange;
    xo(this, t), this.onCountryChange = n, this.onCallingCodeChange = r;
  }
  return Po(t, [{
    key: "reset",
    value: function(n) {
      var r = n.country, a = n.callingCode;
      this.international = !1, this.missingPlus = !1, this.IDDPrefix = void 0, this.callingCode = void 0, this.digits = "", this.resetNationalSignificantNumber(), this.initCountryAndCallingCode(r, a);
    }
  }, {
    key: "resetNationalSignificantNumber",
    value: function() {
      this.nationalSignificantNumber = this.getNationalDigits(), this.nationalSignificantNumberMatchesInput = !0, this.nationalPrefix = void 0, this.carrierCode = void 0, this.complexPrefixBeforeNationalSignificantNumber = void 0;
    }
  }, {
    key: "update",
    value: function(n) {
      for (var r = 0, a = Object.keys(n); r < a.length; r++) {
        var i = a[r];
        this[i] = n[i];
      }
    }
  }, {
    key: "initCountryAndCallingCode",
    value: function(n, r) {
      this.setCountry(n), this.setCallingCode(r);
    }
  }, {
    key: "setCountry",
    value: function(n) {
      this.country = n, this.onCountryChange(n);
    }
  }, {
    key: "setCallingCode",
    value: function(n) {
      this.callingCode = n, this.onCallingCodeChange(n, this.country);
    }
  }, {
    key: "startInternationalNumber",
    value: function(n, r) {
      this.international = !0, this.initCountryAndCallingCode(n, r);
    }
  }, {
    key: "appendDigits",
    value: function(n) {
      this.digits += n;
    }
  }, {
    key: "appendNationalSignificantNumberDigits",
    value: function(n) {
      this.nationalSignificantNumber += n;
    }
    /**
     * Returns the part of `this.digits` that corresponds to the national number.
     * Basically, all digits that have been input by the user, except for the
     * international prefix and the country calling code part
     * (if the number is an international one).
     * @return {string}
     */
  }, {
    key: "getNationalDigits",
    value: function() {
      return this.international ? this.digits.slice((this.IDDPrefix ? this.IDDPrefix.length : 0) + (this.callingCode ? this.callingCode.length : 0)) : this.digits;
    }
  }, {
    key: "getDigitsWithoutInternationalPrefix",
    value: function() {
      return this.international && this.IDDPrefix ? this.digits.slice(this.IDDPrefix.length) : this.digits;
    }
  }]), t;
}();
function To(t, e) {
  var n = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = ko(t)) || e) {
    n && (t = n);
    var r = 0;
    return function() {
      return r >= t.length ? { done: !0 } : { done: !1, value: t[r++] };
    };
  }
  throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ko(t, e) {
  if (t) {
    if (typeof t == "string") return i1(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return i1(t, e);
  }
}
function i1(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
var le = "x", Tn = new RegExp(le);
function Qt(t, e) {
  if (e < 1)
    return "";
  for (var n = ""; e > 1; )
    e & 1 && (n += t), e >>= 1, t += t;
  return n + t;
}
function o1(t, e) {
  return t[e] === ")" && e++, Oo(t.slice(0, e));
}
function Oo(t) {
  for (var e = [], n = 0; n < t.length; )
    t[n] === "(" ? e.push(n) : t[n] === ")" && e.pop(), n++;
  var r = 0, a = "";
  e.push(t.length);
  for (var i = 0, o = e; i < o.length; i++) {
    var d = o[i];
    a += t.slice(r, d), r = d + 1;
  }
  return a;
}
function Io(t, e, n) {
  for (var r = To(n.split("")), a; !(a = r()).done; ) {
    var i = a.value;
    if (t.slice(e + 1).search(Tn) < 0)
      return;
    e = t.search(Tn), t = t.replace(Tn, i);
  }
  return [t, e];
}
function Ao(t, e, n) {
  var r = n.metadata, a = n.shouldTryNationalPrefixFormattingRule, i = n.getSeparatorAfterNationalPrefix, o = new RegExp("^(?:".concat(e.pattern(), ")$"));
  if (o.test(t.nationalSignificantNumber))
    return Ro(t, e, {
      metadata: r,
      shouldTryNationalPrefixFormattingRule: a,
      getSeparatorAfterNationalPrefix: i
    });
}
function Fo(t, e) {
  return Lt(t, e) === "IS_POSSIBLE";
}
function Ro(t, e, n) {
  var r = n.metadata, a = n.shouldTryNationalPrefixFormattingRule, i = n.getSeparatorAfterNationalPrefix;
  if (t.nationalSignificantNumber, t.international, t.nationalPrefix, t.carrierCode, a(e)) {
    var o = d1(t, e, {
      useNationalPrefixFormattingRule: !0,
      getSeparatorAfterNationalPrefix: i,
      metadata: r
    });
    if (o)
      return o;
  }
  return d1(t, e, {
    useNationalPrefixFormattingRule: !1,
    getSeparatorAfterNationalPrefix: i,
    metadata: r
  });
}
function d1(t, e, n) {
  var r = n.metadata, a = n.useNationalPrefixFormattingRule, i = n.getSeparatorAfterNationalPrefix, o = la(t.nationalSignificantNumber, e, {
    carrierCode: t.carrierCode,
    useInternationalFormat: t.international,
    withNationalPrefix: a,
    metadata: r
  });
  if (a || (t.nationalPrefix ? o = t.nationalPrefix + i(e) + o : t.complexPrefixBeforeNationalSignificantNumber && (o = t.complexPrefixBeforeNationalSignificantNumber + " " + o)), Lo(o, t))
    return o;
}
function Lo(t, e) {
  return an(t) === e.getNationalDigits();
}
function Mo(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function Do(t, e) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, r.key, r);
  }
}
function Uo(t, e, n) {
  return e && Do(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
var Ho = /* @__PURE__ */ function() {
  function t() {
    Mo(this, t);
  }
  return Uo(t, [{
    key: "parse",
    value: function(n) {
      if (this.context = [{
        or: !0,
        instructions: []
      }], this.parsePattern(n), this.context.length !== 1)
        throw new Error("Non-finalized contexts left when pattern parse ended");
      var r = this.context[0], a = r.branches, i = r.instructions;
      if (a)
        return {
          op: "|",
          args: a.concat([kn(i)])
        };
      if (i.length === 0)
        throw new Error("Pattern is required");
      return i.length === 1 ? i[0] : i;
    }
  }, {
    key: "startContext",
    value: function(n) {
      this.context.push(n);
    }
  }, {
    key: "endContext",
    value: function() {
      this.context.pop();
    }
  }, {
    key: "getContext",
    value: function() {
      return this.context[this.context.length - 1];
    }
  }, {
    key: "parsePattern",
    value: function(n) {
      if (!n)
        throw new Error("Pattern is required");
      var r = n.match(Zo);
      if (!r) {
        if (jo.test(n))
          throw new Error("Illegal characters found in a pattern: ".concat(n));
        this.getContext().instructions = this.getContext().instructions.concat(n.split(""));
        return;
      }
      var a = r[1], i = n.slice(0, r.index), o = n.slice(r.index + a.length);
      switch (a) {
        case "(?:":
          i && this.parsePattern(i), this.startContext({
            or: !0,
            instructions: [],
            branches: []
          });
          break;
        case ")":
          if (!this.getContext().or)
            throw new Error('")" operator must be preceded by "(?:" operator');
          if (i && this.parsePattern(i), this.getContext().instructions.length === 0)
            throw new Error('No instructions found after "|" operator in an "or" group');
          var d = this.getContext(), s = d.branches;
          s.push(kn(this.getContext().instructions)), this.endContext(), this.getContext().instructions.push({
            op: "|",
            args: s
          });
          break;
        case "|":
          if (!this.getContext().or)
            throw new Error('"|" operator can only be used inside "or" groups');
          if (i && this.parsePattern(i), !this.getContext().branches)
            if (this.context.length === 1)
              this.getContext().branches = [];
            else
              throw new Error('"branches" not found in an "or" group context');
          this.getContext().branches.push(kn(this.getContext().instructions)), this.getContext().instructions = [];
          break;
        case "[":
          i && this.parsePattern(i), this.startContext({
            oneOfSet: !0
          });
          break;
        case "]":
          if (!this.getContext().oneOfSet)
            throw new Error('"]" operator must be preceded by "[" operator');
          this.endContext(), this.getContext().instructions.push({
            op: "[]",
            args: Vo(i)
          });
          break;
        /* istanbul ignore next */
        default:
          throw new Error("Unknown operator: ".concat(a));
      }
      o && this.parsePattern(o);
    }
  }]), t;
}();
function Vo(t) {
  for (var e = [], n = 0; n < t.length; ) {
    if (t[n] === "-") {
      if (n === 0 || n === t.length - 1)
        throw new Error("Couldn't parse a one-of set pattern: ".concat(t));
      for (var r = t[n - 1].charCodeAt(0) + 1, a = t[n + 1].charCodeAt(0) - 1, i = r; i <= a; )
        e.push(String.fromCharCode(i)), i++;
    } else
      e.push(t[n]);
    n++;
  }
  return e;
}
var jo = /[\(\)\[\]\?\:\|]/, Zo = new RegExp(
  // any of:
  "(\\||\\(\\?\\:|\\)|\\[|\\])"
);
function kn(t) {
  return t.length === 1 ? t[0] : t;
}
function s1(t, e) {
  var n = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = Bo(t)) || e) {
    n && (t = n);
    var r = 0;
    return function() {
      return r >= t.length ? { done: !0 } : { done: !1, value: t[r++] };
    };
  }
  throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bo(t, e) {
  if (t) {
    if (typeof t == "string") return l1(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return l1(t, e);
  }
}
function l1(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
function zo(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function Go(t, e) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, r.key, r);
  }
}
function Wo(t, e, n) {
  return e && Go(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
var qo = /* @__PURE__ */ function() {
  function t(e) {
    zo(this, t), this.matchTree = new Ho().parse(e);
  }
  return Wo(t, [{
    key: "match",
    value: function(n) {
      var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = r.allowOverflow;
      if (!n)
        throw new Error("String is required");
      var i = Kn(n.split(""), this.matchTree, !0);
      if (i && i.match && delete i.matchedChars, !(i && i.overflow && !a))
        return i;
    }
  }]), t;
}();
function Kn(t, e, n) {
  if (typeof e == "string") {
    var r = t.join("");
    return e.indexOf(r) === 0 ? t.length === e.length ? {
      match: !0,
      matchedChars: t
    } : {
      partialMatch: !0
      // matchedChars: characters
    } : r.indexOf(e) === 0 ? n && t.length > e.length ? {
      overflow: !0
    } : {
      match: !0,
      matchedChars: t.slice(0, e.length)
    } : void 0;
  }
  if (Array.isArray(e)) {
    for (var a = t.slice(), i = 0; i < e.length; ) {
      var o = e[i], d = Kn(a, o, n && i === e.length - 1);
      if (d) {
        if (d.overflow)
          return d;
        if (d.match) {
          if (a = a.slice(d.matchedChars.length), a.length === 0)
            return i === e.length - 1 ? {
              match: !0,
              matchedChars: t
            } : {
              partialMatch: !0
              // matchedChars: characters
            };
        } else {
          if (d.partialMatch)
            return {
              partialMatch: !0
              // matchedChars: characters
            };
          throw new Error(`Unsupported match result:
`.concat(JSON.stringify(d, null, 2)));
        }
      } else return;
      i++;
    }
    return n ? {
      overflow: !0
    } : {
      match: !0,
      matchedChars: t.slice(0, t.length - a.length)
    };
  }
  switch (e.op) {
    case "|":
      for (var s, l = s1(e.args), c; !(c = l()).done; ) {
        var u = c.value, $ = Kn(t, u, n);
        if ($) {
          if ($.overflow)
            return $;
          if ($.match)
            return {
              match: !0,
              matchedChars: $.matchedChars
            };
          if ($.partialMatch)
            s = !0;
          else
            throw new Error(`Unsupported match result:
`.concat(JSON.stringify($, null, 2)));
        }
      }
      return s ? {
        partialMatch: !0
        // matchedChars: ...
      } : void 0;
    case "[]":
      for (var h = s1(e.args), v; !(v = h()).done; ) {
        var w = v.value;
        if (t[0] === w)
          return t.length === 1 ? {
            match: !0,
            matchedChars: t
          } : n ? {
            overflow: !0
          } : {
            match: !0,
            matchedChars: [w]
          };
      }
      return;
    /* istanbul ignore next */
    default:
      throw new Error("Unsupported instruction tree: ".concat(e));
  }
}
function u1(t, e) {
  var n = typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n) return (n = n.call(t)).next.bind(n);
  if (Array.isArray(t) || (n = Yo(t)) || e) {
    n && (t = n);
    var r = 0;
    return function() {
      return r >= t.length ? { done: !0 } : { done: !1, value: t[r++] };
    };
  }
  throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Yo(t, e) {
  if (t) {
    if (typeof t == "string") return c1(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return c1(t, e);
  }
}
function c1(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
function Ko(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function Xo(t, e) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, r.key, r);
  }
}
function Jo(t, e, n) {
  return e && Xo(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
var Xn = "9", Qo = 15, ed = Qt(Xn, Qo), td = /[- ]/, nd = function() {
  return /\[([^\[\]])*\]/g;
}, rd = function() {
  return /\d(?=[^,}][^,}])/g;
}, ad = new RegExp("[" + ce + "]*\\$1[" + ce + "]*(\\$\\d[" + ce + "]*)*$"), f1 = 3, id = /* @__PURE__ */ function() {
  function t(e) {
    e.state;
    var n = e.metadata;
    Ko(this, t), this.metadata = n, this.resetFormat();
  }
  return Jo(t, [{
    key: "resetFormat",
    value: function() {
      this.chosenFormat = void 0, this.template = void 0, this.nationalNumberTemplate = void 0, this.populatedNationalNumberTemplate = void 0, this.populatedNationalNumberTemplatePosition = -1;
    }
  }, {
    key: "reset",
    value: function(n, r) {
      this.resetFormat(), n ? (this.isNANP = n.callingCode() === "1", this.matchingFormats = n.formats(), r.nationalSignificantNumber && this.narrowDownMatchingFormats(r)) : (this.isNANP = void 0, this.matchingFormats = []);
    }
    /**
     * Formats an updated phone number.
     * @param  {string} nextDigits — Additional phone number digits.
     * @param  {object} state — `AsYouType` state.
     * @return {[string]} Returns undefined if the updated phone number can't be formatted using any of the available formats.
     */
  }, {
    key: "format",
    value: function(n, r) {
      var a = this;
      if (Fo(r.nationalSignificantNumber, this.metadata))
        for (var i = u1(this.matchingFormats), o; !(o = i()).done; ) {
          var d = o.value, s = Ao(r, d, {
            metadata: this.metadata,
            shouldTryNationalPrefixFormattingRule: function(c) {
              return a.shouldTryNationalPrefixFormattingRule(c, {
                international: r.international,
                nationalPrefix: r.nationalPrefix
              });
            },
            getSeparatorAfterNationalPrefix: function(c) {
              return a.getSeparatorAfterNationalPrefix(c);
            }
          });
          if (s)
            return this.resetFormat(), this.chosenFormat = d, this.setNationalNumberTemplate(s.replace(/\d/g, le), r), this.populatedNationalNumberTemplate = s, this.populatedNationalNumberTemplatePosition = this.template.lastIndexOf(le), s;
        }
      return this.formatNationalNumberWithNextDigits(n, r);
    }
    // Formats the next phone number digits.
  }, {
    key: "formatNationalNumberWithNextDigits",
    value: function(n, r) {
      var a = this.chosenFormat, i = this.chooseFormat(r);
      if (i)
        return i === a ? this.formatNextNationalNumberDigits(n) : this.formatNextNationalNumberDigits(r.getNationalDigits());
    }
  }, {
    key: "narrowDownMatchingFormats",
    value: function(n) {
      var r = this, a = n.nationalSignificantNumber, i = n.nationalPrefix, o = n.international, d = a, s = d.length - f1;
      s < 0 && (s = 0), this.matchingFormats = this.matchingFormats.filter(function(l) {
        return r.formatSuits(l, o, i) && r.formatMatches(l, d, s);
      }), this.chosenFormat && this.matchingFormats.indexOf(this.chosenFormat) === -1 && this.resetFormat();
    }
  }, {
    key: "formatSuits",
    value: function(n, r, a) {
      return !(a && !n.usesNationalPrefix() && // !format.domesticCarrierCodeFormattingRule() &&
      !n.nationalPrefixIsOptionalWhenFormattingInNationalFormat() || !r && !a && n.nationalPrefixIsMandatoryWhenFormattingInNationalFormat());
    }
  }, {
    key: "formatMatches",
    value: function(n, r, a) {
      var i = n.leadingDigitsPatterns().length;
      if (i === 0)
        return !0;
      a = Math.min(a, i - 1);
      var o = n.leadingDigitsPatterns()[a];
      if (r.length < f1)
        try {
          return new qo(o).match(r, {
            allowOverflow: !0
          }) !== void 0;
        } catch (d) {
          return console.error(d), !0;
        }
      return new RegExp("^(".concat(o, ")")).test(r);
    }
  }, {
    key: "getFormatFormat",
    value: function(n, r) {
      return r ? n.internationalFormat() : n.format();
    }
  }, {
    key: "chooseFormat",
    value: function(n) {
      for (var r = this, a = function() {
        var l = o.value;
        return r.chosenFormat === l ? "break" : ad.test(r.getFormatFormat(l, n.international)) ? r.createTemplateForFormat(l, n) ? (r.chosenFormat = l, "break") : (r.matchingFormats = r.matchingFormats.filter(function(c) {
          return c !== l;
        }), "continue") : "continue";
      }, i = u1(this.matchingFormats.slice()), o; !(o = i()).done; ) {
        var d = a();
        if (d === "break") break;
      }
      return this.chosenFormat || this.resetFormat(), this.chosenFormat;
    }
  }, {
    key: "createTemplateForFormat",
    value: function(n, r) {
      if (!(n.pattern().indexOf("|") >= 0)) {
        var a = this.getTemplateForFormat(n, r);
        if (a)
          return this.setNationalNumberTemplate(a, r), !0;
      }
    }
  }, {
    key: "getSeparatorAfterNationalPrefix",
    value: function(n) {
      return this.isNANP || n && n.nationalPrefixFormattingRule() && td.test(n.nationalPrefixFormattingRule()) ? " " : "";
    }
  }, {
    key: "getInternationalPrefixBeforeCountryCallingCode",
    value: function(n, r) {
      var a = n.IDDPrefix, i = n.missingPlus;
      return a ? r && r.spacing === !1 ? a : a + " " : i ? "" : "+";
    }
  }, {
    key: "getTemplate",
    value: function(n) {
      if (this.template) {
        for (var r = -1, a = 0, i = n.international ? this.getInternationalPrefixBeforeCountryCallingCode(n, {
          spacing: !1
        }) : ""; a < i.length + n.getDigitsWithoutInternationalPrefix().length; )
          r = this.template.indexOf(le, r + 1), a++;
        return o1(this.template, r + 1);
      }
    }
  }, {
    key: "setNationalNumberTemplate",
    value: function(n, r) {
      this.nationalNumberTemplate = n, this.populatedNationalNumberTemplate = n, this.populatedNationalNumberTemplatePosition = -1, r.international ? this.template = this.getInternationalPrefixBeforeCountryCallingCode(r).replace(/[\d\+]/g, le) + Qt(le, r.callingCode.length) + " " + n : this.template = n;
    }
    /**
     * Generates formatting template for a national phone number,
     * optionally containing a national prefix, for a format.
     * @param  {Format} format
     * @param  {string} nationalPrefix
     * @return {string}
     */
  }, {
    key: "getTemplateForFormat",
    value: function(n, r) {
      var a = r.nationalSignificantNumber, i = r.international, o = r.nationalPrefix, d = r.complexPrefixBeforeNationalSignificantNumber, s = n.pattern();
      s = s.replace(nd(), "\\d").replace(rd(), "\\d");
      var l = ed.match(s)[0];
      if (!(a.length > l.length)) {
        var c = new RegExp("^" + s + "$"), u = a.replace(/\d/g, Xn);
        c.test(u) && (l = u);
        var $ = this.getFormatFormat(n, i), h;
        if (this.shouldTryNationalPrefixFormattingRule(n, {
          international: i,
          nationalPrefix: o
        })) {
          var v = $.replace(sa, n.nationalPrefixFormattingRule());
          if (an(n.nationalPrefixFormattingRule()) === (o || "") + an("$1") && ($ = v, h = !0, o))
            for (var w = o.length; w > 0; )
              $ = $.replace(/\d/, le), w--;
        }
        var p = l.replace(new RegExp(s), $).replace(new RegExp(Xn, "g"), le);
        return h || (d ? p = Qt(le, d.length) + " " + p : o && (p = Qt(le, o.length) + this.getSeparatorAfterNationalPrefix(n) + p)), i && (p = da(p)), p;
      }
    }
  }, {
    key: "formatNextNationalNumberDigits",
    value: function(n) {
      var r = Io(this.populatedNationalNumberTemplate, this.populatedNationalNumberTemplatePosition, n);
      if (!r) {
        this.resetFormat();
        return;
      }
      return this.populatedNationalNumberTemplate = r[0], this.populatedNationalNumberTemplatePosition = r[1], o1(this.populatedNationalNumberTemplate, this.populatedNationalNumberTemplatePosition + 1);
    }
  }, {
    key: "shouldTryNationalPrefixFormattingRule",
    value: function(n, r) {
      var a = r.international, i = r.nationalPrefix;
      if (n.nationalPrefixFormattingRule()) {
        var o = n.usesNationalPrefix();
        if (o && i || !o && !a)
          return !0;
      }
    }
  }]), t;
}();
function va(t, e) {
  return ld(t) || sd(t, e) || dd(t, e) || od();
}
function od() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function dd(t, e) {
  if (t) {
    if (typeof t == "string") return h1(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return h1(t, e);
  }
}
function h1(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
function sd(t, e) {
  var n = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n != null) {
    var r = [], a = !0, i = !1, o, d;
    try {
      for (n = n.call(t); !(a = (o = n.next()).done) && (r.push(o.value), !(e && r.length === e)); a = !0)
        ;
    } catch (s) {
      i = !0, d = s;
    } finally {
      try {
        !a && n.return != null && n.return();
      } finally {
        if (i) throw d;
      }
    }
    return r;
  }
}
function ld(t) {
  if (Array.isArray(t)) return t;
}
function ud(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function cd(t, e) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, r.key, r);
  }
}
function fd(t, e, n) {
  return e && cd(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
var hd = "[" + ce + q + "]+", $d = new RegExp("^" + hd + "$", "i"), md = "(?:[" + _n + "][" + ce + q + "]*|[" + ce + q + "]+)", pd = new RegExp("[^" + ce + q + "]+.*$"), _d = /[^\d\[\]]/, gd = /* @__PURE__ */ function() {
  function t(e) {
    var n = e.defaultCountry, r = e.defaultCallingCode, a = e.metadata, i = e.onNationalSignificantNumberChange;
    ud(this, t), this.defaultCountry = n, this.defaultCallingCode = r, this.metadata = a, this.onNationalSignificantNumberChange = i;
  }
  return fd(t, [{
    key: "input",
    value: function(n, r) {
      var a = Cd(n), i = va(a, 2), o = i[0], d = i[1], s = an(o), l;
      return d && (r.digits || (r.startInternationalNumber(), s || (l = !0))), s && this.inputDigits(s, r), {
        digits: s,
        justLeadingPlus: l
      };
    }
    /**
     * Inputs "next" phone number digits.
     * @param  {string} digits
     * @return {string} [formattedNumber] Formatted national phone number (if it can be formatted at this stage). Returning `undefined` means "don't format the national phone number at this stage".
     */
  }, {
    key: "inputDigits",
    value: function(n, r) {
      var a = r.digits, i = a.length < 3 && a.length + n.length >= 3;
      if (r.appendDigits(n), i && this.extractIddPrefix(r), this.isWaitingForCountryCallingCode(r)) {
        if (!this.extractCountryCallingCode(r))
          return;
      } else
        r.appendNationalSignificantNumberDigits(n);
      r.international || this.hasExtractedNationalSignificantNumber || this.extractNationalSignificantNumber(r.getNationalDigits(), function(o) {
        return r.update(o);
      });
    }
  }, {
    key: "isWaitingForCountryCallingCode",
    value: function(n) {
      var r = n.international, a = n.callingCode;
      return r && !a;
    }
    // Extracts a country calling code from a number
    // being entered in internatonal format.
  }, {
    key: "extractCountryCallingCode",
    value: function(n) {
      var r = ha("+" + n.getDigitsWithoutInternationalPrefix(), this.defaultCountry, this.defaultCallingCode, this.metadata.metadata), a = r.countryCallingCode, i = r.number;
      if (a)
        return n.setCallingCode(a), n.update({
          nationalSignificantNumber: i
        }), !0;
    }
  }, {
    key: "reset",
    value: function(n) {
      if (n) {
        this.hasSelectedNumberingPlan = !0;
        var r = n._nationalPrefixForParsing();
        this.couldPossiblyExtractAnotherNationalSignificantNumber = r && _d.test(r);
      } else
        this.hasSelectedNumberingPlan = void 0, this.couldPossiblyExtractAnotherNationalSignificantNumber = void 0;
    }
    /**
     * Extracts a national (significant) number from user input.
     * Google's library is different in that it only applies `national_prefix_for_parsing`
     * and doesn't apply `national_prefix_transform_rule` after that.
     * https://github.com/google/libphonenumber/blob/a3d70b0487875475e6ad659af404943211d26456/java/libphonenumber/src/com/google/i18n/phonenumbers/AsYouTypeFormatter.java#L539
     * @return {boolean} [extracted]
     */
  }, {
    key: "extractNationalSignificantNumber",
    value: function(n, r) {
      if (this.hasSelectedNumberingPlan) {
        var a = Gn(n, this.metadata), i = a.nationalPrefix, o = a.nationalNumber, d = a.carrierCode;
        if (o !== n)
          return this.onExtractedNationalNumber(i, d, o, n, r), !0;
      }
    }
    /**
     * In Google's code this function is called "attempt to extract longer NDD".
     * "Some national prefixes are a substring of others", they say.
     * @return {boolean} [result] — Returns `true` if extracting a national prefix produced different results from what they were.
     */
  }, {
    key: "extractAnotherNationalSignificantNumber",
    value: function(n, r, a) {
      if (!this.hasExtractedNationalSignificantNumber)
        return this.extractNationalSignificantNumber(n, a);
      if (this.couldPossiblyExtractAnotherNationalSignificantNumber) {
        var i = Gn(n, this.metadata), o = i.nationalPrefix, d = i.nationalNumber, s = i.carrierCode;
        if (d !== r)
          return this.onExtractedNationalNumber(o, s, d, n, a), !0;
      }
    }
  }, {
    key: "onExtractedNationalNumber",
    value: function(n, r, a, i, o) {
      var d, s, l = i.lastIndexOf(a);
      if (l >= 0 && l === i.length - a.length) {
        s = !0;
        var c = i.slice(0, l);
        c !== n && (d = c);
      }
      o({
        nationalPrefix: n,
        carrierCode: r,
        nationalSignificantNumber: a,
        nationalSignificantNumberMatchesInput: s,
        complexPrefixBeforeNationalSignificantNumber: d
      }), this.hasExtractedNationalSignificantNumber = !0, this.onNationalSignificantNumberChange();
    }
  }, {
    key: "reExtractNationalSignificantNumber",
    value: function(n) {
      if (this.extractAnotherNationalSignificantNumber(n.getNationalDigits(), n.nationalSignificantNumber, function(r) {
        return n.update(r);
      }))
        return !0;
      if (this.extractIddPrefix(n))
        return this.extractCallingCodeAndNationalSignificantNumber(n), !0;
      if (this.fixMissingPlus(n))
        return this.extractCallingCodeAndNationalSignificantNumber(n), !0;
    }
  }, {
    key: "extractIddPrefix",
    value: function(n) {
      var r = n.international, a = n.IDDPrefix, i = n.digits;
      if (n.nationalSignificantNumber, !(r || a)) {
        var o = ca(i, this.defaultCountry, this.defaultCallingCode, this.metadata.metadata);
        if (o !== void 0 && o !== i)
          return n.update({
            IDDPrefix: i.slice(0, i.length - o.length)
          }), this.startInternationalNumber(n, {
            country: void 0,
            callingCode: void 0
          }), !0;
      }
    }
  }, {
    key: "fixMissingPlus",
    value: function(n) {
      if (!n.international) {
        var r = fa(n.digits, this.defaultCountry, this.defaultCallingCode, this.metadata.metadata), a = r.countryCallingCode;
        if (r.number, a)
          return n.update({
            missingPlus: !0
          }), this.startInternationalNumber(n, {
            country: n.country,
            callingCode: a
          }), !0;
      }
    }
  }, {
    key: "startInternationalNumber",
    value: function(n, r) {
      var a = r.country, i = r.callingCode;
      n.startInternationalNumber(a, i), n.nationalSignificantNumber && (n.resetNationalSignificantNumber(), this.onNationalSignificantNumberChange(), this.hasExtractedNationalSignificantNumber = void 0);
    }
  }, {
    key: "extractCallingCodeAndNationalSignificantNumber",
    value: function(n) {
      this.extractCountryCallingCode(n) && this.extractNationalSignificantNumber(n.getNationalDigits(), function(r) {
        return n.update(r);
      });
    }
  }]), t;
}();
function vd(t) {
  var e = t.search(md);
  if (!(e < 0)) {
    t = t.slice(e);
    var n;
    return t[0] === "+" && (n = !0, t = t.slice(1)), t = t.replace(pd, ""), n && (t = "+" + t), t;
  }
}
function yd(t) {
  var e = vd(t) || "";
  return e[0] === "+" ? [e.slice(1), !0] : [e];
}
function Cd(t) {
  var e = yd(t), n = va(e, 2), r = n[0], a = n[1];
  return $d.test(r) || (r = ""), [r, a];
}
function bd(t, e) {
  return Ed(t) || xd(t, e) || wd(t, e) || Nd();
}
function Nd() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wd(t, e) {
  if (t) {
    if (typeof t == "string") return $1(t, e);
    var n = Object.prototype.toString.call(t).slice(8, -1);
    if (n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set") return Array.from(t);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return $1(t, e);
  }
}
function $1(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, r = new Array(e); n < e; n++)
    r[n] = t[n];
  return r;
}
function xd(t, e) {
  var n = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n != null) {
    var r = [], a = !0, i = !1, o, d;
    try {
      for (n = n.call(t); !(a = (o = n.next()).done) && (r.push(o.value), !(e && r.length === e)); a = !0)
        ;
    } catch (s) {
      i = !0, d = s;
    } finally {
      try {
        !a && n.return != null && n.return();
      } finally {
        if (i) throw d;
      }
    }
    return r;
  }
}
function Ed(t) {
  if (Array.isArray(t)) return t;
}
function Pd(t, e) {
  if (!(t instanceof e))
    throw new TypeError("Cannot call a class as a function");
}
function Sd(t, e) {
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(t, r.key, r);
  }
}
function Td(t, e, n) {
  return e && Sd(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
var ya = /* @__PURE__ */ function() {
  function t(e, n) {
    Pd(this, t), this.metadata = new z(n);
    var r = this.getCountryAndCallingCode(e), a = bd(r, 2), i = a[0], o = a[1];
    this.defaultCountry = i, this.defaultCallingCode = o, this.reset();
  }
  return Td(t, [{
    key: "getCountryAndCallingCode",
    value: function(n) {
      var r, a;
      return n && (mt(n) ? (r = n.defaultCountry, a = n.defaultCallingCode) : r = n), r && !this.metadata.hasCountry(r) && (r = void 0), [r, a];
    }
    /**
     * Inputs "next" phone number characters.
     * @param  {string} text
     * @return {string} Formatted phone number characters that have been input so far.
     */
  }, {
    key: "input",
    value: function(n) {
      var r = this.parser.input(n, this.state), a = r.digits, i = r.justLeadingPlus;
      if (i)
        this.formattedOutput = "+";
      else if (a) {
        this.determineTheCountryIfNeeded(), this.state.nationalSignificantNumber && this.formatter.narrowDownMatchingFormats(this.state);
        var o;
        if (this.metadata.hasSelectedNumberingPlan() && (o = this.formatter.format(a, this.state)), o === void 0 && this.parser.reExtractNationalSignificantNumber(this.state)) {
          this.determineTheCountryIfNeeded();
          var d = this.state.getNationalDigits();
          d && (o = this.formatter.format(d, this.state));
        }
        this.formattedOutput = o ? this.getFullNumber(o) : this.getNonFormattedNumber();
      }
      return this.formattedOutput;
    }
  }, {
    key: "reset",
    value: function() {
      var n = this;
      return this.state = new So({
        onCountryChange: function(a) {
          n.country = a;
        },
        onCallingCodeChange: function(a, i) {
          n.metadata.selectNumberingPlan(i, a), n.formatter.reset(n.metadata.numberingPlan, n.state), n.parser.reset(n.metadata.numberingPlan);
        }
      }), this.formatter = new id({
        state: this.state,
        metadata: this.metadata
      }), this.parser = new gd({
        defaultCountry: this.defaultCountry,
        defaultCallingCode: this.defaultCallingCode,
        metadata: this.metadata,
        state: this.state,
        onNationalSignificantNumberChange: function() {
          n.determineTheCountryIfNeeded(), n.formatter.reset(n.metadata.numberingPlan, n.state);
        }
      }), this.state.reset({
        country: this.defaultCountry,
        callingCode: this.defaultCallingCode
      }), this.formattedOutput = "", this;
    }
    /**
     * Returns `true` if the phone number is being input in international format.
     * In other words, returns `true` if and only if the parsed phone number starts with a `"+"`.
     * @return {boolean}
     */
  }, {
    key: "isInternational",
    value: function() {
      return this.state.international;
    }
    /**
     * Returns the "calling code" part of the phone number when it's being input
     * in an international format.
     * If no valid calling code has been entered so far, returns `undefined`.
     * @return {string} [callingCode]
     */
  }, {
    key: "getCallingCode",
    value: function() {
      if (this.isInternational())
        return this.state.callingCode;
    }
    // A legacy alias.
  }, {
    key: "getCountryCallingCode",
    value: function() {
      return this.getCallingCode();
    }
    /**
     * Returns a two-letter country code of the phone number.
     * Returns `undefined` for "non-geographic" phone numbering plans.
     * Returns `undefined` if no phone number has been input yet.
     * @return {string} [country]
     */
  }, {
    key: "getCountry",
    value: function() {
      var n = this.state.digits;
      if (n)
        return this._getCountry();
    }
    /**
     * Returns a two-letter country code of the phone number.
     * Returns `undefined` for "non-geographic" phone numbering plans.
     * @return {string} [country]
     */
  }, {
    key: "_getCountry",
    value: function() {
      var n = this.state.country;
      return n;
    }
  }, {
    key: "determineTheCountryIfNeeded",
    value: function() {
      (!this.state.country || this.isCountryCallingCodeAmbiguous()) && this.determineTheCountry();
    }
    // Prepends `+CountryCode ` in case of an international phone number
  }, {
    key: "getFullNumber",
    value: function(n) {
      var r = this;
      if (this.isInternational()) {
        var a = function(d) {
          return r.formatter.getInternationalPrefixBeforeCountryCallingCode(r.state, {
            spacing: !!d
          }) + d;
        }, i = this.state.callingCode;
        return a(i ? n ? "".concat(i, " ").concat(n) : i : "".concat(this.state.getDigitsWithoutInternationalPrefix()));
      }
      return n;
    }
  }, {
    key: "getNonFormattedNationalNumberWithPrefix",
    value: function() {
      var n = this.state, r = n.nationalSignificantNumber, a = n.complexPrefixBeforeNationalSignificantNumber, i = n.nationalPrefix, o = r, d = a || i;
      return d && (o = d + o), o;
    }
  }, {
    key: "getNonFormattedNumber",
    value: function() {
      var n = this.state.nationalSignificantNumberMatchesInput;
      return this.getFullNumber(n ? this.getNonFormattedNationalNumberWithPrefix() : this.state.getNationalDigits());
    }
  }, {
    key: "getNonFormattedTemplate",
    value: function() {
      var n = this.getNonFormattedNumber();
      if (n)
        return n.replace(/[\+\d]/g, le);
    }
  }, {
    key: "isCountryCallingCodeAmbiguous",
    value: function() {
      var n = this.state.callingCode, r = this.metadata.getCountryCodesForCallingCode(n);
      return r && r.length > 1;
    }
    // Determines the country of the phone number
    // entered so far based on the country phone code
    // and the national phone number.
  }, {
    key: "determineTheCountry",
    value: function() {
      this.state.setCountry(ma(this.isInternational() ? this.state.callingCode : this.defaultCallingCode, {
        nationalNumber: this.state.nationalSignificantNumber,
        defaultCountry: this.defaultCountry,
        metadata: this.metadata
      }));
    }
    /**
     * Returns a E.164 phone number value for the user's input.
     *
     * For example, for country `"US"` and input `"(222) 333-4444"`
     * it will return `"+12223334444"`.
     *
     * For international phone number input, it will also auto-correct
     * some minor errors such as using a national prefix when writing
     * an international phone number. For example, if the user inputs
     * `"+44 0 7400 000000"` then it will return an auto-corrected
     * `"+447400000000"` phone number value.
     *
     * Will return `undefined` if no digits have been input,
     * or when inputting a phone number in national format and no
     * default country or default "country calling code" have been set.
     *
     * @return {string} [value]
     */
  }, {
    key: "getNumberValue",
    value: function() {
      var n = this.state, r = n.digits, a = n.callingCode, i = n.country, o = n.nationalSignificantNumber;
      if (r) {
        if (this.isInternational())
          return a ? "+" + a + o : "+" + r;
        if (i || a) {
          var d = i ? this.metadata.countryCallingCode() : a;
          return "+" + d + o;
        }
      }
    }
    /**
     * Returns an instance of `PhoneNumber` class.
     * Will return `undefined` if no national (significant) number
     * digits have been entered so far, or if no `defaultCountry` has been
     * set and the user enters a phone number not in international format.
     */
  }, {
    key: "getNumber",
    value: function() {
      var n = this.state, r = n.nationalSignificantNumber, a = n.carrierCode, i = n.callingCode, o = this._getCountry();
      if (r && !(!o && !i)) {
        if (o && o === this.defaultCountry) {
          var d = new z(this.metadata.metadata);
          d.selectNumberingPlan(o);
          var s = d.numberingPlan.callingCode(), l = this.metadata.getCountryCodesForCallingCode(s);
          if (l.length > 1) {
            var c = $a(r, {
              countries: l,
              defaultCountry: this.defaultCountry,
              metadata: this.metadata.metadata
            });
            c && (o = c);
          }
        }
        var u = new ua(o || i, r, this.metadata.metadata);
        return a && (u.carrierCode = a), u;
      }
    }
    /**
     * Returns `true` if the phone number is "possible".
     * Is just a shortcut for `PhoneNumber.isPossible()`.
     * @return {boolean}
     */
  }, {
    key: "isPossible",
    value: function() {
      var n = this.getNumber();
      return n ? n.isPossible() : !1;
    }
    /**
     * Returns `true` if the phone number is "valid".
     * Is just a shortcut for `PhoneNumber.isValid()`.
     * @return {boolean}
     */
  }, {
    key: "isValid",
    value: function() {
      var n = this.getNumber();
      return n ? n.isValid() : !1;
    }
    /**
     * @deprecated
     * This method is used in `react-phone-number-input/source/input-control.js`
     * in versions before `3.0.16`.
     */
  }, {
    key: "getNationalNumber",
    value: function() {
      return this.state.nationalSignificantNumber;
    }
    /**
     * Returns the phone number characters entered by the user.
     * @return {string}
     */
  }, {
    key: "getChars",
    value: function() {
      return (this.state.international ? "+" : "") + this.state.digits;
    }
    /**
     * Returns the template for the formatted phone number.
     * @return {string}
     */
  }, {
    key: "getTemplate",
    value: function() {
      return this.formatter.getTemplate(this.state) || this.getNonFormattedTemplate() || "";
    }
  }]), t;
}();
function kd() {
  return ea(bo, arguments);
}
function Od() {
  return ea(wo, arguments);
}
function dn(t) {
  return ya.call(this, t, Q1);
}
dn.prototype = Object.create(ya.prototype, {});
dn.prototype.constructor = dn;
var F;
(function(t) {
  t.assertEqual = (a) => a;
  function e(a) {
  }
  t.assertIs = e;
  function n(a) {
    throw new Error();
  }
  t.assertNever = n, t.arrayToEnum = (a) => {
    const i = {};
    for (const o of a)
      i[o] = o;
    return i;
  }, t.getValidEnumValues = (a) => {
    const i = t.objectKeys(a).filter((d) => typeof a[a[d]] != "number"), o = {};
    for (const d of i)
      o[d] = a[d];
    return t.objectValues(o);
  }, t.objectValues = (a) => t.objectKeys(a).map(function(i) {
    return a[i];
  }), t.objectKeys = typeof Object.keys == "function" ? (a) => Object.keys(a) : (a) => {
    const i = [];
    for (const o in a)
      Object.prototype.hasOwnProperty.call(a, o) && i.push(o);
    return i;
  }, t.find = (a, i) => {
    for (const o of a)
      if (i(o))
        return o;
  }, t.isInteger = typeof Number.isInteger == "function" ? (a) => Number.isInteger(a) : (a) => typeof a == "number" && isFinite(a) && Math.floor(a) === a;
  function r(a, i = " | ") {
    return a.map((o) => typeof o == "string" ? `'${o}'` : o).join(i);
  }
  t.joinValues = r, t.jsonStringifyReplacer = (a, i) => typeof i == "bigint" ? i.toString() : i;
})(F || (F = {}));
var Jn;
(function(t) {
  t.mergeShapes = (e, n) => ({
    ...e,
    ...n
    // second overwrites first
  });
})(Jn || (Jn = {}));
const y = F.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), Ce = (t) => {
  switch (typeof t) {
    case "undefined":
      return y.undefined;
    case "string":
      return y.string;
    case "number":
      return isNaN(t) ? y.nan : y.number;
    case "boolean":
      return y.boolean;
    case "function":
      return y.function;
    case "bigint":
      return y.bigint;
    case "symbol":
      return y.symbol;
    case "object":
      return Array.isArray(t) ? y.array : t === null ? y.null : t.then && typeof t.then == "function" && t.catch && typeof t.catch == "function" ? y.promise : typeof Map < "u" && t instanceof Map ? y.map : typeof Set < "u" && t instanceof Set ? y.set : typeof Date < "u" && t instanceof Date ? y.date : y.object;
    default:
      return y.unknown;
  }
}, m = F.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]), Id = (t) => JSON.stringify(t, null, 2).replace(/"([^"]+)":/g, "$1:");
class ne extends Error {
  get errors() {
    return this.issues;
  }
  constructor(e) {
    super(), this.issues = [], this.addIssue = (r) => {
      this.issues = [...this.issues, r];
    }, this.addIssues = (r = []) => {
      this.issues = [...this.issues, ...r];
    };
    const n = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, n) : this.__proto__ = n, this.name = "ZodError", this.issues = e;
  }
  format(e) {
    const n = e || function(i) {
      return i.message;
    }, r = { _errors: [] }, a = (i) => {
      for (const o of i.issues)
        if (o.code === "invalid_union")
          o.unionErrors.map(a);
        else if (o.code === "invalid_return_type")
          a(o.returnTypeError);
        else if (o.code === "invalid_arguments")
          a(o.argumentsError);
        else if (o.path.length === 0)
          r._errors.push(n(o));
        else {
          let d = r, s = 0;
          for (; s < o.path.length; ) {
            const l = o.path[s];
            s === o.path.length - 1 ? (d[l] = d[l] || { _errors: [] }, d[l]._errors.push(n(o))) : d[l] = d[l] || { _errors: [] }, d = d[l], s++;
          }
        }
    };
    return a(this), r;
  }
  static assert(e) {
    if (!(e instanceof ne))
      throw new Error(`Not a ZodError: ${e}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, F.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(e = (n) => n.message) {
    const n = {}, r = [];
    for (const a of this.issues)
      a.path.length > 0 ? (n[a.path[0]] = n[a.path[0]] || [], n[a.path[0]].push(e(a))) : r.push(e(a));
    return { formErrors: r, fieldErrors: n };
  }
  get formErrors() {
    return this.flatten();
  }
}
ne.create = (t) => new ne(t);
const at = (t, e) => {
  let n;
  switch (t.code) {
    case m.invalid_type:
      t.received === y.undefined ? n = "Required" : n = `Expected ${t.expected}, received ${t.received}`;
      break;
    case m.invalid_literal:
      n = `Invalid literal value, expected ${JSON.stringify(t.expected, F.jsonStringifyReplacer)}`;
      break;
    case m.unrecognized_keys:
      n = `Unrecognized key(s) in object: ${F.joinValues(t.keys, ", ")}`;
      break;
    case m.invalid_union:
      n = "Invalid input";
      break;
    case m.invalid_union_discriminator:
      n = `Invalid discriminator value. Expected ${F.joinValues(t.options)}`;
      break;
    case m.invalid_enum_value:
      n = `Invalid enum value. Expected ${F.joinValues(t.options)}, received '${t.received}'`;
      break;
    case m.invalid_arguments:
      n = "Invalid function arguments";
      break;
    case m.invalid_return_type:
      n = "Invalid function return type";
      break;
    case m.invalid_date:
      n = "Invalid date";
      break;
    case m.invalid_string:
      typeof t.validation == "object" ? "includes" in t.validation ? (n = `Invalid input: must include "${t.validation.includes}"`, typeof t.validation.position == "number" && (n = `${n} at one or more positions greater than or equal to ${t.validation.position}`)) : "startsWith" in t.validation ? n = `Invalid input: must start with "${t.validation.startsWith}"` : "endsWith" in t.validation ? n = `Invalid input: must end with "${t.validation.endsWith}"` : F.assertNever(t.validation) : t.validation !== "regex" ? n = `Invalid ${t.validation}` : n = "Invalid";
      break;
    case m.too_small:
      t.type === "array" ? n = `Array must contain ${t.exact ? "exactly" : t.inclusive ? "at least" : "more than"} ${t.minimum} element(s)` : t.type === "string" ? n = `String must contain ${t.exact ? "exactly" : t.inclusive ? "at least" : "over"} ${t.minimum} character(s)` : t.type === "number" ? n = `Number must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${t.minimum}` : t.type === "date" ? n = `Date must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(t.minimum))}` : n = "Invalid input";
      break;
    case m.too_big:
      t.type === "array" ? n = `Array must contain ${t.exact ? "exactly" : t.inclusive ? "at most" : "less than"} ${t.maximum} element(s)` : t.type === "string" ? n = `String must contain ${t.exact ? "exactly" : t.inclusive ? "at most" : "under"} ${t.maximum} character(s)` : t.type === "number" ? n = `Number must be ${t.exact ? "exactly" : t.inclusive ? "less than or equal to" : "less than"} ${t.maximum}` : t.type === "bigint" ? n = `BigInt must be ${t.exact ? "exactly" : t.inclusive ? "less than or equal to" : "less than"} ${t.maximum}` : t.type === "date" ? n = `Date must be ${t.exact ? "exactly" : t.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(t.maximum))}` : n = "Invalid input";
      break;
    case m.custom:
      n = "Invalid input";
      break;
    case m.invalid_intersection_types:
      n = "Intersection results could not be merged";
      break;
    case m.not_multiple_of:
      n = `Number must be a multiple of ${t.multipleOf}`;
      break;
    case m.not_finite:
      n = "Number must be finite";
      break;
    default:
      n = e.defaultError, F.assertNever(t);
  }
  return { message: n };
};
let Ca = at;
function Ad(t) {
  Ca = t;
}
function sn() {
  return Ca;
}
const ln = (t) => {
  const { data: e, path: n, errorMaps: r, issueData: a } = t, i = [...n, ...a.path || []], o = {
    ...a,
    path: i
  };
  if (a.message !== void 0)
    return {
      ...a,
      path: i,
      message: a.message
    };
  let d = "";
  const s = r.filter((l) => !!l).slice().reverse();
  for (const l of s)
    d = l(o, { data: e, defaultError: d }).message;
  return {
    ...a,
    path: i,
    message: d
  };
}, Fd = [];
function _(t, e) {
  const n = sn(), r = ln({
    issueData: e,
    data: t.data,
    path: t.path,
    errorMaps: [
      t.common.contextualErrorMap,
      // contextual error map is first priority
      t.schemaErrorMap,
      // then schema-bound map if available
      n,
      // then global override map
      n === at ? void 0 : at
      // then global default map
    ].filter((a) => !!a)
  });
  t.common.issues.push(r);
}
class W {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(e, n) {
    const r = [];
    for (const a of n) {
      if (a.status === "aborted")
        return E;
      a.status === "dirty" && e.dirty(), r.push(a.value);
    }
    return { status: e.value, value: r };
  }
  static async mergeObjectAsync(e, n) {
    const r = [];
    for (const a of n) {
      const i = await a.key, o = await a.value;
      r.push({
        key: i,
        value: o
      });
    }
    return W.mergeObjectSync(e, r);
  }
  static mergeObjectSync(e, n) {
    const r = {};
    for (const a of n) {
      const { key: i, value: o } = a;
      if (i.status === "aborted" || o.status === "aborted")
        return E;
      i.status === "dirty" && e.dirty(), o.status === "dirty" && e.dirty(), i.value !== "__proto__" && (typeof o.value < "u" || a.alwaysSet) && (r[i.value] = o.value);
    }
    return { status: e.value, value: r };
  }
}
const E = Object.freeze({
  status: "aborted"
}), Xe = (t) => ({ status: "dirty", value: t }), Y = (t) => ({ status: "valid", value: t }), Qn = (t) => t.status === "aborted", er = (t) => t.status === "dirty", Ze = (t) => t.status === "valid", yt = (t) => typeof Promise < "u" && t instanceof Promise;
function un(t, e, n, r) {
  if (typeof e == "function" ? t !== e || !0 : !e.has(t)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return e.get(t);
}
function ba(t, e, n, r, a) {
  if (typeof e == "function" ? t !== e || !0 : !e.has(t)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return e.set(t, n), n;
}
var b;
(function(t) {
  t.errToObj = (e) => typeof e == "string" ? { message: e } : e || {}, t.toString = (e) => typeof e == "string" ? e : e == null ? void 0 : e.message;
})(b || (b = {}));
var ft, ht;
class _e {
  constructor(e, n, r, a) {
    this._cachedPath = [], this.parent = e, this.data = n, this._path = r, this._key = a;
  }
  get path() {
    return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const m1 = (t, e) => {
  if (Ze(e))
    return { success: !0, data: e.value };
  if (!t.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const n = new ne(t.common.issues);
      return this._error = n, this._error;
    }
  };
};
function S(t) {
  if (!t)
    return {};
  const { errorMap: e, invalid_type_error: n, required_error: r, description: a } = t;
  if (e && (n || r))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e ? { errorMap: e, description: a } : { errorMap: (o, d) => {
    var s, l;
    const { message: c } = t;
    return o.code === "invalid_enum_value" ? { message: c ?? d.defaultError } : typeof d.data > "u" ? { message: (s = c ?? r) !== null && s !== void 0 ? s : d.defaultError } : o.code !== "invalid_type" ? { message: d.defaultError } : { message: (l = c ?? n) !== null && l !== void 0 ? l : d.defaultError };
  }, description: a };
}
class O {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return Ce(e.data);
  }
  _getOrReturnCtx(e, n) {
    return n || {
      common: e.parent.common,
      data: e.data,
      parsedType: Ce(e.data),
      schemaErrorMap: this._def.errorMap,
      path: e.path,
      parent: e.parent
    };
  }
  _processInputParams(e) {
    return {
      status: new W(),
      ctx: {
        common: e.parent.common,
        data: e.data,
        parsedType: Ce(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    const n = this._parse(e);
    if (yt(n))
      throw new Error("Synchronous parse encountered promise.");
    return n;
  }
  _parseAsync(e) {
    const n = this._parse(e);
    return Promise.resolve(n);
  }
  parse(e, n) {
    const r = this.safeParse(e, n);
    if (r.success)
      return r.data;
    throw r.error;
  }
  safeParse(e, n) {
    var r;
    const a = {
      common: {
        issues: [],
        async: (r = n == null ? void 0 : n.async) !== null && r !== void 0 ? r : !1,
        contextualErrorMap: n == null ? void 0 : n.errorMap
      },
      path: (n == null ? void 0 : n.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: Ce(e)
    }, i = this._parseSync({ data: e, path: a.path, parent: a });
    return m1(a, i);
  }
  "~validate"(e) {
    var n, r;
    const a = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: Ce(e)
    };
    if (!this["~standard"].async)
      try {
        const i = this._parseSync({ data: e, path: [], parent: a });
        return Ze(i) ? {
          value: i.value
        } : {
          issues: a.common.issues
        };
      } catch (i) {
        !((r = (n = i == null ? void 0 : i.message) === null || n === void 0 ? void 0 : n.toLowerCase()) === null || r === void 0) && r.includes("encountered") && (this["~standard"].async = !0), a.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: e, path: [], parent: a }).then((i) => Ze(i) ? {
      value: i.value
    } : {
      issues: a.common.issues
    });
  }
  async parseAsync(e, n) {
    const r = await this.safeParseAsync(e, n);
    if (r.success)
      return r.data;
    throw r.error;
  }
  async safeParseAsync(e, n) {
    const r = {
      common: {
        issues: [],
        contextualErrorMap: n == null ? void 0 : n.errorMap,
        async: !0
      },
      path: (n == null ? void 0 : n.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: Ce(e)
    }, a = this._parse({ data: e, path: r.path, parent: r }), i = await (yt(a) ? a : Promise.resolve(a));
    return m1(r, i);
  }
  refine(e, n) {
    const r = (a) => typeof n == "string" || typeof n > "u" ? { message: n } : typeof n == "function" ? n(a) : n;
    return this._refinement((a, i) => {
      const o = e(a), d = () => i.addIssue({
        code: m.custom,
        ...r(a)
      });
      return typeof Promise < "u" && o instanceof Promise ? o.then((s) => s ? !0 : (d(), !1)) : o ? !0 : (d(), !1);
    });
  }
  refinement(e, n) {
    return this._refinement((r, a) => e(r) ? !0 : (a.addIssue(typeof n == "function" ? n(r, a) : n), !1));
  }
  _refinement(e) {
    return new he({
      schema: this,
      typeName: x.ZodEffects,
      effect: { type: "refinement", refinement: e }
    });
  }
  superRefine(e) {
    return this._refinement(e);
  }
  constructor(e) {
    this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (n) => this["~validate"](n)
    };
  }
  optional() {
    return pe.create(this, this._def);
  }
  nullable() {
    return Ie.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return fe.create(this);
  }
  promise() {
    return ot.create(this, this._def);
  }
  or(e) {
    return wt.create([this, e], this._def);
  }
  and(e) {
    return xt.create(this, e, this._def);
  }
  transform(e) {
    return new he({
      ...S(this._def),
      schema: this,
      typeName: x.ZodEffects,
      effect: { type: "transform", transform: e }
    });
  }
  default(e) {
    const n = typeof e == "function" ? e : () => e;
    return new kt({
      ...S(this._def),
      innerType: this,
      defaultValue: n,
      typeName: x.ZodDefault
    });
  }
  brand() {
    return new fr({
      typeName: x.ZodBranded,
      type: this,
      ...S(this._def)
    });
  }
  catch(e) {
    const n = typeof e == "function" ? e : () => e;
    return new Ot({
      ...S(this._def),
      innerType: this,
      catchValue: n,
      typeName: x.ZodCatch
    });
  }
  describe(e) {
    const n = this.constructor;
    return new n({
      ...this._def,
      description: e
    });
  }
  pipe(e) {
    return Mt.create(this, e);
  }
  readonly() {
    return It.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const Rd = /^c[^\s-]{8,}$/i, Ld = /^[0-9a-z]+$/, Md = /^[0-9A-HJKMNP-TV-Z]{26}$/i, Dd = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, Ud = /^[a-z0-9_-]{21}$/i, Hd = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, Vd = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, jd = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, Zd = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let On;
const Bd = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, zd = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Gd = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Wd = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, qd = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Yd = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Na = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Kd = new RegExp(`^${Na}$`);
function wa(t) {
  let e = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
  return t.precision ? e = `${e}\\.\\d{${t.precision}}` : t.precision == null && (e = `${e}(\\.\\d+)?`), e;
}
function Xd(t) {
  return new RegExp(`^${wa(t)}$`);
}
function xa(t) {
  let e = `${Na}T${wa(t)}`;
  const n = [];
  return n.push(t.local ? "Z?" : "Z"), t.offset && n.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${n.join("|")})`, new RegExp(`^${e}$`);
}
function Jd(t, e) {
  return !!((e === "v4" || !e) && Bd.test(t) || (e === "v6" || !e) && Gd.test(t));
}
function Qd(t, e) {
  if (!Hd.test(t))
    return !1;
  try {
    const [n] = t.split("."), r = n.replace(/-/g, "+").replace(/_/g, "/").padEnd(n.length + (4 - n.length % 4) % 4, "="), a = JSON.parse(atob(r));
    return !(typeof a != "object" || a === null || !a.typ || !a.alg || e && a.alg !== e);
  } catch {
    return !1;
  }
}
function es(t, e) {
  return !!((e === "v4" || !e) && zd.test(t) || (e === "v6" || !e) && Wd.test(t));
}
class ue extends O {
  _parse(e) {
    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== y.string) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: m.invalid_type,
        expected: y.string,
        received: i.parsedType
      }), E;
    }
    const r = new W();
    let a;
    for (const i of this._def.checks)
      if (i.kind === "min")
        e.data.length < i.value && (a = this._getOrReturnCtx(e, a), _(a, {
          code: m.too_small,
          minimum: i.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: i.message
        }), r.dirty());
      else if (i.kind === "max")
        e.data.length > i.value && (a = this._getOrReturnCtx(e, a), _(a, {
          code: m.too_big,
          maximum: i.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: i.message
        }), r.dirty());
      else if (i.kind === "length") {
        const o = e.data.length > i.value, d = e.data.length < i.value;
        (o || d) && (a = this._getOrReturnCtx(e, a), o ? _(a, {
          code: m.too_big,
          maximum: i.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: i.message
        }) : d && _(a, {
          code: m.too_small,
          minimum: i.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: i.message
        }), r.dirty());
      } else if (i.kind === "email")
        jd.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
          validation: "email",
          code: m.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "emoji")
        On || (On = new RegExp(Zd, "u")), On.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
          validation: "emoji",
          code: m.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "uuid")
        Dd.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
          validation: "uuid",
          code: m.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "nanoid")
        Ud.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
          validation: "nanoid",
          code: m.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "cuid")
        Rd.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
          validation: "cuid",
          code: m.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "cuid2")
        Ld.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
          validation: "cuid2",
          code: m.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "ulid")
        Md.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
          validation: "ulid",
          code: m.invalid_string,
          message: i.message
        }), r.dirty());
      else if (i.kind === "url")
        try {
          new URL(e.data);
        } catch {
          a = this._getOrReturnCtx(e, a), _(a, {
            validation: "url",
            code: m.invalid_string,
            message: i.message
          }), r.dirty();
        }
      else i.kind === "regex" ? (i.regex.lastIndex = 0, i.regex.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
        validation: "regex",
        code: m.invalid_string,
        message: i.message
      }), r.dirty())) : i.kind === "trim" ? e.data = e.data.trim() : i.kind === "includes" ? e.data.includes(i.value, i.position) || (a = this._getOrReturnCtx(e, a), _(a, {
        code: m.invalid_string,
        validation: { includes: i.value, position: i.position },
        message: i.message
      }), r.dirty()) : i.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : i.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : i.kind === "startsWith" ? e.data.startsWith(i.value) || (a = this._getOrReturnCtx(e, a), _(a, {
        code: m.invalid_string,
        validation: { startsWith: i.value },
        message: i.message
      }), r.dirty()) : i.kind === "endsWith" ? e.data.endsWith(i.value) || (a = this._getOrReturnCtx(e, a), _(a, {
        code: m.invalid_string,
        validation: { endsWith: i.value },
        message: i.message
      }), r.dirty()) : i.kind === "datetime" ? xa(i).test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
        code: m.invalid_string,
        validation: "datetime",
        message: i.message
      }), r.dirty()) : i.kind === "date" ? Kd.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
        code: m.invalid_string,
        validation: "date",
        message: i.message
      }), r.dirty()) : i.kind === "time" ? Xd(i).test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
        code: m.invalid_string,
        validation: "time",
        message: i.message
      }), r.dirty()) : i.kind === "duration" ? Vd.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
        validation: "duration",
        code: m.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "ip" ? Jd(e.data, i.version) || (a = this._getOrReturnCtx(e, a), _(a, {
        validation: "ip",
        code: m.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "jwt" ? Qd(e.data, i.alg) || (a = this._getOrReturnCtx(e, a), _(a, {
        validation: "jwt",
        code: m.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "cidr" ? es(e.data, i.version) || (a = this._getOrReturnCtx(e, a), _(a, {
        validation: "cidr",
        code: m.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "base64" ? qd.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
        validation: "base64",
        code: m.invalid_string,
        message: i.message
      }), r.dirty()) : i.kind === "base64url" ? Yd.test(e.data) || (a = this._getOrReturnCtx(e, a), _(a, {
        validation: "base64url",
        code: m.invalid_string,
        message: i.message
      }), r.dirty()) : F.assertNever(i);
    return { status: r.value, value: e.data };
  }
  _regex(e, n, r) {
    return this.refinement((a) => e.test(a), {
      validation: n,
      code: m.invalid_string,
      ...b.errToObj(r)
    });
  }
  _addCheck(e) {
    return new ue({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  email(e) {
    return this._addCheck({ kind: "email", ...b.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: "url", ...b.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: "emoji", ...b.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: "uuid", ...b.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: "nanoid", ...b.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: "cuid", ...b.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: "cuid2", ...b.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: "ulid", ...b.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: "base64", ...b.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({
      kind: "base64url",
      ...b.errToObj(e)
    });
  }
  jwt(e) {
    return this._addCheck({ kind: "jwt", ...b.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: "ip", ...b.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: "cidr", ...b.errToObj(e) });
  }
  datetime(e) {
    var n, r;
    return typeof e == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: e
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof (e == null ? void 0 : e.precision) > "u" ? null : e == null ? void 0 : e.precision,
      offset: (n = e == null ? void 0 : e.offset) !== null && n !== void 0 ? n : !1,
      local: (r = e == null ? void 0 : e.local) !== null && r !== void 0 ? r : !1,
      ...b.errToObj(e == null ? void 0 : e.message)
    });
  }
  date(e) {
    return this._addCheck({ kind: "date", message: e });
  }
  time(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: e
    }) : this._addCheck({
      kind: "time",
      precision: typeof (e == null ? void 0 : e.precision) > "u" ? null : e == null ? void 0 : e.precision,
      ...b.errToObj(e == null ? void 0 : e.message)
    });
  }
  duration(e) {
    return this._addCheck({ kind: "duration", ...b.errToObj(e) });
  }
  regex(e, n) {
    return this._addCheck({
      kind: "regex",
      regex: e,
      ...b.errToObj(n)
    });
  }
  includes(e, n) {
    return this._addCheck({
      kind: "includes",
      value: e,
      position: n == null ? void 0 : n.position,
      ...b.errToObj(n == null ? void 0 : n.message)
    });
  }
  startsWith(e, n) {
    return this._addCheck({
      kind: "startsWith",
      value: e,
      ...b.errToObj(n)
    });
  }
  endsWith(e, n) {
    return this._addCheck({
      kind: "endsWith",
      value: e,
      ...b.errToObj(n)
    });
  }
  min(e, n) {
    return this._addCheck({
      kind: "min",
      value: e,
      ...b.errToObj(n)
    });
  }
  max(e, n) {
    return this._addCheck({
      kind: "max",
      value: e,
      ...b.errToObj(n)
    });
  }
  length(e, n) {
    return this._addCheck({
      kind: "length",
      value: e,
      ...b.errToObj(n)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(e) {
    return this.min(1, b.errToObj(e));
  }
  trim() {
    return new ue({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new ue({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new ue({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((e) => e.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((e) => e.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((e) => e.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((e) => e.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((e) => e.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((e) => e.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((e) => e.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((e) => e.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((e) => e.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((e) => e.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((e) => e.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((e) => e.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((e) => e.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((e) => e.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((e) => e.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((e) => e.kind === "base64url");
  }
  get minLength() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "min" && (e === null || n.value > e) && (e = n.value);
    return e;
  }
  get maxLength() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    return e;
  }
}
ue.create = (t) => {
  var e;
  return new ue({
    checks: [],
    typeName: x.ZodString,
    coerce: (e = t == null ? void 0 : t.coerce) !== null && e !== void 0 ? e : !1,
    ...S(t)
  });
};
function ts(t, e) {
  const n = (t.toString().split(".")[1] || "").length, r = (e.toString().split(".")[1] || "").length, a = n > r ? n : r, i = parseInt(t.toFixed(a).replace(".", "")), o = parseInt(e.toFixed(a).replace(".", ""));
  return i % o / Math.pow(10, a);
}
class Te extends O {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(e) {
    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== y.number) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: m.invalid_type,
        expected: y.number,
        received: i.parsedType
      }), E;
    }
    let r;
    const a = new W();
    for (const i of this._def.checks)
      i.kind === "int" ? F.isInteger(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        code: m.invalid_type,
        expected: "integer",
        received: "float",
        message: i.message
      }), a.dirty()) : i.kind === "min" ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (r = this._getOrReturnCtx(e, r), _(r, {
        code: m.too_small,
        minimum: i.value,
        type: "number",
        inclusive: i.inclusive,
        exact: !1,
        message: i.message
      }), a.dirty()) : i.kind === "max" ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (r = this._getOrReturnCtx(e, r), _(r, {
        code: m.too_big,
        maximum: i.value,
        type: "number",
        inclusive: i.inclusive,
        exact: !1,
        message: i.message
      }), a.dirty()) : i.kind === "multipleOf" ? ts(e.data, i.value) !== 0 && (r = this._getOrReturnCtx(e, r), _(r, {
        code: m.not_multiple_of,
        multipleOf: i.value,
        message: i.message
      }), a.dirty()) : i.kind === "finite" ? Number.isFinite(e.data) || (r = this._getOrReturnCtx(e, r), _(r, {
        code: m.not_finite,
        message: i.message
      }), a.dirty()) : F.assertNever(i);
    return { status: a.value, value: e.data };
  }
  gte(e, n) {
    return this.setLimit("min", e, !0, b.toString(n));
  }
  gt(e, n) {
    return this.setLimit("min", e, !1, b.toString(n));
  }
  lte(e, n) {
    return this.setLimit("max", e, !0, b.toString(n));
  }
  lt(e, n) {
    return this.setLimit("max", e, !1, b.toString(n));
  }
  setLimit(e, n, r, a) {
    return new Te({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: n,
          inclusive: r,
          message: b.toString(a)
        }
      ]
    });
  }
  _addCheck(e) {
    return new Te({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  int(e) {
    return this._addCheck({
      kind: "int",
      message: b.toString(e)
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: b.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: b.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: b.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: b.toString(e)
    });
  }
  multipleOf(e, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: b.toString(n)
    });
  }
  finite(e) {
    return this._addCheck({
      kind: "finite",
      message: b.toString(e)
    });
  }
  safe(e) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: b.toString(e)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: b.toString(e)
    });
  }
  get minValue() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "min" && (e === null || n.value > e) && (e = n.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    return e;
  }
  get isInt() {
    return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && F.isInteger(e.value));
  }
  get isFinite() {
    let e = null, n = null;
    for (const r of this._def.checks) {
      if (r.kind === "finite" || r.kind === "int" || r.kind === "multipleOf")
        return !0;
      r.kind === "min" ? (n === null || r.value > n) && (n = r.value) : r.kind === "max" && (e === null || r.value < e) && (e = r.value);
    }
    return Number.isFinite(n) && Number.isFinite(e);
  }
}
Te.create = (t) => new Te({
  checks: [],
  typeName: x.ZodNumber,
  coerce: (t == null ? void 0 : t.coerce) || !1,
  ...S(t)
});
class ke extends O {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(e) {
    if (this._def.coerce)
      try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
    if (this._getType(e) !== y.bigint)
      return this._getInvalidInput(e);
    let r;
    const a = new W();
    for (const i of this._def.checks)
      i.kind === "min" ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (r = this._getOrReturnCtx(e, r), _(r, {
        code: m.too_small,
        type: "bigint",
        minimum: i.value,
        inclusive: i.inclusive,
        message: i.message
      }), a.dirty()) : i.kind === "max" ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (r = this._getOrReturnCtx(e, r), _(r, {
        code: m.too_big,
        type: "bigint",
        maximum: i.value,
        inclusive: i.inclusive,
        message: i.message
      }), a.dirty()) : i.kind === "multipleOf" ? e.data % i.value !== BigInt(0) && (r = this._getOrReturnCtx(e, r), _(r, {
        code: m.not_multiple_of,
        multipleOf: i.value,
        message: i.message
      }), a.dirty()) : F.assertNever(i);
    return { status: a.value, value: e.data };
  }
  _getInvalidInput(e) {
    const n = this._getOrReturnCtx(e);
    return _(n, {
      code: m.invalid_type,
      expected: y.bigint,
      received: n.parsedType
    }), E;
  }
  gte(e, n) {
    return this.setLimit("min", e, !0, b.toString(n));
  }
  gt(e, n) {
    return this.setLimit("min", e, !1, b.toString(n));
  }
  lte(e, n) {
    return this.setLimit("max", e, !0, b.toString(n));
  }
  lt(e, n) {
    return this.setLimit("max", e, !1, b.toString(n));
  }
  setLimit(e, n, r, a) {
    return new ke({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: n,
          inclusive: r,
          message: b.toString(a)
        }
      ]
    });
  }
  _addCheck(e) {
    return new ke({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: b.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: b.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: b.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: b.toString(e)
    });
  }
  multipleOf(e, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: b.toString(n)
    });
  }
  get minValue() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "min" && (e === null || n.value > e) && (e = n.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    return e;
  }
}
ke.create = (t) => {
  var e;
  return new ke({
    checks: [],
    typeName: x.ZodBigInt,
    coerce: (e = t == null ? void 0 : t.coerce) !== null && e !== void 0 ? e : !1,
    ...S(t)
  });
};
class Ct extends O {
  _parse(e) {
    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== y.boolean) {
      const r = this._getOrReturnCtx(e);
      return _(r, {
        code: m.invalid_type,
        expected: y.boolean,
        received: r.parsedType
      }), E;
    }
    return Y(e.data);
  }
}
Ct.create = (t) => new Ct({
  typeName: x.ZodBoolean,
  coerce: (t == null ? void 0 : t.coerce) || !1,
  ...S(t)
});
class Be extends O {
  _parse(e) {
    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== y.date) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: m.invalid_type,
        expected: y.date,
        received: i.parsedType
      }), E;
    }
    if (isNaN(e.data.getTime())) {
      const i = this._getOrReturnCtx(e);
      return _(i, {
        code: m.invalid_date
      }), E;
    }
    const r = new W();
    let a;
    for (const i of this._def.checks)
      i.kind === "min" ? e.data.getTime() < i.value && (a = this._getOrReturnCtx(e, a), _(a, {
        code: m.too_small,
        message: i.message,
        inclusive: !0,
        exact: !1,
        minimum: i.value,
        type: "date"
      }), r.dirty()) : i.kind === "max" ? e.data.getTime() > i.value && (a = this._getOrReturnCtx(e, a), _(a, {
        code: m.too_big,
        message: i.message,
        inclusive: !0,
        exact: !1,
        maximum: i.value,
        type: "date"
      }), r.dirty()) : F.assertNever(i);
    return {
      status: r.value,
      value: new Date(e.data.getTime())
    };
  }
  _addCheck(e) {
    return new Be({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  min(e, n) {
    return this._addCheck({
      kind: "min",
      value: e.getTime(),
      message: b.toString(n)
    });
  }
  max(e, n) {
    return this._addCheck({
      kind: "max",
      value: e.getTime(),
      message: b.toString(n)
    });
  }
  get minDate() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "min" && (e === null || n.value > e) && (e = n.value);
    return e != null ? new Date(e) : null;
  }
  get maxDate() {
    let e = null;
    for (const n of this._def.checks)
      n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    return e != null ? new Date(e) : null;
  }
}
Be.create = (t) => new Be({
  checks: [],
  coerce: (t == null ? void 0 : t.coerce) || !1,
  typeName: x.ZodDate,
  ...S(t)
});
class cn extends O {
  _parse(e) {
    if (this._getType(e) !== y.symbol) {
      const r = this._getOrReturnCtx(e);
      return _(r, {
        code: m.invalid_type,
        expected: y.symbol,
        received: r.parsedType
      }), E;
    }
    return Y(e.data);
  }
}
cn.create = (t) => new cn({
  typeName: x.ZodSymbol,
  ...S(t)
});
class bt extends O {
  _parse(e) {
    if (this._getType(e) !== y.undefined) {
      const r = this._getOrReturnCtx(e);
      return _(r, {
        code: m.invalid_type,
        expected: y.undefined,
        received: r.parsedType
      }), E;
    }
    return Y(e.data);
  }
}
bt.create = (t) => new bt({
  typeName: x.ZodUndefined,
  ...S(t)
});
class Nt extends O {
  _parse(e) {
    if (this._getType(e) !== y.null) {
      const r = this._getOrReturnCtx(e);
      return _(r, {
        code: m.invalid_type,
        expected: y.null,
        received: r.parsedType
      }), E;
    }
    return Y(e.data);
  }
}
Nt.create = (t) => new Nt({
  typeName: x.ZodNull,
  ...S(t)
});
class it extends O {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(e) {
    return Y(e.data);
  }
}
it.create = (t) => new it({
  typeName: x.ZodAny,
  ...S(t)
});
class Ue extends O {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(e) {
    return Y(e.data);
  }
}
Ue.create = (t) => new Ue({
  typeName: x.ZodUnknown,
  ...S(t)
});
class we extends O {
  _parse(e) {
    const n = this._getOrReturnCtx(e);
    return _(n, {
      code: m.invalid_type,
      expected: y.never,
      received: n.parsedType
    }), E;
  }
}
we.create = (t) => new we({
  typeName: x.ZodNever,
  ...S(t)
});
class fn extends O {
  _parse(e) {
    if (this._getType(e) !== y.undefined) {
      const r = this._getOrReturnCtx(e);
      return _(r, {
        code: m.invalid_type,
        expected: y.void,
        received: r.parsedType
      }), E;
    }
    return Y(e.data);
  }
}
fn.create = (t) => new fn({
  typeName: x.ZodVoid,
  ...S(t)
});
class fe extends O {
  _parse(e) {
    const { ctx: n, status: r } = this._processInputParams(e), a = this._def;
    if (n.parsedType !== y.array)
      return _(n, {
        code: m.invalid_type,
        expected: y.array,
        received: n.parsedType
      }), E;
    if (a.exactLength !== null) {
      const o = n.data.length > a.exactLength.value, d = n.data.length < a.exactLength.value;
      (o || d) && (_(n, {
        code: o ? m.too_big : m.too_small,
        minimum: d ? a.exactLength.value : void 0,
        maximum: o ? a.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: a.exactLength.message
      }), r.dirty());
    }
    if (a.minLength !== null && n.data.length < a.minLength.value && (_(n, {
      code: m.too_small,
      minimum: a.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: a.minLength.message
    }), r.dirty()), a.maxLength !== null && n.data.length > a.maxLength.value && (_(n, {
      code: m.too_big,
      maximum: a.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: a.maxLength.message
    }), r.dirty()), n.common.async)
      return Promise.all([...n.data].map((o, d) => a.type._parseAsync(new _e(n, o, n.path, d)))).then((o) => W.mergeArray(r, o));
    const i = [...n.data].map((o, d) => a.type._parseSync(new _e(n, o, n.path, d)));
    return W.mergeArray(r, i);
  }
  get element() {
    return this._def.type;
  }
  min(e, n) {
    return new fe({
      ...this._def,
      minLength: { value: e, message: b.toString(n) }
    });
  }
  max(e, n) {
    return new fe({
      ...this._def,
      maxLength: { value: e, message: b.toString(n) }
    });
  }
  length(e, n) {
    return new fe({
      ...this._def,
      exactLength: { value: e, message: b.toString(n) }
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
fe.create = (t, e) => new fe({
  type: t,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: x.ZodArray,
  ...S(e)
});
function Ke(t) {
  if (t instanceof D) {
    const e = {};
    for (const n in t.shape) {
      const r = t.shape[n];
      e[n] = pe.create(Ke(r));
    }
    return new D({
      ...t._def,
      shape: () => e
    });
  } else return t instanceof fe ? new fe({
    ...t._def,
    type: Ke(t.element)
  }) : t instanceof pe ? pe.create(Ke(t.unwrap())) : t instanceof Ie ? Ie.create(Ke(t.unwrap())) : t instanceof ge ? ge.create(t.items.map((e) => Ke(e))) : t;
}
class D extends O {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const e = this._def.shape(), n = F.objectKeys(e);
    return this._cached = { shape: e, keys: n };
  }
  _parse(e) {
    if (this._getType(e) !== y.object) {
      const l = this._getOrReturnCtx(e);
      return _(l, {
        code: m.invalid_type,
        expected: y.object,
        received: l.parsedType
      }), E;
    }
    const { status: r, ctx: a } = this._processInputParams(e), { shape: i, keys: o } = this._getCached(), d = [];
    if (!(this._def.catchall instanceof we && this._def.unknownKeys === "strip"))
      for (const l in a.data)
        o.includes(l) || d.push(l);
    const s = [];
    for (const l of o) {
      const c = i[l], u = a.data[l];
      s.push({
        key: { status: "valid", value: l },
        value: c._parse(new _e(a, u, a.path, l)),
        alwaysSet: l in a.data
      });
    }
    if (this._def.catchall instanceof we) {
      const l = this._def.unknownKeys;
      if (l === "passthrough")
        for (const c of d)
          s.push({
            key: { status: "valid", value: c },
            value: { status: "valid", value: a.data[c] }
          });
      else if (l === "strict")
        d.length > 0 && (_(a, {
          code: m.unrecognized_keys,
          keys: d
        }), r.dirty());
      else if (l !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const l = this._def.catchall;
      for (const c of d) {
        const u = a.data[c];
        s.push({
          key: { status: "valid", value: c },
          value: l._parse(
            new _e(a, u, a.path, c)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: c in a.data
        });
      }
    }
    return a.common.async ? Promise.resolve().then(async () => {
      const l = [];
      for (const c of s) {
        const u = await c.key, $ = await c.value;
        l.push({
          key: u,
          value: $,
          alwaysSet: c.alwaysSet
        });
      }
      return l;
    }).then((l) => W.mergeObjectSync(r, l)) : W.mergeObjectSync(r, s);
  }
  get shape() {
    return this._def.shape();
  }
  strict(e) {
    return b.errToObj, new D({
      ...this._def,
      unknownKeys: "strict",
      ...e !== void 0 ? {
        errorMap: (n, r) => {
          var a, i, o, d;
          const s = (o = (i = (a = this._def).errorMap) === null || i === void 0 ? void 0 : i.call(a, n, r).message) !== null && o !== void 0 ? o : r.defaultError;
          return n.code === "unrecognized_keys" ? {
            message: (d = b.errToObj(e).message) !== null && d !== void 0 ? d : s
          } : {
            message: s
          };
        }
      } : {}
    });
  }
  strip() {
    return new D({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new D({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(e) {
    return new D({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...e
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(e) {
    return new D({
      unknownKeys: e._def.unknownKeys,
      catchall: e._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...e._def.shape()
      }),
      typeName: x.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(e, n) {
    return this.augment({ [e]: n });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(e) {
    return new D({
      ...this._def,
      catchall: e
    });
  }
  pick(e) {
    const n = {};
    return F.objectKeys(e).forEach((r) => {
      e[r] && this.shape[r] && (n[r] = this.shape[r]);
    }), new D({
      ...this._def,
      shape: () => n
    });
  }
  omit(e) {
    const n = {};
    return F.objectKeys(this.shape).forEach((r) => {
      e[r] || (n[r] = this.shape[r]);
    }), new D({
      ...this._def,
      shape: () => n
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return Ke(this);
  }
  partial(e) {
    const n = {};
    return F.objectKeys(this.shape).forEach((r) => {
      const a = this.shape[r];
      e && !e[r] ? n[r] = a : n[r] = a.optional();
    }), new D({
      ...this._def,
      shape: () => n
    });
  }
  required(e) {
    const n = {};
    return F.objectKeys(this.shape).forEach((r) => {
      if (e && !e[r])
        n[r] = this.shape[r];
      else {
        let i = this.shape[r];
        for (; i instanceof pe; )
          i = i._def.innerType;
        n[r] = i;
      }
    }), new D({
      ...this._def,
      shape: () => n
    });
  }
  keyof() {
    return Ea(F.objectKeys(this.shape));
  }
}
D.create = (t, e) => new D({
  shape: () => t,
  unknownKeys: "strip",
  catchall: we.create(),
  typeName: x.ZodObject,
  ...S(e)
});
D.strictCreate = (t, e) => new D({
  shape: () => t,
  unknownKeys: "strict",
  catchall: we.create(),
  typeName: x.ZodObject,
  ...S(e)
});
D.lazycreate = (t, e) => new D({
  shape: t,
  unknownKeys: "strip",
  catchall: we.create(),
  typeName: x.ZodObject,
  ...S(e)
});
class wt extends O {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e), r = this._def.options;
    function a(i) {
      for (const d of i)
        if (d.result.status === "valid")
          return d.result;
      for (const d of i)
        if (d.result.status === "dirty")
          return n.common.issues.push(...d.ctx.common.issues), d.result;
      const o = i.map((d) => new ne(d.ctx.common.issues));
      return _(n, {
        code: m.invalid_union,
        unionErrors: o
      }), E;
    }
    if (n.common.async)
      return Promise.all(r.map(async (i) => {
        const o = {
          ...n,
          common: {
            ...n.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await i._parseAsync({
            data: n.data,
            path: n.path,
            parent: o
          }),
          ctx: o
        };
      })).then(a);
    {
      let i;
      const o = [];
      for (const s of r) {
        const l = {
          ...n,
          common: {
            ...n.common,
            issues: []
          },
          parent: null
        }, c = s._parseSync({
          data: n.data,
          path: n.path,
          parent: l
        });
        if (c.status === "valid")
          return c;
        c.status === "dirty" && !i && (i = { result: c, ctx: l }), l.common.issues.length && o.push(l.common.issues);
      }
      if (i)
        return n.common.issues.push(...i.ctx.common.issues), i.result;
      const d = o.map((s) => new ne(s));
      return _(n, {
        code: m.invalid_union,
        unionErrors: d
      }), E;
    }
  }
  get options() {
    return this._def.options;
  }
}
wt.create = (t, e) => new wt({
  options: t,
  typeName: x.ZodUnion,
  ...S(e)
});
const ye = (t) => t instanceof Pt ? ye(t.schema) : t instanceof he ? ye(t.innerType()) : t instanceof St ? [t.value] : t instanceof Oe ? t.options : t instanceof Tt ? F.objectValues(t.enum) : t instanceof kt ? ye(t._def.innerType) : t instanceof bt ? [void 0] : t instanceof Nt ? [null] : t instanceof pe ? [void 0, ...ye(t.unwrap())] : t instanceof Ie ? [null, ...ye(t.unwrap())] : t instanceof fr || t instanceof It ? ye(t.unwrap()) : t instanceof Ot ? ye(t._def.innerType) : [];
class yn extends O {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    if (n.parsedType !== y.object)
      return _(n, {
        code: m.invalid_type,
        expected: y.object,
        received: n.parsedType
      }), E;
    const r = this.discriminator, a = n.data[r], i = this.optionsMap.get(a);
    return i ? n.common.async ? i._parseAsync({
      data: n.data,
      path: n.path,
      parent: n
    }) : i._parseSync({
      data: n.data,
      path: n.path,
      parent: n
    }) : (_(n, {
      code: m.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [r]
    }), E);
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(e, n, r) {
    const a = /* @__PURE__ */ new Map();
    for (const i of n) {
      const o = ye(i.shape[e]);
      if (!o.length)
        throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
      for (const d of o) {
        if (a.has(d))
          throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(d)}`);
        a.set(d, i);
      }
    }
    return new yn({
      typeName: x.ZodDiscriminatedUnion,
      discriminator: e,
      options: n,
      optionsMap: a,
      ...S(r)
    });
  }
}
function tr(t, e) {
  const n = Ce(t), r = Ce(e);
  if (t === e)
    return { valid: !0, data: t };
  if (n === y.object && r === y.object) {
    const a = F.objectKeys(e), i = F.objectKeys(t).filter((d) => a.indexOf(d) !== -1), o = { ...t, ...e };
    for (const d of i) {
      const s = tr(t[d], e[d]);
      if (!s.valid)
        return { valid: !1 };
      o[d] = s.data;
    }
    return { valid: !0, data: o };
  } else if (n === y.array && r === y.array) {
    if (t.length !== e.length)
      return { valid: !1 };
    const a = [];
    for (let i = 0; i < t.length; i++) {
      const o = t[i], d = e[i], s = tr(o, d);
      if (!s.valid)
        return { valid: !1 };
      a.push(s.data);
    }
    return { valid: !0, data: a };
  } else return n === y.date && r === y.date && +t == +e ? { valid: !0, data: t } : { valid: !1 };
}
class xt extends O {
  _parse(e) {
    const { status: n, ctx: r } = this._processInputParams(e), a = (i, o) => {
      if (Qn(i) || Qn(o))
        return E;
      const d = tr(i.value, o.value);
      return d.valid ? ((er(i) || er(o)) && n.dirty(), { status: n.value, value: d.data }) : (_(r, {
        code: m.invalid_intersection_types
      }), E);
    };
    return r.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: r.data,
        path: r.path,
        parent: r
      }),
      this._def.right._parseAsync({
        data: r.data,
        path: r.path,
        parent: r
      })
    ]).then(([i, o]) => a(i, o)) : a(this._def.left._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }), this._def.right._parseSync({
      data: r.data,
      path: r.path,
      parent: r
    }));
  }
}
xt.create = (t, e, n) => new xt({
  left: t,
  right: e,
  typeName: x.ZodIntersection,
  ...S(n)
});
class ge extends O {
  _parse(e) {
    const { status: n, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== y.array)
      return _(r, {
        code: m.invalid_type,
        expected: y.array,
        received: r.parsedType
      }), E;
    if (r.data.length < this._def.items.length)
      return _(r, {
        code: m.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), E;
    !this._def.rest && r.data.length > this._def.items.length && (_(r, {
      code: m.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), n.dirty());
    const i = [...r.data].map((o, d) => {
      const s = this._def.items[d] || this._def.rest;
      return s ? s._parse(new _e(r, o, r.path, d)) : null;
    }).filter((o) => !!o);
    return r.common.async ? Promise.all(i).then((o) => W.mergeArray(n, o)) : W.mergeArray(n, i);
  }
  get items() {
    return this._def.items;
  }
  rest(e) {
    return new ge({
      ...this._def,
      rest: e
    });
  }
}
ge.create = (t, e) => {
  if (!Array.isArray(t))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new ge({
    items: t,
    typeName: x.ZodTuple,
    rest: null,
    ...S(e)
  });
};
class Et extends O {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: n, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== y.object)
      return _(r, {
        code: m.invalid_type,
        expected: y.object,
        received: r.parsedType
      }), E;
    const a = [], i = this._def.keyType, o = this._def.valueType;
    for (const d in r.data)
      a.push({
        key: i._parse(new _e(r, d, r.path, d)),
        value: o._parse(new _e(r, r.data[d], r.path, d)),
        alwaysSet: d in r.data
      });
    return r.common.async ? W.mergeObjectAsync(n, a) : W.mergeObjectSync(n, a);
  }
  get element() {
    return this._def.valueType;
  }
  static create(e, n, r) {
    return n instanceof O ? new Et({
      keyType: e,
      valueType: n,
      typeName: x.ZodRecord,
      ...S(r)
    }) : new Et({
      keyType: ue.create(),
      valueType: e,
      typeName: x.ZodRecord,
      ...S(n)
    });
  }
}
class hn extends O {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: n, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== y.map)
      return _(r, {
        code: m.invalid_type,
        expected: y.map,
        received: r.parsedType
      }), E;
    const a = this._def.keyType, i = this._def.valueType, o = [...r.data.entries()].map(([d, s], l) => ({
      key: a._parse(new _e(r, d, r.path, [l, "key"])),
      value: i._parse(new _e(r, s, r.path, [l, "value"]))
    }));
    if (r.common.async) {
      const d = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const s of o) {
          const l = await s.key, c = await s.value;
          if (l.status === "aborted" || c.status === "aborted")
            return E;
          (l.status === "dirty" || c.status === "dirty") && n.dirty(), d.set(l.value, c.value);
        }
        return { status: n.value, value: d };
      });
    } else {
      const d = /* @__PURE__ */ new Map();
      for (const s of o) {
        const l = s.key, c = s.value;
        if (l.status === "aborted" || c.status === "aborted")
          return E;
        (l.status === "dirty" || c.status === "dirty") && n.dirty(), d.set(l.value, c.value);
      }
      return { status: n.value, value: d };
    }
  }
}
hn.create = (t, e, n) => new hn({
  valueType: e,
  keyType: t,
  typeName: x.ZodMap,
  ...S(n)
});
class ze extends O {
  _parse(e) {
    const { status: n, ctx: r } = this._processInputParams(e);
    if (r.parsedType !== y.set)
      return _(r, {
        code: m.invalid_type,
        expected: y.set,
        received: r.parsedType
      }), E;
    const a = this._def;
    a.minSize !== null && r.data.size < a.minSize.value && (_(r, {
      code: m.too_small,
      minimum: a.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: a.minSize.message
    }), n.dirty()), a.maxSize !== null && r.data.size > a.maxSize.value && (_(r, {
      code: m.too_big,
      maximum: a.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: a.maxSize.message
    }), n.dirty());
    const i = this._def.valueType;
    function o(s) {
      const l = /* @__PURE__ */ new Set();
      for (const c of s) {
        if (c.status === "aborted")
          return E;
        c.status === "dirty" && n.dirty(), l.add(c.value);
      }
      return { status: n.value, value: l };
    }
    const d = [...r.data.values()].map((s, l) => i._parse(new _e(r, s, r.path, l)));
    return r.common.async ? Promise.all(d).then((s) => o(s)) : o(d);
  }
  min(e, n) {
    return new ze({
      ...this._def,
      minSize: { value: e, message: b.toString(n) }
    });
  }
  max(e, n) {
    return new ze({
      ...this._def,
      maxSize: { value: e, message: b.toString(n) }
    });
  }
  size(e, n) {
    return this.min(e, n).max(e, n);
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
ze.create = (t, e) => new ze({
  valueType: t,
  minSize: null,
  maxSize: null,
  typeName: x.ZodSet,
  ...S(e)
});
class et extends O {
  constructor() {
    super(...arguments), this.validate = this.implement;
  }
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    if (n.parsedType !== y.function)
      return _(n, {
        code: m.invalid_type,
        expected: y.function,
        received: n.parsedType
      }), E;
    function r(d, s) {
      return ln({
        data: d,
        path: n.path,
        errorMaps: [
          n.common.contextualErrorMap,
          n.schemaErrorMap,
          sn(),
          at
        ].filter((l) => !!l),
        issueData: {
          code: m.invalid_arguments,
          argumentsError: s
        }
      });
    }
    function a(d, s) {
      return ln({
        data: d,
        path: n.path,
        errorMaps: [
          n.common.contextualErrorMap,
          n.schemaErrorMap,
          sn(),
          at
        ].filter((l) => !!l),
        issueData: {
          code: m.invalid_return_type,
          returnTypeError: s
        }
      });
    }
    const i = { errorMap: n.common.contextualErrorMap }, o = n.data;
    if (this._def.returns instanceof ot) {
      const d = this;
      return Y(async function(...s) {
        const l = new ne([]), c = await d._def.args.parseAsync(s, i).catch((h) => {
          throw l.addIssue(r(s, h)), l;
        }), u = await Reflect.apply(o, this, c);
        return await d._def.returns._def.type.parseAsync(u, i).catch((h) => {
          throw l.addIssue(a(u, h)), l;
        });
      });
    } else {
      const d = this;
      return Y(function(...s) {
        const l = d._def.args.safeParse(s, i);
        if (!l.success)
          throw new ne([r(s, l.error)]);
        const c = Reflect.apply(o, this, l.data), u = d._def.returns.safeParse(c, i);
        if (!u.success)
          throw new ne([a(c, u.error)]);
        return u.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...e) {
    return new et({
      ...this._def,
      args: ge.create(e).rest(Ue.create())
    });
  }
  returns(e) {
    return new et({
      ...this._def,
      returns: e
    });
  }
  implement(e) {
    return this.parse(e);
  }
  strictImplement(e) {
    return this.parse(e);
  }
  static create(e, n, r) {
    return new et({
      args: e || ge.create([]).rest(Ue.create()),
      returns: n || Ue.create(),
      typeName: x.ZodFunction,
      ...S(r)
    });
  }
}
class Pt extends O {
  get schema() {
    return this._def.getter();
  }
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    return this._def.getter()._parse({ data: n.data, path: n.path, parent: n });
  }
}
Pt.create = (t, e) => new Pt({
  getter: t,
  typeName: x.ZodLazy,
  ...S(e)
});
class St extends O {
  _parse(e) {
    if (e.data !== this._def.value) {
      const n = this._getOrReturnCtx(e);
      return _(n, {
        received: n.data,
        code: m.invalid_literal,
        expected: this._def.value
      }), E;
    }
    return { status: "valid", value: e.data };
  }
  get value() {
    return this._def.value;
  }
}
St.create = (t, e) => new St({
  value: t,
  typeName: x.ZodLiteral,
  ...S(e)
});
function Ea(t, e) {
  return new Oe({
    values: t,
    typeName: x.ZodEnum,
    ...S(e)
  });
}
class Oe extends O {
  constructor() {
    super(...arguments), ft.set(this, void 0);
  }
  _parse(e) {
    if (typeof e.data != "string") {
      const n = this._getOrReturnCtx(e), r = this._def.values;
      return _(n, {
        expected: F.joinValues(r),
        received: n.parsedType,
        code: m.invalid_type
      }), E;
    }
    if (un(this, ft) || ba(this, ft, new Set(this._def.values)), !un(this, ft).has(e.data)) {
      const n = this._getOrReturnCtx(e), r = this._def.values;
      return _(n, {
        received: n.data,
        code: m.invalid_enum_value,
        options: r
      }), E;
    }
    return Y(e.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const e = {};
    for (const n of this._def.values)
      e[n] = n;
    return e;
  }
  get Values() {
    const e = {};
    for (const n of this._def.values)
      e[n] = n;
    return e;
  }
  get Enum() {
    const e = {};
    for (const n of this._def.values)
      e[n] = n;
    return e;
  }
  extract(e, n = this._def) {
    return Oe.create(e, {
      ...this._def,
      ...n
    });
  }
  exclude(e, n = this._def) {
    return Oe.create(this.options.filter((r) => !e.includes(r)), {
      ...this._def,
      ...n
    });
  }
}
ft = /* @__PURE__ */ new WeakMap();
Oe.create = Ea;
class Tt extends O {
  constructor() {
    super(...arguments), ht.set(this, void 0);
  }
  _parse(e) {
    const n = F.getValidEnumValues(this._def.values), r = this._getOrReturnCtx(e);
    if (r.parsedType !== y.string && r.parsedType !== y.number) {
      const a = F.objectValues(n);
      return _(r, {
        expected: F.joinValues(a),
        received: r.parsedType,
        code: m.invalid_type
      }), E;
    }
    if (un(this, ht) || ba(this, ht, new Set(F.getValidEnumValues(this._def.values))), !un(this, ht).has(e.data)) {
      const a = F.objectValues(n);
      return _(r, {
        received: r.data,
        code: m.invalid_enum_value,
        options: a
      }), E;
    }
    return Y(e.data);
  }
  get enum() {
    return this._def.values;
  }
}
ht = /* @__PURE__ */ new WeakMap();
Tt.create = (t, e) => new Tt({
  values: t,
  typeName: x.ZodNativeEnum,
  ...S(e)
});
class ot extends O {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    if (n.parsedType !== y.promise && n.common.async === !1)
      return _(n, {
        code: m.invalid_type,
        expected: y.promise,
        received: n.parsedType
      }), E;
    const r = n.parsedType === y.promise ? n.data : Promise.resolve(n.data);
    return Y(r.then((a) => this._def.type.parseAsync(a, {
      path: n.path,
      errorMap: n.common.contextualErrorMap
    })));
  }
}
ot.create = (t, e) => new ot({
  type: t,
  typeName: x.ZodPromise,
  ...S(e)
});
class he extends O {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === x.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(e) {
    const { status: n, ctx: r } = this._processInputParams(e), a = this._def.effect || null, i = {
      addIssue: (o) => {
        _(r, o), o.fatal ? n.abort() : n.dirty();
      },
      get path() {
        return r.path;
      }
    };
    if (i.addIssue = i.addIssue.bind(i), a.type === "preprocess") {
      const o = a.transform(r.data, i);
      if (r.common.async)
        return Promise.resolve(o).then(async (d) => {
          if (n.value === "aborted")
            return E;
          const s = await this._def.schema._parseAsync({
            data: d,
            path: r.path,
            parent: r
          });
          return s.status === "aborted" ? E : s.status === "dirty" || n.value === "dirty" ? Xe(s.value) : s;
        });
      {
        if (n.value === "aborted")
          return E;
        const d = this._def.schema._parseSync({
          data: o,
          path: r.path,
          parent: r
        });
        return d.status === "aborted" ? E : d.status === "dirty" || n.value === "dirty" ? Xe(d.value) : d;
      }
    }
    if (a.type === "refinement") {
      const o = (d) => {
        const s = a.refinement(d, i);
        if (r.common.async)
          return Promise.resolve(s);
        if (s instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return d;
      };
      if (r.common.async === !1) {
        const d = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return d.status === "aborted" ? E : (d.status === "dirty" && n.dirty(), o(d.value), { status: n.value, value: d.value });
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((d) => d.status === "aborted" ? E : (d.status === "dirty" && n.dirty(), o(d.value).then(() => ({ status: n.value, value: d.value }))));
    }
    if (a.type === "transform")
      if (r.common.async === !1) {
        const o = this._def.schema._parseSync({
          data: r.data,
          path: r.path,
          parent: r
        });
        if (!Ze(o))
          return o;
        const d = a.transform(o.value, i);
        if (d instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: n.value, value: d };
      } else
        return this._def.schema._parseAsync({ data: r.data, path: r.path, parent: r }).then((o) => Ze(o) ? Promise.resolve(a.transform(o.value, i)).then((d) => ({ status: n.value, value: d })) : o);
    F.assertNever(a);
  }
}
he.create = (t, e, n) => new he({
  schema: t,
  typeName: x.ZodEffects,
  effect: e,
  ...S(n)
});
he.createWithPreprocess = (t, e, n) => new he({
  schema: e,
  effect: { type: "preprocess", transform: t },
  typeName: x.ZodEffects,
  ...S(n)
});
class pe extends O {
  _parse(e) {
    return this._getType(e) === y.undefined ? Y(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
pe.create = (t, e) => new pe({
  innerType: t,
  typeName: x.ZodOptional,
  ...S(e)
});
class Ie extends O {
  _parse(e) {
    return this._getType(e) === y.null ? Y(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Ie.create = (t, e) => new Ie({
  innerType: t,
  typeName: x.ZodNullable,
  ...S(e)
});
class kt extends O {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e);
    let r = n.data;
    return n.parsedType === y.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
      data: r,
      path: n.path,
      parent: n
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
kt.create = (t, e) => new kt({
  innerType: t,
  typeName: x.ZodDefault,
  defaultValue: typeof e.default == "function" ? e.default : () => e.default,
  ...S(e)
});
class Ot extends O {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e), r = {
      ...n,
      common: {
        ...n.common,
        issues: []
      }
    }, a = this._def.innerType._parse({
      data: r.data,
      path: r.path,
      parent: {
        ...r
      }
    });
    return yt(a) ? a.then((i) => ({
      status: "valid",
      value: i.status === "valid" ? i.value : this._def.catchValue({
        get error() {
          return new ne(r.common.issues);
        },
        input: r.data
      })
    })) : {
      status: "valid",
      value: a.status === "valid" ? a.value : this._def.catchValue({
        get error() {
          return new ne(r.common.issues);
        },
        input: r.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Ot.create = (t, e) => new Ot({
  innerType: t,
  typeName: x.ZodCatch,
  catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
  ...S(e)
});
class $n extends O {
  _parse(e) {
    if (this._getType(e) !== y.nan) {
      const r = this._getOrReturnCtx(e);
      return _(r, {
        code: m.invalid_type,
        expected: y.nan,
        received: r.parsedType
      }), E;
    }
    return { status: "valid", value: e.data };
  }
}
$n.create = (t) => new $n({
  typeName: x.ZodNaN,
  ...S(t)
});
const ns = Symbol("zod_brand");
class fr extends O {
  _parse(e) {
    const { ctx: n } = this._processInputParams(e), r = n.data;
    return this._def.type._parse({
      data: r,
      path: n.path,
      parent: n
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class Mt extends O {
  _parse(e) {
    const { status: n, ctx: r } = this._processInputParams(e);
    if (r.common.async)
      return (async () => {
        const i = await this._def.in._parseAsync({
          data: r.data,
          path: r.path,
          parent: r
        });
        return i.status === "aborted" ? E : i.status === "dirty" ? (n.dirty(), Xe(i.value)) : this._def.out._parseAsync({
          data: i.value,
          path: r.path,
          parent: r
        });
      })();
    {
      const a = this._def.in._parseSync({
        data: r.data,
        path: r.path,
        parent: r
      });
      return a.status === "aborted" ? E : a.status === "dirty" ? (n.dirty(), {
        status: "dirty",
        value: a.value
      }) : this._def.out._parseSync({
        data: a.value,
        path: r.path,
        parent: r
      });
    }
  }
  static create(e, n) {
    return new Mt({
      in: e,
      out: n,
      typeName: x.ZodPipeline
    });
  }
}
class It extends O {
  _parse(e) {
    const n = this._def.innerType._parse(e), r = (a) => (Ze(a) && (a.value = Object.freeze(a.value)), a);
    return yt(n) ? n.then((a) => r(a)) : r(n);
  }
  unwrap() {
    return this._def.innerType;
  }
}
It.create = (t, e) => new It({
  innerType: t,
  typeName: x.ZodReadonly,
  ...S(e)
});
function p1(t, e) {
  const n = typeof t == "function" ? t(e) : typeof t == "string" ? { message: t } : t;
  return typeof n == "string" ? { message: n } : n;
}
function Pa(t, e = {}, n) {
  return t ? it.create().superRefine((r, a) => {
    var i, o;
    const d = t(r);
    if (d instanceof Promise)
      return d.then((s) => {
        var l, c;
        if (!s) {
          const u = p1(e, r), $ = (c = (l = u.fatal) !== null && l !== void 0 ? l : n) !== null && c !== void 0 ? c : !0;
          a.addIssue({ code: "custom", ...u, fatal: $ });
        }
      });
    if (!d) {
      const s = p1(e, r), l = (o = (i = s.fatal) !== null && i !== void 0 ? i : n) !== null && o !== void 0 ? o : !0;
      a.addIssue({ code: "custom", ...s, fatal: l });
    }
  }) : it.create();
}
const rs = {
  object: D.lazycreate
};
var x;
(function(t) {
  t.ZodString = "ZodString", t.ZodNumber = "ZodNumber", t.ZodNaN = "ZodNaN", t.ZodBigInt = "ZodBigInt", t.ZodBoolean = "ZodBoolean", t.ZodDate = "ZodDate", t.ZodSymbol = "ZodSymbol", t.ZodUndefined = "ZodUndefined", t.ZodNull = "ZodNull", t.ZodAny = "ZodAny", t.ZodUnknown = "ZodUnknown", t.ZodNever = "ZodNever", t.ZodVoid = "ZodVoid", t.ZodArray = "ZodArray", t.ZodObject = "ZodObject", t.ZodUnion = "ZodUnion", t.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", t.ZodIntersection = "ZodIntersection", t.ZodTuple = "ZodTuple", t.ZodRecord = "ZodRecord", t.ZodMap = "ZodMap", t.ZodSet = "ZodSet", t.ZodFunction = "ZodFunction", t.ZodLazy = "ZodLazy", t.ZodLiteral = "ZodLiteral", t.ZodEnum = "ZodEnum", t.ZodEffects = "ZodEffects", t.ZodNativeEnum = "ZodNativeEnum", t.ZodOptional = "ZodOptional", t.ZodNullable = "ZodNullable", t.ZodDefault = "ZodDefault", t.ZodCatch = "ZodCatch", t.ZodPromise = "ZodPromise", t.ZodBranded = "ZodBranded", t.ZodPipeline = "ZodPipeline", t.ZodReadonly = "ZodReadonly";
})(x || (x = {}));
const as = (t, e = {
  message: `Input not instance of ${t.name}`
}) => Pa((n) => n instanceof t, e), Sa = ue.create, Ta = Te.create, is = $n.create, os = ke.create, ka = Ct.create, ds = Be.create, ss = cn.create, ls = bt.create, us = Nt.create, cs = it.create, fs = Ue.create, hs = we.create, $s = fn.create, ms = fe.create, ps = D.create, _s = D.strictCreate, gs = wt.create, vs = yn.create, ys = xt.create, Cs = ge.create, bs = Et.create, Ns = hn.create, ws = ze.create, xs = et.create, Es = Pt.create, Ps = St.create, Ss = Oe.create, Ts = Tt.create, ks = ot.create, _1 = he.create, Os = pe.create, Is = Ie.create, As = he.createWithPreprocess, Fs = Mt.create, Rs = () => Sa().optional(), Ls = () => Ta().optional(), Ms = () => ka().optional(), Ds = {
  string: (t) => ue.create({ ...t, coerce: !0 }),
  number: (t) => Te.create({ ...t, coerce: !0 }),
  boolean: (t) => Ct.create({
    ...t,
    coerce: !0
  }),
  bigint: (t) => ke.create({ ...t, coerce: !0 }),
  date: (t) => Be.create({ ...t, coerce: !0 })
}, Us = E;
var Hs = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  defaultErrorMap: at,
  setErrorMap: Ad,
  getErrorMap: sn,
  makeIssue: ln,
  EMPTY_PATH: Fd,
  addIssueToContext: _,
  ParseStatus: W,
  INVALID: E,
  DIRTY: Xe,
  OK: Y,
  isAborted: Qn,
  isDirty: er,
  isValid: Ze,
  isAsync: yt,
  get util() {
    return F;
  },
  get objectUtil() {
    return Jn;
  },
  ZodParsedType: y,
  getParsedType: Ce,
  ZodType: O,
  datetimeRegex: xa,
  ZodString: ue,
  ZodNumber: Te,
  ZodBigInt: ke,
  ZodBoolean: Ct,
  ZodDate: Be,
  ZodSymbol: cn,
  ZodUndefined: bt,
  ZodNull: Nt,
  ZodAny: it,
  ZodUnknown: Ue,
  ZodNever: we,
  ZodVoid: fn,
  ZodArray: fe,
  ZodObject: D,
  ZodUnion: wt,
  ZodDiscriminatedUnion: yn,
  ZodIntersection: xt,
  ZodTuple: ge,
  ZodRecord: Et,
  ZodMap: hn,
  ZodSet: ze,
  ZodFunction: et,
  ZodLazy: Pt,
  ZodLiteral: St,
  ZodEnum: Oe,
  ZodNativeEnum: Tt,
  ZodPromise: ot,
  ZodEffects: he,
  ZodTransformer: he,
  ZodOptional: pe,
  ZodNullable: Ie,
  ZodDefault: kt,
  ZodCatch: Ot,
  ZodNaN: $n,
  BRAND: ns,
  ZodBranded: fr,
  ZodPipeline: Mt,
  ZodReadonly: It,
  custom: Pa,
  Schema: O,
  ZodSchema: O,
  late: rs,
  get ZodFirstPartyTypeKind() {
    return x;
  },
  coerce: Ds,
  any: cs,
  array: ms,
  bigint: os,
  boolean: ka,
  date: ds,
  discriminatedUnion: vs,
  effect: _1,
  enum: Ss,
  function: xs,
  instanceof: as,
  intersection: ys,
  lazy: Es,
  literal: Ps,
  map: Ns,
  nan: is,
  nativeEnum: Ts,
  never: hs,
  null: us,
  nullable: Is,
  number: Ta,
  object: ps,
  oboolean: Ms,
  onumber: Ls,
  optional: Os,
  ostring: Rs,
  pipeline: Fs,
  preprocess: As,
  promise: ks,
  record: bs,
  set: ws,
  strictObject: _s,
  string: Sa,
  symbol: ss,
  transformer: _1,
  tuple: Cs,
  undefined: ls,
  union: gs,
  unknown: fs,
  void: $s,
  NEVER: Us,
  ZodIssueCode: m,
  quotelessJson: Id,
  ZodError: ne
});
const Vs = ({
  value: t,
  fieldModel: e
}) => {
  let n = !0;
  if (e.value && e.settings && e.settings.isValidationRequired)
    switch (e.settings.fieldType) {
      case Z.EMAIL: {
        Hs.string().email().min(1).safeParse(t).success || (n = !1);
        break;
      }
      case Z.LINK: {
        /^(?:https?:\/\/)?(?:[a-zа-яё0-9-]+\.)+([a-zа-яё]{2,})(\/\S*)?$/i.test(t) || (n = !1);
        break;
      }
      case Z.PHONE:
        kd(t) || (n = !1);
        break;
    }
  else !e.value && e.isRequired && (n = !1);
  return n;
};
class Je {
  constructor({ id: e, value: n, min: r, max: a }) {
    R(this, "id");
    R(this, "value");
    R(this, "min");
    R(this, "max");
    this.id = e, this.value = n, this.min = r, this.max = a;
  }
  static fromFieldModel(e) {
    var n, r;
    return e.type === A.SCHEDULE_DATE ? new Je({
      id: e.siteFormFieldId,
      value: e.value,
      min: e.min,
      max: e.max
    }) : ((n = e.settings) == null ? void 0 : n.fieldType) === Z.DATE && typeof e.value == "string" ? new Je({
      id: e.siteFormFieldId,
      value: new Date(e.value).toISOString()
    }) : ((r = e.settings) == null ? void 0 : r.fieldType) === Z.PHONE && typeof e.value == "string" ? new Je({
      id: e.siteFormFieldId,
      value: Ti(e.value)
    }) : new Je({
      id: e.siteFormFieldId,
      value: typeof e.value == "string" ? e.value.trim() : e.value
    });
  }
  static fromFieldModels(e) {
    return e.map(this.fromFieldModel);
  }
}
class tt {
  constructor({ fields: e, analytics: n }) {
    R(this, "fields");
    R(this, "analytics");
    this.fields = e, this.analytics = n;
  }
  static fromFieldsModels({
    fields: e,
    analytics: n
  }) {
    return new tt({
      fields: Je.fromFieldModels(e),
      analytics: n
    });
  }
}
var $t = /* @__PURE__ */ ((t) => (t.GET_SITE_FORM = "/api/site-forms/builder/:code", t.SUBMIT_SITE_FORM = "/api/site-forms/builder/:code", t.UPLOAD_FILE = "/api/site-forms/builder/:code/upload", t.GET_SITE_FORM_FIELD = "/api/site-forms/builder/:code/fields/:fieldId", t))($t || {});
class js {
  constructor() {
    R(this, "getSiteForm", async (e) => await ct.get(
      Bt.toPath({ template: $t.GET_SITE_FORM, params: { code: e } })
    ));
    R(this, "submitSiteForm", async ({
      code: e,
      dto: n
    }) => await ct.post({
      url: Bt.toPath({ template: $t.SUBMIT_SITE_FORM, params: { code: e } }),
      body: n
    }));
    R(this, "uploadFiles", async (e, n) => await ct.postFormData({
      url: Bt.toPath({ template: $t.UPLOAD_FILE, params: { code: n } }),
      body: e
    }));
    R(this, "getSiteFormField", async ({
      code: e,
      fieldId: n,
      data: r
    }) => await ct.post({
      url: Bt.toPath({
        template: $t.GET_SITE_FORM_FIELD,
        params: { code: e, fieldId: String(n) }
      }),
      body: r,
      params: {
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      }
    }));
  }
}
const nt = new js(), Zs = "_root_1602r_1", Bs = "_small_1602r_26", zs = "_large_1602r_40", In = {
  root: Zs,
  small: Bs,
  large: zs
}, Gs = (t) => {
  const { children: e, sizeVariant: n, ...r } = t;
  return /* @__PURE__ */ f(
    "button",
    {
      className: P(
        T({
          componentName: "ClientButton",
          blockName: "Root"
        }),
        In.root,
        { [In.small]: n === K.SMALL },
        { [In.large]: n === K.LARGE }
      ),
      ...r,
      type: "button",
      children: e
    }
  );
};
function Oa(t, e) {
  for (var n in e) t[n] = e[n];
  return t;
}
function g1(t, e) {
  for (var n in t) if (n !== "__source" && !(n in e)) return !0;
  for (var r in e) if (r !== "__source" && t[r] !== e[r]) return !0;
  return !1;
}
function v1(t, e) {
  this.props = t, this.context = e;
}
(v1.prototype = new be()).isPureReactComponent = !0, v1.prototype.shouldComponentUpdate = function(t, e) {
  return g1(this.props, t) || g1(this.state, e);
};
var y1 = k.__b;
k.__b = function(t) {
  t.type && t.type.__f && t.ref && (t.props.ref = t.ref, t.ref = null), y1 && y1(t);
};
var Ws = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function re(t) {
  function e(n) {
    var r = Oa({}, n);
    return delete r.ref, t(r, n.ref || null);
  }
  return e.$$typeof = Ws, e.render = e, e.prototype.isReactComponent = e.__f = !0, e.displayName = "ForwardRef(" + (t.displayName || t.name) + ")", e;
}
var qs = k.__e;
k.__e = function(t, e, n, r) {
  if (t.then) {
    for (var a, i = e; i = i.__; ) if ((a = i.__c) && a.__c) return e.__e == null && (e.__e = n.__e, e.__k = n.__k), a.__c(t, e);
  }
  qs(t, e, n, r);
};
var C1 = k.unmount;
function Ia(t, e, n) {
  return t && (t.__c && t.__c.__H && (t.__c.__H.__.forEach(function(r) {
    typeof r.__c == "function" && r.__c();
  }), t.__c.__H = null), (t = Oa({}, t)).__c != null && (t.__c.__P === n && (t.__c.__P = e), t.__c = null), t.__k = t.__k && t.__k.map(function(r) {
    return Ia(r, e, n);
  })), t;
}
function Aa(t, e, n) {
  return t && n && (t.__v = null, t.__k = t.__k && t.__k.map(function(r) {
    return Aa(r, e, n);
  }), t.__c && t.__c.__P === e && (t.__e && n.appendChild(t.__e), t.__c.__e = !0, t.__c.__P = n)), t;
}
function An() {
  this.__u = 0, this.o = null, this.__b = null;
}
function Fa(t) {
  var e = t.__.__c;
  return e && e.__a && e.__a(t);
}
function zt() {
  this.i = null, this.l = null;
}
k.unmount = function(t) {
  var e = t.__c;
  e && e.__R && e.__R(), e && 32 & t.__u && (t.type = null), C1 && C1(t);
}, (An.prototype = new be()).__c = function(t, e) {
  var n = e.__c, r = this;
  r.o == null && (r.o = []), r.o.push(n);
  var a = Fa(r.__v), i = !1, o = function() {
    i || (i = !0, n.__R = null, a ? a(d) : d());
  };
  n.__R = o;
  var d = function() {
    if (!--r.__u) {
      if (r.state.__a) {
        var s = r.state.__a;
        r.__v.__k[0] = Aa(s, s.__c.__P, s.__c.__O);
      }
      var l;
      for (r.setState({ __a: r.__b = null }); l = r.o.pop(); ) l.forceUpdate();
    }
  };
  r.__u++ || 32 & e.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), t.then(o, o);
}, An.prototype.componentWillUnmount = function() {
  this.o = [];
}, An.prototype.render = function(t, e) {
  if (this.__b) {
    if (this.__v.__k) {
      var n = document.createElement("div"), r = this.__v.__k[0].__c;
      this.__v.__k[0] = Ia(this.__b, n, r.__O = r.__P);
    }
    this.__b = null;
  }
  var a = e.__a && N(He, null, t.fallback);
  return a && (a.__u &= -33), [N(He, null, e.__a ? null : t.children), a];
};
var b1 = function(t, e, n) {
  if (++n[1] === n[0] && t.l.delete(e), t.props.revealOrder && (t.props.revealOrder[0] !== "t" || !t.l.size)) for (n = t.i; n; ) {
    for (; n.length > 3; ) n.pop()();
    if (n[1] < n[0]) break;
    t.i = n = n[2];
  }
};
function Ys(t) {
  return this.getChildContext = function() {
    return t.context;
  }, t.children;
}
function Ks(t) {
  var e = this, n = t.h;
  e.componentWillUnmount = function() {
    Hn(null, e.v), e.v = null, e.h = null;
  }, e.h && e.h !== n && e.componentWillUnmount(), e.v || (e.h = n, e.v = { nodeType: 1, parentNode: n, childNodes: [], contains: function() {
    return !0;
  }, appendChild: function(r) {
    this.childNodes.push(r), e.h.appendChild(r);
  }, insertBefore: function(r, a) {
    this.childNodes.push(r), e.h.insertBefore(r, a);
  }, removeChild: function(r) {
    this.childNodes.splice(this.childNodes.indexOf(r) >>> 1, 1), e.h.removeChild(r);
  } }), Hn(N(Ys, { context: e.context }, t.__v), e.v);
}
function Xs(t, e) {
  var n = N(Ks, { __v: t, h: e });
  return n.containerInfo = e, n;
}
(zt.prototype = new be()).__a = function(t) {
  var e = this, n = Fa(e.__v), r = e.l.get(t);
  return r[0]++, function(a) {
    var i = function() {
      e.props.revealOrder ? (r.push(a), b1(e, t, r)) : a();
    };
    n ? n(i) : i();
  };
}, zt.prototype.render = function(t) {
  this.i = null, this.l = /* @__PURE__ */ new Map();
  var e = nn(t.children);
  t.revealOrder && t.revealOrder[0] === "b" && e.reverse();
  for (var n = e.length; n--; ) this.l.set(e[n], this.i = [1, 0, this.i]);
  return t.children;
}, zt.prototype.componentDidUpdate = zt.prototype.componentDidMount = function() {
  var t = this;
  this.l.forEach(function(e, n) {
    b1(t, n, e);
  });
};
var Js = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Qs = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, e2 = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, t2 = /[A-Z0-9]/g, n2 = typeof document < "u", r2 = function(t) {
  return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(t);
};
be.prototype.isReactComponent = {}, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(t) {
  Object.defineProperty(be.prototype, t, { configurable: !0, get: function() {
    return this["UNSAFE_" + t];
  }, set: function(e) {
    Object.defineProperty(this, t, { configurable: !0, writable: !0, value: e });
  } });
});
var N1 = k.event;
function a2() {
}
function i2() {
  return this.cancelBubble;
}
function o2() {
  return this.defaultPrevented;
}
k.event = function(t) {
  return N1 && (t = N1(t)), t.persist = a2, t.isPropagationStopped = i2, t.isDefaultPrevented = o2, t.nativeEvent = t;
};
var d2 = { enumerable: !1, configurable: !0, get: function() {
  return this.class;
} }, w1 = k.vnode;
k.vnode = function(t) {
  typeof t.type == "string" && function(e) {
    var n = e.props, r = e.type, a = {}, i = r.indexOf("-") === -1;
    for (var o in n) {
      var d = n[o];
      if (!(o === "value" && "defaultValue" in n && d == null || n2 && o === "children" && r === "noscript" || o === "class" || o === "className")) {
        var s = o.toLowerCase();
        o === "defaultValue" && "value" in n && n.value == null ? o = "value" : o === "download" && d === !0 ? d = "" : s === "translate" && d === "no" ? d = !1 : s[0] === "o" && s[1] === "n" ? s === "ondoubleclick" ? o = "ondblclick" : s !== "onchange" || r !== "input" && r !== "textarea" || r2(n.type) ? s === "onfocus" ? o = "onfocusin" : s === "onblur" ? o = "onfocusout" : e2.test(o) && (o = s) : s = o = "oninput" : i && Qs.test(o) ? o = o.replace(t2, "-$&").toLowerCase() : d === null && (d = void 0), s === "oninput" && a[o = s] && (o = "oninputCapture"), a[o] = d;
      }
    }
    r == "select" && a.multiple && Array.isArray(a.value) && (a.value = nn(n.children).forEach(function(l) {
      l.props.selected = a.value.indexOf(l.props.value) != -1;
    })), r == "select" && a.defaultValue != null && (a.value = nn(n.children).forEach(function(l) {
      l.props.selected = a.multiple ? a.defaultValue.indexOf(l.props.value) != -1 : a.defaultValue == l.props.value;
    })), n.class && !n.className ? (a.class = n.class, Object.defineProperty(a, "className", d2)) : (n.className && !n.class || n.class && n.className) && (a.class = a.className = n.className), e.props = a;
  }(t), t.$$typeof = Js, w1 && w1(t);
};
var x1 = k.__r;
k.__r = function(t) {
  x1 && x1(t), t.__c;
};
var E1 = k.diffed;
k.diffed = function(t) {
  E1 && E1(t);
  var e = t.props, n = t.__e;
  n != null && t.type === "textarea" && "value" in e && e.value !== n.value && (n.value = e.value == null ? "" : e.value);
};
const s2 = (t, e) => /* @__PURE__ */ N("svg", { width: 132, height: 16, fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M2.451 9.354V12h-.82V4.998h1.924c.748 0 1.328.182 1.738.547.413.365.62.879.62 1.543 0 .664-.23 1.208-.688 1.63-.456.424-1.073.636-1.851.636h-.923zm0-3.614v2.871h.86c.566 0 .997-.128 1.293-.385.3-.26.45-.627.45-1.1 0-.924-.547-1.386-1.64-1.386H2.45zm7.608 6.377c-.993 0-1.79-.327-2.388-.981-.596-.655-.894-1.506-.894-2.554 0-1.126.305-2.025.913-2.695.61-.67 1.438-1.006 2.486-1.006.967 0 1.745.325 2.334.976.592.651.888 1.503.888 2.554 0 1.143-.302 2.046-.908 2.71-.605.664-1.416.996-2.431.996zm.058-6.494c-.735 0-1.333.265-1.792.796-.459.53-.688 1.227-.688 2.09 0 .862.223 1.557.669 2.085.449.524 1.033.786 1.753.786.768 0 1.373-.25 1.816-.752.443-.501.664-1.203.664-2.105 0-.924-.215-1.639-.644-2.143-.43-.505-1.023-.757-1.778-.757zm12.96-.625L21.098 12h-.962l-1.44-5.117a3.2 3.2 0 01-.113-.713h-.02c-.02.24-.061.475-.127.703L16.988 12h-.952l-2.05-7.002h.903l1.489 5.371c.062.225.1.46.117.703h.025c.016-.172.066-.407.15-.703L18.219 5h.786l1.484 5.41c.052.185.091.403.117.653h.02c.013-.169.057-.393.132-.673l1.43-5.39h.89zM27.831 12h-3.71V4.998h3.554v.742H24.94v2.33h2.53v.737h-2.53v2.45h2.891V12zm6.367 0h-.976l-1.172-1.963a4.073 4.073 0 00-.313-.464c-.1-.13-.205-.236-.312-.317a1.005 1.005 0 00-.342-.176 1.328 1.328 0 00-.41-.059H30V12h-.82V4.998h2.09c.306 0 .587.04.844.117.26.075.485.19.674.347.192.156.342.351.45.586.107.231.16.503.16.815 0 .244-.037.469-.112.674a1.695 1.695 0 01-.312.542 1.88 1.88 0 01-.489.41c-.188.11-.402.197-.64.259v.02c.118.052.219.112.303.18.088.065.171.143.25.235.078.09.154.195.229.312.078.114.164.248.259.4L34.199 12zM30 5.74v2.54h1.113c.205 0 .394-.032.567-.093.175-.062.327-.15.454-.264.127-.117.226-.259.298-.425.071-.17.107-.358.107-.566 0-.375-.122-.666-.366-.874-.241-.212-.591-.318-1.05-.318H30zM38.877 12h-3.711V4.998h3.555v.742h-2.735v2.33h2.53v.737h-2.53v2.45h2.891V12zm1.348 0V4.998h1.933c2.468 0 3.701 1.138 3.701 3.413 0 1.08-.343 1.95-1.03 2.608-.684.654-1.6.981-2.749.981h-1.855zm.82-6.26v5.518h1.045c.918 0 1.632-.246 2.143-.737.512-.492.767-1.189.767-2.09 0-1.794-.954-2.69-2.861-2.69h-1.094zM49.98 12V4.998h1.993c.605 0 1.085.148 1.44.444.355.297.532.682.532 1.158 0 .397-.107.742-.322 1.035a1.738 1.738 0 01-.889.625v.02c.472.055.85.234 1.133.536.283.3.425.69.425 1.172 0 .6-.215 1.084-.645 1.455-.43.372-.971.557-1.625.557H49.98zm.82-6.26v2.261h.84c.45 0 .803-.107 1.06-.322.257-.218.386-.524.386-.918 0-.68-.448-1.02-1.343-1.02h-.942zm0 2.998v2.52h1.114c.482 0 .855-.114 1.118-.342.267-.228.4-.54.4-.937 0-.827-.563-1.24-1.689-1.24h-.942zm9.141-3.74l-2.31 4.414V12h-.82V9.432l-2.25-4.434h.932l1.567 3.164c.02.04.077.182.171.43h.015c.033-.11.094-.254.186-.43l1.64-3.164h.87z", fill: "#ACB4C3" }), /* @__PURE__ */ N("path", { d: "M68 2.6c0-.994.788-1.8 1.76-1.8h10.56c.972 0 1.76.806 1.76 1.8v10.8c0 .994-.788 1.8-1.76 1.8H69.76c-.972 0-1.76-.806-1.76-1.8V2.6z", fill: "#58AF1D" }), /* @__PURE__ */ N("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M75.374 3.087a1.36 1.36 0 00-.337.457 1.52 1.52 0 00-.36-.497 1.666 1.666 0 00-1.167-.433c-.432.01-.842.193-1.142.51-.3.318-.464.744-.458 1.185-.014.189.01.379.07.558l-.01-.005a1.449 1.449 0 00-.616-.1 1.696 1.696 0 00-1.117.53 1.691 1.691 0 00-.477 1.18c0 .443.171.867.477 1.18.125.15.28.272.455.355a1.5 1.5 0 00-.494.37c-.281.33-.432.756-.424 1.194a1.706 1.706 0 00.484 1.18 1.63 1.63 0 001.158.483c.2.015.399-.016.586-.088a1.56 1.56 0 00-.107.621 1.76 1.76 0 001.044 1.505 1.601 1.601 0 001.78-.362 1.37 1.37 0 00.328-.44c.085.187.207.354.358.491.32.292.738.447 1.167.434.433-.002.847-.18 1.152-.493.305-.315.476-.74.475-1.182.016-.2-.01-.402-.08-.59.2.081.414.117.629.104a1.697 1.697 0 001.093-.537c.305-.313.477-.738.477-1.18 0-.443-.172-.867-.477-1.18a1.365 1.365 0 00-.447-.343c.19-.087.36-.214.498-.374.283-.329.436-.755.428-1.194a1.695 1.695 0 00-.484-1.173 1.62 1.62 0 00-1.15-.486 1.345 1.345 0 00-.586.088v-.001c.076-.199.11-.412.099-.624a1.765 1.765 0 00-.518-1.143 1.616 1.616 0 00-1.153-.487c-.433 0-.848.175-1.154.487zm1.16-.123a1.267 1.267 0 00-.491.122 1.272 1.272 0 00-.413.292 1.012 1.012 0 00-.354.796v3.228l2.23-2.281a1.157 1.157 0 00.33-.884 1.39 1.39 0 00-.818-1.176 1.232 1.232 0 00-.485-.097zm-4.2.825a1.283 1.283 0 011.176-.805c.328-.002.646.119.895.338a1.15 1.15 0 01.389.868v3.223L72.537 5.11a1.027 1.027 0 01-.296-.82c-.002-.171.03-.341.093-.5zm-2.218 2.697a1.315 1.315 0 00.39.92.998.998 0 00.778.366h3.19l-2.249-2.28a1.115 1.115 0 00-.86-.343 1.338 1.338 0 00-.88.422c-.236.243-.369.572-.369.915zm.805 4.3a1.273 1.273 0 01-.412-.292 1.32 1.32 0 01-.373-.888 1.383 1.383 0 01.334-.93 1.123 1.123 0 01.845-.399h3.152l-2.253 2.309a.999.999 0 01-.802.306 1.25 1.25 0 01-.49-.106zm3.13 2.153a1.248 1.248 0 01-.983.013 1.266 1.266 0 01-.418-.281 1.38 1.38 0 01-.39-.9 1.179 1.179 0 01.331-.883l2.226-2.28v3.243a1.047 1.047 0 01-.354.796 1.273 1.273 0 01-.412.292zm5.127-7.727c.154.068.293.167.41.291.232.23.36.554.374.884.007.343-.11.676-.331.935a1.14 1.14 0 01-.845.398h-3.152l2.254-2.308a1.007 1.007 0 01.801-.307c.168.002.334.039.489.107zm.795 4.303a1.318 1.318 0 00-.389-.92 1.01 1.01 0 00-.778-.366h-3.191l2.23 2.277a1.131 1.131 0 00.864.342 1.337 1.337 0 001.171-.83c.063-.157.095-.325.093-.495v-.008zm-2.208 2.707a1.285 1.285 0 01-.286.421c-.225.245-.535.39-.864.402a1.333 1.333 0 01-.91-.338 1.164 1.164 0 01-.39-.864V8.62l2.257 2.305a1.008 1.008 0 01.296.796c0 .172-.036.343-.103.502z", fill: "#fff" }), /* @__PURE__ */ N("path", { d: "M127.277 9.236l-.773.799v1.48h-1.608V3.5h1.608v4.536l2.35-2.333h1.918l-2.31 2.463 2.516 3.348h-1.949l-1.752-2.28zM122.032 6.471c.193-.28.45-.493.773-.637.33-.144.708-.216 1.134-.216v1.555a5.535 5.535 0 00-.36-.021c-.461 0-.822.137-1.083.41-.261.267-.392.67-.392 1.21v2.743h-1.608v-5.81h1.536v.766zM116.38 11.601c-.584 0-1.11-.126-1.577-.378a2.825 2.825 0 01-1.082-1.069 3.04 3.04 0 01-.392-1.544c0-.576.131-1.091.392-1.545a2.749 2.749 0 011.082-1.058c.467-.26.993-.389 1.577-.389.585 0 1.107.13 1.567.389.461.252.822.605 1.083 1.058.261.454.391.969.391 1.545s-.13 1.09-.391 1.544a2.82 2.82 0 01-1.083 1.07c-.46.251-.982.377-1.567.377zm0-1.382c.413 0 .749-.144 1.011-.432.268-.295.402-.688.402-1.177 0-.49-.134-.879-.402-1.167a1.289 1.289 0 00-1.011-.442c-.412 0-.752.147-1.02.442-.268.288-.402.677-.402 1.167s.134.882.402 1.177c.268.288.608.432 1.02.432zM112.296 5.704v3.208c0 .856-.224 1.519-.67 1.987-.447.468-1.083.702-1.907.702-.399 0-.753-.065-1.062-.195a1.8 1.8 0 01-.763-.626 1.8 1.8 0 01-.763.627c-.302.13-.66.194-1.072.194-.832 0-1.467-.234-1.907-.702-.44-.468-.66-1.13-.66-1.987V5.704h1.608v3.078c0 .482.079.839.237 1.07.159.223.406.334.743.334.343 0 .598-.115.763-.345.164-.23.247-.584.247-1.059V5.704h1.608v3.078c0 .475.083.828.248 1.059.164.23.419.345.762.345.337 0 .585-.111.743-.335.158-.23.237-.587.237-1.069V5.704h1.608zM99.814 5.618c.694 0 1.244.216 1.649.648.413.425.619 1.066.619 1.923v3.326h-1.608V8.448c0-.461-.093-.803-.279-1.026-.178-.23-.436-.346-.773-.346-.378 0-.677.13-.897.389-.22.252-.33.63-.33 1.134v2.916h-1.608V8.448c0-.915-.35-1.372-1.051-1.372-.371 0-.667.13-.887.389-.22.252-.33.63-.33 1.134v2.916h-1.608v-5.81h1.536v.67c.206-.246.457-.433.753-.562.302-.13.632-.195.99-.195.391 0 .745.083 1.061.249.316.158.57.392.763.702.227-.303.512-.537.856-.702.35-.166.731-.249 1.144-.249zM91.222 5.705v5.81h-1.536v-.67c-.398.504-.976.756-1.732.756-.522 0-.996-.122-1.422-.367a2.584 2.584 0 01-.99-1.047c-.24-.454-.36-.98-.36-1.577 0-.598.12-1.123.36-1.577.24-.454.57-.803.99-1.048.426-.244.9-.367 1.422-.367.708 0 1.261.234 1.66.702v-.615h1.608zm-2.99 4.514c.406 0 .743-.144 1.01-.432.269-.295.403-.688.403-1.177 0-.49-.134-.879-.402-1.167a1.307 1.307 0 00-1.01-.442c-.413 0-.753.147-1.02.442-.269.288-.403.677-.403 1.167s.134.882.402 1.177c.268.288.608.432 1.02.432z", fill: "#23282F" })), l2 = re(s2), u2 = (t, e) => /* @__PURE__ */ N("svg", { width: 15, height: 15, viewBox: "0 0 15 15", fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z", fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd" })), P1 = re(u2), c2 = (t, e) => /* @__PURE__ */ N("svg", { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M10.7071 12.1752C10.3166 12.5657 9.68342 12.5657 9.29289 12.1752L5.85355 8.73588C5.53857 8.4209 5.76165 7.88232 6.20711 7.88232L13.7929 7.88232C14.2383 7.88232 14.4614 8.4209 14.1464 8.73588L10.7071 12.1752Z", fill: "#7D89A1" })), Ra = re(c2), f2 = (t, e) => /* @__PURE__ */ N("svg", { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M17.6923 3.33594H16.9231V4.16927C16.9231 5.54427 15.8846 6.66927 14.6154 6.66927C13.3462 6.66927 12.3077 5.54427 12.3077 4.16927V3.33594H7.69231V4.16927C7.69231 5.54427 6.65385 6.66927 5.38462 6.66927C4.11538 6.66927 3.07692 5.54427 3.07692 4.16927V3.33594H2.30769C1.03846 3.33594 0 4.46094 0 5.83594V17.5026C0 18.8776 1.03846 20.0026 2.30769 20.0026H17.6923C18.9615 20.0026 20 18.8776 20 17.5026V5.83594C20 4.46094 18.9615 3.33594 17.6923 3.33594ZM17.6923 10.8359H2.30769C1.88462 10.8359 1.53846 10.4609 1.53846 10.0026C1.53846 9.54427 1.88462 9.16927 2.30769 9.16927H17.6923C18.1154 9.16927 18.4615 9.54427 18.4615 10.0026C18.4615 10.4609 18.1154 10.8359 17.6923 10.8359Z", fill: "#67778e" }), /* @__PURE__ */ N("path", { d: "M14.5645 5.25098C15.1145 5.25098 15.5645 4.85715 15.5645 4.37581V3.50065V0.875163C15.5645 0.393823 15.1145 0 14.5645 0C14.0145 0 13.5645 0.393823 13.5645 0.875163V3.50065V4.37581C13.5645 4.85715 14.0145 5.25098 14.5645 5.25098Z", fill: "#67778e" }), /* @__PURE__ */ N("path", { d: "M5.36816 5.25098C5.91816 5.25098 6.36816 4.85715 6.36816 4.37581V3.50065V0.875163C6.36816 0.393823 5.91816 0 5.36816 0C4.81816 0 4.36816 0.393823 4.36816 0.875163V3.50065V4.37581C4.36816 4.85715 4.81816 5.25098 5.36816 5.25098Z", fill: "#67778e" })), h2 = re(f2), $2 = (t, e) => /* @__PURE__ */ N("svg", { width: 16, height: 12, fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M5.556 11.738a1.2 1.2 0 01-.425-.075 1.058 1.058 0 01-.375-.25l-4.3-4.3a1.06 1.06 0 01-.312-.814c.008-.324.12-.595.337-.812.217-.216.488-.325.813-.325.325 0 .587.109.787.325l3.475 3.475L13.931.587c.2-.216.467-.325.8-.325.334 0 .609.109.825.325.2.217.3.488.3.812 0 .326-.1.597-.3.813l-9.2 9.2c-.116.117-.241.2-.375.25a1.2 1.2 0 01-.425.075z", fill: "#fff" })), m2 = re($2), p2 = (t, e) => /* @__PURE__ */ N("svg", { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12.099 2.66978C11.383 1.95382 10.2222 1.95382 9.50627 2.66978L3.49587 8.68019C2.32429 9.85176 2.32429 11.7513 3.49587 12.9228C4.66744 14.0944 6.56694 14.0944 7.73851 12.9228L13.7489 6.91242C13.9442 6.71716 14.2608 6.71716 14.456 6.91242C14.6513 7.10769 14.6513 7.42427 14.456 7.61953L8.44561 13.6299C6.88352 15.192 4.35086 15.192 2.78876 13.6299C1.22666 12.0678 1.22666 9.53518 2.78876 7.97308L8.79917 1.96268C9.90565 0.856191 11.6996 0.856191 12.8061 1.96268C13.9126 3.06916 13.9126 4.86313 12.8061 5.96961L7.0314 11.7443C6.38053 12.3952 5.32525 12.3952 4.67438 11.7443C4.0235 11.0934 4.0235 10.0382 4.67438 9.3873L9.74198 4.3197C9.93724 4.12444 10.2538 4.12444 10.4491 4.3197C10.6443 4.51496 10.6443 4.83154 10.4491 5.02681L5.38148 10.0944C5.12114 10.3548 5.12114 10.7769 5.38148 11.0372C5.64183 11.2976 6.06394 11.2976 6.32429 11.0372L12.099 5.26251C12.815 4.54655 12.815 3.38574 12.099 2.66978Z", fill: "#AAB7D4" })), _2 = re(p2), g2 = (t, e) => /* @__PURE__ */ N("svg", { width: 20, height: 20, fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M15.59 4.611a.833.833 0 010 1.179l-10 10a.833.833 0 01-1.18-1.179l10-10a.833.833 0 011.18 0z", fill: "#ACB4C3" }), /* @__PURE__ */ N("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M4.41 4.611a.833.833 0 011.18 0l10 10a.833.833 0 11-1.18 1.179l-10-10a.833.833 0 010-1.179z", fill: "#ACB4C3" })), La = re(g2), v2 = (t, e) => /* @__PURE__ */ N("svg", { width: 36, height: 36, viewBox: "0 0 36 36", fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("rect", { x: 0.5, y: 0.5, width: 35, height: 35, rx: 17.5, stroke: "#AAB7D4", strokeDasharray: "4.4 4.7" })), y2 = re(v2), C2 = (t, e) => /* @__PURE__ */ N("svg", { width: 120, height: 120, fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M39.53 25.805a4.91 4.91 0 01-4.91-4.91V6.784a4.91 4.91 0 019.82 0v14.11a4.91 4.91 0 01-4.91 4.91zM39.53 80.936a4.91 4.91 0 01-4.91-4.911v-14.11a4.91 4.91 0 019.82 0v14.11a4.91 4.91 0 01-4.91 4.91zM50.562 30.374a4.91 4.91 0 010-6.944l6.504-6.505a4.911 4.911 0 016.944 6.944l-6.504 6.505a4.911 4.911 0 01-6.944 0zM15.05 65.885a4.909 4.909 0 010-6.944l6.504-6.504a4.91 4.91 0 016.945 0 4.91 4.91 0 010 6.944l-6.504 6.504a4.91 4.91 0 01-6.945 0zM55.131 41.406a4.91 4.91 0 014.91-4.91h14.11a4.91 4.91 0 110 9.82H60.04a4.91 4.91 0 01-4.91-4.91zM0 41.406a4.91 4.91 0 014.91-4.91h14.11a4.91 4.91 0 110 9.82H4.91A4.91 4.91 0 010 41.406zM50.562 52.437a4.91 4.91 0 016.944 0l6.504 6.504a4.91 4.91 0 11-6.944 6.943l-6.504-6.503a4.91 4.91 0 010-6.944zM15.05 16.925a4.911 4.911 0 016.945 0l6.504 6.505a4.91 4.91 0 11-6.945 6.944L15.05 23.87a4.911 4.911 0 010-6.944z", fill: "#F45288" }), /* @__PURE__ */ N("path", { d: "M87.692 71.137a3.572 3.572 0 01-3.572-3.572V57.3a3.573 3.573 0 017.144 0v10.265c0 1.973-1.599 3.572-3.572 3.572zM87.692 118.343a3.572 3.572 0 01-3.572-3.572v-10.265a3.572 3.572 0 017.144 0v10.265c0 1.973-1.599 3.572-3.572 3.572zM95.718 78.01a3.572 3.572 0 010-5.053l4.732-4.732a3.572 3.572 0 115.052 5.053l-4.732 4.731a3.572 3.572 0 01-5.052 0zM69.881 103.845a3.571 3.571 0 010-5.052l4.733-4.732a3.572 3.572 0 115.052 5.053l-4.732 4.731a3.572 3.572 0 01-5.053 0zM102.59 86.035c0-1.973 1.6-3.572 3.573-3.572h10.265a3.572 3.572 0 010 7.145h-10.265a3.573 3.573 0 01-3.573-3.573zM55.383 86.035c0-1.973 1.6-3.572 3.573-3.572h10.265a3.572 3.572 0 010 7.145H58.956a3.573 3.573 0 01-3.573-3.573zM95.718 94.061a3.572 3.572 0 015.052 0l4.732 4.732a3.572 3.572 0 11-5.052 5.052l-4.732-4.731a3.573 3.573 0 010-5.053zM69.881 68.225a3.573 3.573 0 015.053 0l4.732 4.733a3.572 3.572 0 11-5.052 5.051l-4.733-4.732a3.572 3.572 0 010-5.052zM42.328 40.449a1.842 1.842 0 01-1.302-3.143l3.646-3.647a1.842 1.842 0 012.604 2.604l-3.646 3.646c-.359.36-.83.54-1.302.54zM33.086 49.69a1.842 1.842 0 01-1.302-3.143l3.646-3.646a1.842 1.842 0 012.605 2.604l-3.647 3.646c-.359.36-.83.539-1.302.539zM45.974 49.69c-.47 0-.942-.18-1.302-.54l-3.645-3.645a1.842 1.842 0 012.603-2.604l3.646 3.646a1.84 1.84 0 01-1.302 3.143zM36.732 40.449c-.47 0-.942-.18-1.302-.54l-3.646-3.646a1.842 1.842 0 012.604-2.604l3.647 3.647a1.842 1.842 0 01-1.303 3.143z", fill: "#FBD437" }), /* @__PURE__ */ N("path", { d: "M90.224 85.342a1.842 1.842 0 01-1.302-3.143l2.034-2.033a1.842 1.842 0 012.603 2.605l-2.032 2.032c-.36.36-.831.54-1.303.54zM83.127 92.444a1.842 1.842 0 01-1.303-3.144l2.034-2.033a1.84 1.84 0 112.604 2.604l-2.033 2.032c-.36.36-.831.54-1.302.54zM92.258 92.444c-.471 0-.942-.18-1.302-.54l-2.034-2.033a1.842 1.842 0 012.605-2.604l2.032 2.033a1.84 1.84 0 01-1.301 3.144zM85.16 85.342c-.472 0-.942-.18-1.302-.539l-2.034-2.032a1.843 1.843 0 012.605-2.605l2.033 2.033a1.84 1.84 0 01-1.302 3.143zM31.165 98.46a1.841 1.841 0 01-1.84-1.84v-7.568a1.841 1.841 0 013.682 0v7.568a1.841 1.841 0 01-1.842 1.84zM31.165 117.644a1.84 1.84 0 01-1.84-1.842v-7.566a1.84 1.84 0 113.682 0v7.566a1.84 1.84 0 01-1.842 1.842zM44.54 104.269h-7.566a1.842 1.842 0 010-3.683h7.567a1.841 1.841 0 010 3.683zM25.357 104.269h-7.566a1.841 1.841 0 010-3.683h7.566a1.842 1.842 0 010 3.683z", fill: "#2CBDF2" }), /* @__PURE__ */ N("path", { d: "M103.75 30.743a1.841 1.841 0 01-1.841-1.841v-5.157a1.84 1.84 0 113.682 0v5.157a1.841 1.841 0 01-1.841 1.84zM103.75 43.812a1.841 1.841 0 01-1.841-1.841v-5.156a1.84 1.84 0 113.682 0v5.156a1.841 1.841 0 01-1.841 1.841zM112.864 34.7h-5.157a1.841 1.841 0 010-3.683h5.157a1.841 1.841 0 010 3.683zM99.793 34.7h-5.156a1.841 1.841 0 010-3.683h5.156a1.841 1.841 0 010 3.683z", fill: "#F45288" })), b2 = re(C2), N2 = (t, e) => /* @__PURE__ */ N("svg", { width: 20, height: 30, viewBox: "0 0 20 30", fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M10.7071 22.1752C10.3166 22.5657 9.68342 22.5657 9.29289 22.1752L5.85355 18.7359C5.53857 18.4209 5.76165 17.8823 6.20711 17.8823H13.7929C14.2383 17.8823 14.4614 18.4209 14.1464 18.7359L10.7071 22.1752Z", fill: "#7D89A1" }), /* @__PURE__ */ N("path", { d: "M9.29289 7.82478C9.68342 7.43426 10.3166 7.43426 10.7071 7.82478L14.1464 11.2641C14.4614 11.5791 14.2383 12.1177 13.7929 12.1177L6.20711 12.1177C5.76165 12.1177 5.53857 11.5791 5.85355 11.2641L9.29289 7.82478Z", fill: "#7D89A1" })), w2 = re(N2), x2 = (t, e) => /* @__PURE__ */ N("svg", { width: 140, height: 16, fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M.951 9.354V12h-.82V4.998h1.924c.748 0 1.328.182 1.738.547.413.365.62.879.62 1.543 0 .664-.23 1.208-.688 1.63-.456.424-1.073.636-1.851.636H.951zm0-3.614v2.871h.86c.566 0 .997-.128 1.293-.385.3-.26.45-.627.45-1.1 0-.924-.547-1.386-1.64-1.386H.95zm7.608 6.377c-.993 0-1.79-.327-2.388-.981-.596-.655-.894-1.506-.894-2.554 0-1.126.305-2.025.913-2.695.61-.67 1.438-1.006 2.486-1.006.967 0 1.745.325 2.334.976.592.651.888 1.503.888 2.554 0 1.143-.302 2.046-.908 2.71-.605.664-1.416.996-2.431.996zm.058-6.494c-.735 0-1.333.265-1.792.796-.459.53-.688 1.227-.688 2.09 0 .862.223 1.557.669 2.085.449.524 1.033.786 1.753.786.768 0 1.373-.25 1.816-.752.443-.501.664-1.203.664-2.105 0-.924-.215-1.639-.644-2.143-.43-.505-1.023-.757-1.778-.757zm12.96-.625L19.598 12h-.962l-1.44-5.117a3.2 3.2 0 01-.113-.713h-.02c-.02.24-.061.475-.127.703L15.488 12h-.952l-2.05-7.002h.903l1.489 5.371c.062.225.1.46.117.703h.025c.016-.172.066-.407.15-.703L16.719 5h.786l1.484 5.41c.052.185.091.403.117.653h.02c.013-.169.057-.393.132-.673l1.43-5.39h.89zM26.331 12h-3.71V4.998h3.554v.742H23.44v2.33h2.53v.737h-2.53v2.45h2.891V12zm6.367 0h-.976l-1.172-1.963a4.073 4.073 0 00-.313-.464c-.1-.13-.205-.236-.312-.317a1.005 1.005 0 00-.342-.176 1.328 1.328 0 00-.41-.059H28.5V12h-.82V4.998h2.09c.306 0 .587.04.844.117.26.075.485.19.674.347.192.156.342.351.45.586.107.231.16.503.16.815 0 .244-.037.469-.112.674a1.695 1.695 0 01-.312.542 1.88 1.88 0 01-.489.41c-.188.11-.402.197-.64.259v.02c.118.052.219.112.303.18.088.065.171.143.25.235.078.09.154.195.229.312.078.114.164.248.259.4L32.699 12zM28.5 5.74v2.54h1.113c.205 0 .394-.032.567-.093.175-.062.327-.15.454-.264.127-.117.226-.259.298-.425.071-.17.107-.358.107-.566 0-.375-.122-.666-.366-.874-.241-.212-.591-.318-1.05-.318H28.5zM37.377 12h-3.711V4.998h3.555v.742h-2.735v2.33h2.53v.737h-2.53v2.45h2.891V12zm1.348 0V4.998h1.933c2.468 0 3.701 1.138 3.701 3.413 0 1.08-.343 1.95-1.03 2.608-.684.654-1.6.981-2.749.981h-1.855zm.82-6.26v5.518h1.045c.918 0 1.632-.246 2.143-.737.512-.492.767-1.189.767-2.09 0-1.794-.954-2.69-2.861-2.69h-1.094zM48.48 12V4.998h1.993c.605 0 1.085.148 1.44.444.355.297.532.682.532 1.158 0 .397-.107.742-.322 1.035a1.738 1.738 0 01-.889.625v.02c.472.055.85.234 1.133.536.283.3.425.69.425 1.172 0 .6-.215 1.084-.645 1.455-.43.372-.971.557-1.625.557H48.48zm.82-6.26v2.261h.84c.45 0 .803-.107 1.06-.322.257-.218.386-.524.386-.918 0-.68-.448-1.02-1.343-1.02h-.942zm0 2.998v2.52h1.114c.482 0 .855-.114 1.118-.342.267-.228.4-.54.4-.937 0-.827-.563-1.24-1.689-1.24h-.942zm9.141-3.74l-2.31 4.414V12h-.82V9.432l-2.25-4.434h.932l1.567 3.164c.02.04.077.182.171.43h.015c.033-.11.094-.254.186-.43l1.64-3.164h.87z", fill: "#ACB4C3" }), /* @__PURE__ */ N("path", { d: "M66.5 2c0-1.105.908-2 2.028-2h12.166c1.12 0 2.028.895 2.028 2v12c0 1.105-.908 2-2.028 2H68.528c-1.12 0-2.028-.895-2.028-2V2z", fill: "#58AF1D" }), /* @__PURE__ */ N("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M74.996 2.542c-.165.14-.297.313-.388.508a1.696 1.696 0 00-.415-.552 1.962 1.962 0 00-1.345-.482c-.497.01-.97.214-1.315.567a1.843 1.843 0 00-.528 1.316c-.017.21.01.421.08.62l-.012-.005a1.725 1.725 0 00-.709-.11 1.985 1.985 0 00-1.287.588c-.352.348-.55.82-.55 1.31 0 .492.198.964.55 1.312.145.167.323.302.525.395-.217.096-.41.236-.57.41-.323.367-.497.84-.488 1.327a1.834 1.834 0 00.558 1.31 1.887 1.887 0 001.334.538c.23.017.46-.018.674-.098-.089.218-.131.455-.123.69.03.482.242.934.592 1.27a1.886 1.886 0 001.332.544 1.907 1.907 0 001.331-.544c.158-.136.286-.303.377-.49.099.209.239.394.412.547.37.324.851.496 1.345.482.5-.002.977-.2 1.328-.548.351-.35.548-.822.547-1.313a1.49 1.49 0 00-.092-.655c.23.09.477.13.724.115.48-.04.928-.253 1.26-.597.352-.348.55-.82.55-1.311 0-.492-.198-.963-.55-1.311a1.568 1.568 0 00-.515-.381c.218-.097.414-.239.573-.415.327-.366.503-.84.493-1.327a1.85 1.85 0 00-.557-1.303 1.901 1.901 0 00-1.326-.541 1.601 1.601 0 00-.674.097c.087-.221.126-.457.114-.694a1.93 1.93 0 00-.597-1.27A1.897 1.897 0 0076.324 2c-.497 0-.975.195-1.328.542zm1.336-.137c-.195.002-.387.06-.566.135-.178.076-.34.187-.475.325a1.13 1.13 0 00-.407.884v3.586l2.569-2.533a1.28 1.28 0 00.38-.982 1.521 1.521 0 00-.47-.995 1.45 1.45 0 00-1.031-.42zm-4.838.917a1.454 1.454 0 011.354-.895c.378-.002.745.132 1.031.376a1.28 1.28 0 01.448.964v3.582l-2.6-2.56a1.135 1.135 0 01-.34-.912c-.003-.19.034-.379.107-.555zm-2.556 2.996a1.417 1.417 0 00.449 1.022 1.146 1.146 0 00.896.407h3.677l-2.592-2.534a1.288 1.288 0 00-.99-.38 1.565 1.565 0 00-1.014.468c-.273.27-.426.636-.426 1.017zm.928 4.778a1.47 1.47 0 01-.475-.325 1.441 1.441 0 01-.43-.986c-.008-.38.13-.75.385-1.034a1.29 1.29 0 01.973-.443h3.632l-2.596 2.565a1.155 1.155 0 01-.924.34 1.484 1.484 0 01-.565-.117zm3.605 2.392c-.178.076-.37.116-.565.118a1.48 1.48 0 01-1.049-.416 1.507 1.507 0 01-.448-.999 1.267 1.267 0 01.38-.982l2.565-2.534v3.604a1.128 1.128 0 01-.408.885 1.467 1.467 0 01-.475.324zm5.907-8.585c.178.076.339.186.473.323.267.256.415.615.43.982.01.38-.127.752-.38 1.039a1.308 1.308 0 01-.973.442h-3.632l2.596-2.565a1.163 1.163 0 01.924-.34c.193.002.385.043.562.119zm.917 4.78a1.42 1.42 0 00-.448-1.02 1.16 1.16 0 00-.897-.408h-3.677l2.57 2.53a1.306 1.306 0 00.995.38c.391-.018.76-.18 1.036-.455a1.427 1.427 0 00.421-1.018v-.008zm-2.544 3.008c-.077.177-.19.336-.33.468a1.444 1.444 0 01-.995.447 1.569 1.569 0 01-1.05-.376 1.297 1.297 0 01-.448-.96V8.69l2.6 2.56a1.117 1.117 0 01.341.884 1.41 1.41 0 01-.118.559z", fill: "#fff" }), /* @__PURE__ */ N("path", { d: "M88.805 11.576v-8.4h1.63l3.626 5.928h-.863l3.565-5.928h1.618l.024 8.4h-1.85l-.012-5.604h.341l-2.847 4.716h-.888l-2.908-4.716h.414v5.604h-1.85zM101.119 14c-.341 0-.677-.052-1.01-.156a2.24 2.24 0 01-.815-.432l.694-1.332a1.66 1.66 0 001.07.408c.268 0 .479-.064.633-.192.162-.12.308-.324.438-.612l.341-.792.146-.204 2.348-5.568h1.825l-2.957 6.852c-.211.52-.454.928-.73 1.224a2.226 2.226 0 01-.9.624c-.324.12-.685.18-1.083.18zm1.119-2.172l-2.92-6.708h1.959l2.263 5.4-1.302 1.308z", fill: "#23282F" }), /* @__PURE__ */ N("path", { d: "M108.893 11.576l-2.36-6.456h1.789l1.958 5.556h-.851l2.044-5.556h1.606l1.983 5.556h-.852l2.02-5.556h1.679l-2.373 6.456h-1.837l-1.74-4.764h.56l-1.801 4.764h-1.825zM121.728 11.672c-.698 0-1.318-.144-1.862-.432a3.39 3.39 0 01-1.277-1.176 3.225 3.225 0 01-.463-1.716c0-.648.155-1.22.463-1.716a3.267 3.267 0 011.277-1.176c.544-.288 1.164-.432 1.862-.432.689 0 1.306.144 1.849.432.544.28.969.668 1.278 1.164.308.496.462 1.072.462 1.728 0 .64-.154 1.212-.462 1.716a3.279 3.279 0 01-1.278 1.176c-.543.288-1.16.432-1.849.432zm0-1.536c.316 0 .6-.072.851-.216.252-.144.451-.348.597-.612a2 2 0 00.219-.96c0-.376-.073-.696-.219-.96a1.556 1.556 0 00-.597-.612 1.68 1.68 0 00-.851-.216c-.317 0-.6.072-.852.216a1.646 1.646 0 00-.608.612c-.146.264-.219.584-.219.96a2 2 0 00.219.96c.154.264.357.468.608.612.252.144.535.216.852.216zM126.586 11.576V5.12h1.812v1.824l-.255-.528c.195-.456.507-.8.937-1.032.43-.24.953-.36 1.569-.36v1.728a2.249 2.249 0 00-.219-.012 1.696 1.696 0 00-.207-.012c-.519 0-.94.148-1.265.444-.316.288-.474.74-.474 1.356v3.048h-1.898zM133.359 10.256l.049-2.28 3.054-2.856h2.263l-2.932 2.94-.986.792-1.448 1.404zm-1.569 1.32V2.672h1.898v8.904h-1.898zm4.879 0l-2.215-2.712 1.193-1.452 3.321 4.164h-2.299z", fill: "#23282F" })), E2 = re(x2), P2 = (t, e) => /* @__PURE__ */ N("svg", { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M6.36447 11.7176C6.27558 11.7176 6.19225 11.7036 6.11447 11.6756C6.03669 11.648 5.96447 11.6009 5.8978 11.5342L3.03114 8.66758C2.90891 8.54536 2.85047 8.38691 2.8558 8.19224C2.86158 7.99802 2.92558 7.8398 3.0478 7.71758C3.17003 7.59536 3.32558 7.53425 3.51447 7.53425C3.70336 7.53425 3.85891 7.59536 3.98114 7.71758L6.36447 10.1009L12.0145 4.45091C12.1367 4.32869 12.2951 4.26758 12.4898 4.26758C12.684 4.26758 12.8422 4.32869 12.9645 4.45091C13.0867 4.57313 13.1478 4.73136 13.1478 4.92558C13.1478 5.12024 13.0867 5.27869 12.9645 5.40091L6.83114 11.5342C6.76447 11.6009 6.69225 11.648 6.61447 11.6756C6.53669 11.7036 6.45336 11.7176 6.36447 11.7176Z", fill: "#58af1d" })), Ma = re(P2), S2 = (t, e) => /* @__PURE__ */ N("svg", { width: 116, height: 17, viewBox: "0 0 116 17", fill: "none", xmlns: "http://www.w3.org/2000/svg", ref: e, ...t }, /* @__PURE__ */ N("path", { d: "M2.82 9.04307V11.6891H2V4.68707H3.924C4.672 4.68707 5.252 4.86907 5.662 5.23407C6.075 5.59907 6.282 6.11307 6.282 6.77707C6.282 7.44107 6.052 7.98507 5.594 8.40707C5.138 8.83107 4.521 9.04307 3.743 9.04307H2.82ZM2.82 5.42907V8.30007H3.68C4.246 8.30007 4.677 8.17207 4.973 7.91507C5.273 7.65507 5.423 7.28807 5.423 6.81507C5.423 5.89107 4.876 5.42907 3.783 5.42907H2.82ZM10.428 11.8061C9.435 11.8061 8.638 11.4791 8.04 10.8251C7.444 10.1701 7.146 9.31907 7.146 8.27107C7.146 7.14507 7.451 6.24607 8.059 5.57607C8.669 4.90607 9.497 4.57007 10.545 4.57007C11.512 4.57007 12.29 4.89507 12.879 5.54607C13.471 6.19707 13.767 7.04907 13.767 8.10007C13.767 9.24307 13.465 10.1461 12.859 10.8101C12.254 11.4741 11.443 11.8061 10.428 11.8061ZM10.486 5.31207C9.751 5.31207 9.153 5.57707 8.694 6.10807C8.235 6.63807 8.006 7.33507 8.006 8.19807C8.006 9.06007 8.229 9.75507 8.675 10.2831C9.124 10.8071 9.708 11.0691 10.428 11.0691C11.196 11.0691 11.801 10.8191 12.244 10.3171C12.687 9.81607 12.908 9.11407 12.908 8.21207C12.908 7.28807 12.693 6.57307 12.264 6.06907C11.834 5.56407 11.241 5.31207 10.486 5.31207ZM23.446 4.68707L21.467 11.6891H20.505L19.065 6.57207C19.0006 6.33942 18.9627 6.10024 18.952 5.85907H18.932C18.912 6.09907 18.871 6.33407 18.805 6.56207L17.357 11.6891H16.405L14.355 4.68707H15.258L16.747 10.0581C16.809 10.2831 16.847 10.5181 16.864 10.7611H16.889C16.905 10.5891 16.955 10.3541 17.039 10.0581L18.588 4.68907H19.374L20.858 10.0991C20.91 10.2841 20.949 10.5021 20.975 10.7521H20.995C21.008 10.5831 21.052 10.3591 21.127 10.0791L22.557 4.68907H23.447L23.446 4.68707ZM28.2 11.6891H24.49V4.68707H28.044V5.42907H25.309V7.75907H27.839V8.49607H25.309V10.9461H28.2V11.6891ZM34.567 11.6891H33.591L32.419 9.72607C32.3254 9.56441 32.2208 9.40937 32.106 9.26207C32.006 9.13207 31.901 9.02607 31.794 8.94507C31.6924 8.86493 31.5763 8.80517 31.452 8.76907C31.3193 8.72808 31.1809 8.70817 31.042 8.71007H30.369V11.6891H29.549V4.68707H31.639C31.945 4.68707 32.226 4.72707 32.483 4.80407C32.743 4.87907 32.968 4.99407 33.157 5.15107C33.349 5.30707 33.499 5.50207 33.607 5.73707C33.714 5.96807 33.767 6.24007 33.767 6.55207C33.767 6.79607 33.73 7.02107 33.655 7.22607C33.5855 7.42452 33.4797 7.60832 33.343 7.76807C33.2046 7.9316 33.0392 8.07027 32.854 8.17807C32.666 8.28807 32.452 8.37507 32.214 8.43707V8.45707C32.332 8.50907 32.433 8.56907 32.517 8.63707C32.605 8.70207 32.688 8.78007 32.767 8.87207C32.845 8.96207 32.921 9.06707 32.996 9.18407C33.074 9.29807 33.16 9.43207 33.255 9.58407L34.567 11.6891ZM30.369 5.42907V7.96907H31.482C31.687 7.96907 31.876 7.93707 32.049 7.87607C32.224 7.81407 32.376 7.72607 32.503 7.61207C32.63 7.49507 32.729 7.35307 32.801 7.18707C32.872 7.01707 32.908 6.82907 32.908 6.62107C32.908 6.24607 32.786 5.95507 32.542 5.74707C32.301 5.53507 31.951 5.42907 31.492 5.42907H30.369ZM39.246 11.6891H35.535V4.68707H39.09V5.42907H36.355V7.75907H38.885V8.49607H36.355V10.9461H39.246V11.6891ZM40.594 11.6891V4.68707H42.527C44.995 4.68707 46.228 5.82507 46.228 8.10007C46.228 9.18007 45.885 10.0501 45.198 10.7081C44.514 11.3621 43.598 11.6891 42.449 11.6891H40.594ZM41.414 5.42907V10.9471H42.459C43.377 10.9471 44.091 10.7011 44.602 10.2101C45.114 9.71807 45.369 9.02107 45.369 8.12007C45.369 6.32607 44.415 5.43007 42.508 5.43007H41.414V5.42907ZM50.349 11.6891V4.68707H52.342C52.947 4.68707 53.427 4.83507 53.782 5.13107C54.137 5.42807 54.314 5.81307 54.314 6.28907C54.314 6.68607 54.207 7.03107 53.992 7.32407C53.7701 7.62207 53.4585 7.84112 53.103 7.94907V7.96907C53.575 8.02407 53.953 8.20307 54.236 8.50507C54.519 8.80507 54.661 9.19507 54.661 9.67707C54.661 10.2771 54.446 10.7611 54.016 11.1321C53.586 11.5041 53.045 11.6891 52.391 11.6891H50.349ZM51.169 5.42907V7.69007H52.009C52.459 7.69007 52.812 7.58307 53.069 7.36807C53.326 7.15007 53.455 6.84407 53.455 6.45007C53.455 5.77007 53.007 5.43007 52.112 5.43007H51.17L51.169 5.42907ZM51.169 8.42707V10.9471H52.283C52.765 10.9471 53.138 10.8331 53.401 10.6051C53.668 10.3771 53.801 10.0651 53.801 9.66807C53.801 8.84107 53.238 8.42807 52.112 8.42807H51.17L51.169 8.42707ZM60.31 4.68707L58 9.10107V11.6891H57.18V9.12107L54.93 4.68707H55.862L57.429 7.85107C57.449 7.89107 57.506 8.03307 57.6 8.28107H57.615C57.648 8.17107 57.709 8.02707 57.801 7.85107L59.441 4.68707H60.31Z", fill: "#ACB4C3" }), /* @__PURE__ */ N("path", { d: "M109.261 11.0725C108.134 11.0725 107.255 10.6843 106.626 9.90802C105.997 9.12354 105.682 8.03262 105.682 6.63526C105.682 5.72003 105.821 4.93555 106.099 4.28182C106.385 3.61991 106.798 3.11735 107.337 2.77414C107.876 2.42276 108.518 2.24707 109.261 2.24707C110.005 2.24707 110.646 2.42276 111.186 2.77414C111.725 3.11735 112.134 3.61991 112.412 4.28182C112.698 4.93555 112.841 5.72003 112.841 6.63526C112.841 8.03262 112.526 9.12354 111.897 9.90802C111.267 10.6843 110.389 11.0725 109.261 11.0725ZM109.261 9.73641C109.866 9.73641 110.336 9.47492 110.671 8.95193C111.006 8.42077 111.173 7.64855 111.173 6.63526C111.173 5.63832 111.006 4.88244 110.671 4.36762C110.344 3.84463 109.874 3.58314 109.261 3.58314C108.648 3.58314 108.174 3.84463 107.839 4.36762C107.513 4.88244 107.349 5.63832 107.349 6.63526C107.349 7.64855 107.517 8.42077 107.852 8.95193C108.187 9.47492 108.657 9.73641 109.261 9.73641Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M101.241 11.0725C100.114 11.0725 99.2352 10.6843 98.6059 9.90802C97.9767 9.12354 97.6621 8.03262 97.6621 6.63526C97.6621 5.72003 97.801 4.93555 98.0789 4.28182C98.3649 3.61991 98.7775 3.11735 99.3169 2.77414C99.8562 2.42276 100.498 2.24707 101.241 2.24707C101.985 2.24707 102.626 2.42276 103.166 2.77414C103.705 3.11735 104.114 3.61991 104.391 4.28182C104.677 4.93555 104.82 5.72003 104.82 6.63526C104.82 8.03262 104.506 9.12354 103.877 9.90802C103.247 10.6843 102.369 11.0725 101.241 11.0725ZM101.241 9.73641C101.846 9.73641 102.316 9.47492 102.651 8.95193C102.986 8.42077 103.153 7.64855 103.153 6.63526C103.153 5.63832 102.986 4.88244 102.651 4.36762C102.324 3.84463 101.854 3.58314 101.241 3.58314C100.628 3.58314 100.154 3.84463 99.8194 4.36762C99.4926 4.88244 99.3291 5.63832 99.3291 6.63526C99.3291 7.64855 99.4967 8.42077 99.8317 8.95193C100.167 9.47492 100.637 9.73641 101.241 9.73641Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M93.2913 11.0725C92.564 11.0725 91.898 10.9417 91.2933 10.6802C90.6886 10.4106 90.1861 10.0224 89.7856 9.51576L90.7908 8.53516C91.1912 8.9846 91.5752 9.29921 91.943 9.47899C92.3107 9.65059 92.756 9.7364 93.279 9.7364C93.8511 9.7364 94.3046 9.58931 94.6396 9.29513C94.9747 9.00095 95.1422 8.53107 95.1422 7.88551C95.1422 7.26446 94.9828 6.80685 94.6641 6.51267C94.3454 6.21849 93.9205 6.0714 93.3894 6.0714C92.9317 6.0714 92.5436 6.16946 92.2249 6.36558C91.9144 6.5617 91.6284 6.8804 91.3669 7.32167L90.1779 6.89265L90.6192 3.55861C90.5293 3.53409 90.4639 3.49324 90.423 3.43603C90.3822 3.37883 90.3617 3.29711 90.3617 3.19088C90.3617 3.09282 90.3699 3.01111 90.3863 2.94573C90.4271 2.71693 90.4925 2.56575 90.5824 2.4922C90.6723 2.41049 90.8194 2.36963 91.0237 2.36963H96.2576V3.73021H92.0288L91.8204 5.28692C92.3025 4.91919 92.8827 4.73533 93.561 4.73533C94.5579 4.73533 95.3465 5.00908 95.9267 5.55658C96.515 6.09591 96.8092 6.87222 96.8092 7.88551C96.8092 8.57193 96.658 9.15621 96.3557 9.63834C96.0615 10.1123 95.6488 10.4718 95.1177 10.717C94.5865 10.954 93.9777 11.0725 93.2913 11.0725Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M111.056 14.3546L112.118 11.9712H112.663L113.728 14.3546H113.15L112.278 12.2504H112.496L111.621 14.3546H111.056ZM111.587 13.8439L111.733 13.4251H112.959L113.109 13.8439H111.587Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M108.046 14.3546V11.9712H108.502L109.517 13.6532H109.275L110.273 11.9712H110.729L110.732 14.3546H110.215L110.211 12.7645H110.31L109.51 14.1026H109.265L108.448 12.7645H108.563V14.3546H108.046Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M105.615 14.3546V11.9712H106.647C106.86 11.9712 107.044 12.0064 107.198 12.0767C107.353 12.1448 107.472 12.2436 107.556 12.373C107.64 12.5024 107.682 12.6567 107.682 12.836C107.682 13.0131 107.64 13.1663 107.556 13.2957C107.472 13.4251 107.353 13.5249 107.198 13.5953C107.044 13.6634 106.86 13.6975 106.647 13.6975H105.922L106.167 13.4489V14.3546H105.615ZM106.167 13.5102L105.922 13.248H106.616C106.787 13.248 106.914 13.2117 106.998 13.1391C107.082 13.0664 107.124 12.9654 107.124 12.836C107.124 12.7044 107.082 12.6022 106.998 12.5296C106.914 12.457 106.787 12.4206 106.616 12.4206H105.922L106.167 12.1585V13.5102Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M103.889 14.3955C103.701 14.3955 103.526 14.3649 103.365 14.3036C103.206 14.2423 103.068 14.1561 102.95 14.0448C102.834 13.9336 102.743 13.8031 102.677 13.6533C102.614 13.5035 102.582 13.34 102.582 13.163C102.582 12.9859 102.614 12.8225 102.677 12.6727C102.743 12.5229 102.835 12.3923 102.953 12.2811C103.071 12.1699 103.21 12.0836 103.369 12.0224C103.527 11.9611 103.7 11.9304 103.886 11.9304C104.074 11.9304 104.247 11.9611 104.404 12.0224C104.563 12.0836 104.7 12.1699 104.816 12.2811C104.934 12.3923 105.026 12.5229 105.091 12.6727C105.157 12.8202 105.19 12.9837 105.19 13.163C105.19 13.34 105.157 13.5046 105.091 13.6567C105.026 13.8065 104.934 13.937 104.816 14.0482C104.7 14.1572 104.563 14.2423 104.404 14.3036C104.247 14.3649 104.076 14.3955 103.889 14.3955ZM103.886 13.9257C103.993 13.9257 104.09 13.9075 104.179 13.8712C104.27 13.8349 104.349 13.7827 104.417 13.7146C104.485 13.6465 104.538 13.5659 104.574 13.4728C104.612 13.3798 104.632 13.2765 104.632 13.163C104.632 13.0495 104.612 12.9462 104.574 12.8531C104.538 12.7601 104.485 12.6795 104.417 12.6114C104.351 12.5433 104.273 12.4911 104.182 12.4548C104.092 12.4185 103.993 12.4003 103.886 12.4003C103.779 12.4003 103.681 12.4185 103.59 12.4548C103.501 12.4911 103.423 12.5433 103.355 12.6114C103.287 12.6795 103.233 12.7601 103.195 12.8531C103.159 12.9462 103.14 13.0495 103.14 13.163C103.14 13.2742 103.159 13.3775 103.195 13.4728C103.233 13.5659 103.286 13.6465 103.352 13.7146C103.42 13.7827 103.499 13.8349 103.59 13.8712C103.681 13.9075 103.779 13.9257 103.886 13.9257Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M100.773 14.2049C100.465 14.2049 100.202 14.164 99.9867 14.0823C99.7734 14.0006 99.6111 13.8826 99.4998 13.7282C99.3886 13.5716 99.333 13.3809 99.333 13.1562C99.333 12.9315 99.3886 12.7419 99.4998 12.5876C99.6111 12.4309 99.7734 12.3118 99.9867 12.2301C100.202 12.1483 100.465 12.1075 100.773 12.1075C100.778 12.1075 100.79 12.1075 100.811 12.1075C100.833 12.1075 100.855 12.1075 100.875 12.1075C100.898 12.1075 100.911 12.1075 100.913 12.1075C101.219 12.1075 101.478 12.1483 101.689 12.2301C101.903 12.3118 102.064 12.4309 102.173 12.5876C102.282 12.7442 102.336 12.9337 102.336 13.1562C102.336 13.3764 102.282 13.5659 102.173 13.7248C102.066 13.8814 101.908 14.0006 101.699 14.0823C101.493 14.164 101.24 14.2049 100.94 14.2049C100.933 14.2049 100.917 14.2049 100.892 14.2049C100.867 14.2049 100.842 14.2049 100.818 14.2049C100.795 14.2049 100.78 14.2049 100.773 14.2049ZM100.824 13.7793C100.831 13.7793 100.84 13.7793 100.852 13.7793C100.863 13.7793 100.871 13.7793 100.875 13.7793C101.084 13.7793 101.257 13.7566 101.393 13.7112C101.531 13.6635 101.635 13.5943 101.703 13.5035C101.771 13.4104 101.805 13.2935 101.805 13.1528C101.805 13.012 101.77 12.8963 101.699 12.8055C101.629 12.7147 101.526 12.6477 101.39 12.6046C101.256 12.5592 101.087 12.5365 100.882 12.5365C100.878 12.5365 100.869 12.5365 100.855 12.5365C100.844 12.5365 100.833 12.5365 100.824 12.5365C100.609 12.5365 100.431 12.5581 100.29 12.6012C100.149 12.6443 100.043 12.7124 99.9731 12.8055C99.9028 12.8963 99.8676 13.0132 99.8676 13.1562C99.8676 13.2992 99.905 13.4172 99.9799 13.5103C100.055 13.6011 100.163 13.6692 100.303 13.7146C100.446 13.7577 100.62 13.7793 100.824 13.7793ZM100.583 14.4602V11.8691H101.09V14.4602H100.583Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M97.8931 14.3546V12.2947L98.0191 12.4206H97.1338V11.9712H99.2005V12.4206H98.3153L98.4379 12.2947V14.3546H97.8931Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M94.5098 14.3546L95.5721 11.9712H96.1169L97.1826 14.3546H96.6038L95.7321 12.2504H95.95L95.075 14.3546H94.5098ZM95.0409 13.8439L95.1873 13.4251H96.4131L96.5629 13.8439H95.0409Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M92.0829 14.3921C92.0421 14.3921 91.9989 14.3886 91.9536 14.3818C91.9104 14.375 91.8628 14.3659 91.8105 14.3546L91.8446 13.8881C91.8764 13.8972 91.9093 13.9018 91.9433 13.9018C92.0364 13.9018 92.109 13.8643 92.1612 13.7894C92.2135 13.7122 92.2509 13.6021 92.2736 13.4591C92.2963 13.3161 92.3111 13.1425 92.3179 12.9382L92.3519 11.9712H94.1837V14.3546H93.639V12.2947L93.7649 12.4206H92.7128L92.8252 12.2878L92.8048 12.9177C92.798 13.1515 92.7821 13.3592 92.7571 13.5408C92.7321 13.7224 92.6935 13.8768 92.6413 14.0039C92.5891 14.131 92.5176 14.2275 92.4268 14.2933C92.336 14.3591 92.2214 14.3921 92.0829 14.3921Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M89.3125 14.3546V11.9712H91.4848V14.3546H90.9366V12.2947L91.0626 12.4206H89.7347L89.8607 12.2947V14.3546H89.3125Z", fill: "black" }), /* @__PURE__ */ N("path", { d: "M71.311 2.79701C71.311 1.80455 72.1156 1 73.108 1H83.8901C84.8826 1 85.6871 1.80455 85.6871 2.79701V13.5791C85.6871 14.5715 84.8826 15.3761 83.8901 15.3761H73.108C72.1156 15.3761 71.311 14.5715 71.311 13.5791V2.79701Z", fill: "#58AF1D" }), /* @__PURE__ */ N("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M78.8396 3.28398C78.694 3.4101 78.5769 3.56569 78.4961 3.74037C78.4088 3.55166 78.2836 3.38279 78.1283 3.24424C77.8004 2.9537 77.3743 2.79886 76.9363 2.81115C76.4958 2.82054 76.0769 3.00378 75.771 3.32088C75.465 3.63798 75.2969 4.06321 75.3033 4.50379C75.2885 4.69227 75.3126 4.88167 75.374 5.06026L75.3636 5.05619C75.1636 4.97877 74.9493 4.94487 74.7351 4.95675C74.3026 4.98545 73.8962 5.17378 73.5948 5.4852C73.283 5.798 73.1079 6.22164 73.1079 6.66329C73.1079 7.10494 73.283 7.52858 73.5948 7.84138C73.7226 7.99151 73.8812 8.11242 74.0597 8.19602C73.8679 8.2828 73.6961 8.40824 73.555 8.56453C73.2682 8.89464 73.1139 9.31931 73.1219 9.75653C73.123 9.97568 73.1672 10.1925 73.252 10.3945C73.3368 10.5966 73.4606 10.78 73.6163 10.9342C73.772 11.0884 73.9566 11.2105 74.1594 11.2934C74.3623 11.3763 74.5795 11.4184 74.7987 11.4174C75.0022 11.4323 75.2059 11.4009 75.3966 11.3291C75.3175 11.5256 75.2801 11.7382 75.2874 11.9498C75.3143 12.3819 75.5013 12.7885 75.8119 13.0902C75.9668 13.2451 76.1508 13.3681 76.3533 13.4519C76.5558 13.5358 76.7728 13.579 76.992 13.579C77.2111 13.579 77.4281 13.5358 77.6306 13.4519C77.8331 13.3681 78.0171 13.2451 78.172 13.0902C78.3121 12.9678 78.4257 12.8184 78.506 12.651C78.5933 12.8375 78.7175 13.0046 78.8714 13.1418C79.199 13.4327 79.6254 13.5876 80.0634 13.5749C80.5053 13.5728 80.9283 13.3955 81.2396 13.0819C81.551 12.7683 81.7253 12.344 81.7242 11.9021C81.741 11.7024 81.7132 11.5013 81.643 11.3137C81.8466 11.3946 82.0657 11.43 82.2845 11.4174C82.7096 11.3808 83.1067 11.1901 83.401 10.881C83.7128 10.5682 83.8878 10.1445 83.8878 9.70289C83.8878 9.26124 83.7128 8.8376 83.401 8.5248C83.2741 8.38034 83.1187 8.26384 82.9446 8.18255C83.1384 8.09556 83.3115 7.96846 83.4526 7.8096C83.7422 7.48087 83.8981 7.0556 83.8897 6.6176C83.8855 6.1774 83.7079 5.75659 83.3955 5.44643C83.0831 5.13626 82.6611 4.96175 82.2209 4.96072C82.0177 4.94556 81.8141 4.97667 81.6236 5.04828L81.6239 5.04763C81.7005 4.84916 81.7347 4.63682 81.7242 4.42432C81.6959 3.99174 81.5075 3.58522 81.1958 3.28398C80.883 2.97219 80.4593 2.79712 80.0177 2.79712C79.576 2.79712 79.1524 2.97219 78.8396 3.28398ZM80.0236 3.1608C79.8513 3.16259 79.6811 3.21453 79.5228 3.28275C79.3646 3.35096 79.2214 3.44998 79.1018 3.57403C78.9861 3.67115 78.8936 3.79292 78.8311 3.93042C78.7685 4.06791 78.7375 4.21766 78.7403 4.36869V7.59106L81.017 5.31435C81.1324 5.19952 81.2222 5.06154 81.2804 4.9095C81.3386 4.75746 81.3639 4.59481 81.3547 4.43227C81.331 4.09291 81.1824 3.77439 80.9375 3.53827C80.8177 3.41805 80.6752 3.32279 80.5184 3.258C80.3615 3.1932 80.1934 3.16017 80.0236 3.1608ZM75.7364 3.98477C75.8012 3.82644 75.8971 3.68271 76.0185 3.56211C76.1386 3.44087 76.2816 3.34472 76.4391 3.27924C76.5967 3.21375 76.7657 3.18025 76.9363 3.18067C77.2717 3.17937 77.5963 3.29931 77.8502 3.5184C77.9746 3.62592 78.0744 3.75889 78.143 3.90833C78.2115 4.05777 78.2472 4.22018 78.2475 4.38459V7.60298L75.943 5.30243C75.8353 5.19677 75.7524 5.06857 75.7002 4.92705C75.648 4.78552 75.6278 4.63419 75.641 4.48392C75.6391 4.31284 75.6715 4.14311 75.7364 3.98477ZM73.4716 6.6772C73.4732 6.84896 73.5092 7.01865 73.5775 7.17628C73.6457 7.33391 73.7448 7.47629 73.8689 7.59504C73.9659 7.71124 74.0875 7.80436 74.225 7.86759C74.3624 7.93083 74.5123 7.9626 74.6636 7.96058H77.9217L75.6251 5.68387C75.5116 5.56763 75.3745 5.47701 75.223 5.41808C75.0716 5.35914 74.9093 5.33326 74.747 5.34216C74.4058 5.3663 74.0858 5.51641 73.8491 5.76333C73.6073 6.00606 73.4716 6.33465 73.4716 6.6772ZM74.2939 10.9696C74.1356 10.9014 73.9925 10.8024 73.8729 10.6783C73.6371 10.4427 73.5006 10.1256 73.4915 9.79229C73.4847 9.45048 73.6067 9.11862 73.8332 8.86253C73.9401 8.73846 74.0724 8.63878 74.2211 8.57023C74.3699 8.50168 74.5316 8.46586 74.6954 8.4652H77.9138L75.6132 10.7697C75.5079 10.8781 75.3799 10.9618 75.2383 11.0147C75.0968 11.0676 74.9453 11.0884 74.7947 11.0757C74.6224 11.0739 74.4521 11.0378 74.2939 10.9696ZM77.4888 13.1192C77.3306 13.1874 77.1603 13.2235 76.988 13.2252C76.816 13.2279 76.6452 13.1962 76.4855 13.132C76.3259 13.0679 76.1806 12.9726 76.0582 12.8518C75.8188 12.6122 75.6772 12.2921 75.6609 11.9538C75.6517 11.7912 75.677 11.6286 75.7352 11.4765C75.7934 11.3245 75.8832 11.1865 75.9986 11.0717L78.2714 8.79498V12.0332C78.2733 12.1842 78.2419 12.3336 78.1794 12.471C78.1169 12.6084 78.0248 12.7302 77.9098 12.8279C77.7902 12.952 77.6471 13.051 77.4888 13.1192ZM82.7235 5.40527C82.8811 5.47346 83.0235 5.57221 83.1427 5.69579C83.379 5.92532 83.5104 6.24867 83.5241 6.57787C83.5318 6.92032 83.4113 7.2533 83.1864 7.5116C83.0788 7.63488 82.9464 7.73401 82.7978 7.80249C82.6492 7.87097 82.4878 7.90724 82.3242 7.90893H79.1058L81.4063 5.6044C81.512 5.49647 81.64 5.41311 81.7815 5.36024C81.923 5.30736 82.0743 5.28627 82.2248 5.29845C82.3965 5.30076 82.566 5.33707 82.7235 5.40527ZM83.5361 9.7009C83.5342 9.52918 83.4981 9.35955 83.4299 9.20195C83.3616 9.04435 83.2627 8.90194 83.1387 8.78306C83.0413 8.6675 82.9195 8.57484 82.7822 8.51166C82.6448 8.44848 82.4952 8.41634 82.3441 8.41752H79.0859L81.3627 10.6903C81.4773 10.8062 81.6151 10.8966 81.7672 10.9554C81.9192 11.0143 82.0819 11.0404 82.2447 11.032C82.5913 11.0159 82.919 10.8697 83.1626 10.6227C83.2821 10.5026 83.3766 10.36 83.4407 10.2031C83.5048 10.0463 83.5372 9.87829 83.5361 9.70885V9.7009ZM81.2817 12.4035C81.2134 12.5619 81.1139 12.7049 80.9891 12.8239C80.7596 13.0689 80.4425 13.2132 80.1071 13.2252C79.766 13.2315 79.4348 13.1112 79.1773 12.8875C79.0542 12.7798 78.9552 12.6473 78.8868 12.4987C78.8183 12.3502 78.7819 12.1889 78.78 12.0253V8.8069L81.0845 11.1075C81.1898 11.2098 81.2715 11.334 81.3236 11.4713C81.3758 11.6086 81.3973 11.7557 81.3865 11.9021C81.3856 12.0746 81.3499 12.2451 81.2817 12.4035Z", fill: "white" })), T2 = re(S2), nr = (t = !1, e) => {
  const { onOpen: n, onClose: r } = {}, [a, i] = j(t), o = te(() => {
    i((l) => l || (n == null || n(), !0));
  }, [n]), d = te(() => {
    i((l) => l && (r == null || r(), !1));
  }, [r]), s = te(() => {
    a ? d() : o();
  }, [d, o, a]);
  return [a, { open: o, close: d, toggle: s }];
}, k2 = [
  A.SCHEDULE,
  A.SCHEDULE_PERFORMER,
  A.SCHEDULE_DATE,
  A.SCHEDULE_TIME
], O2 = (t, e) => {
  switch (e.type) {
    case "SET_FIELDS":
      return e.payload;
    case "UPDATE_FIELD":
      return t.map((n) => n.id === e.id ? e.changeCb(n) : n);
    case "CLEAR_FORM":
      return t.map(
        (n) => k2.includes(n.type) ? n : { ...n, value: null }
      );
    default:
      return t;
  }
}, I2 = () => {
  const [t, e] = G1(O2, []), n = (d) => t.find((s) => s.id === d), r = (d) => t.find((s) => s.type === d), a = (d, s) => {
    e({ type: "UPDATE_FIELD", id: d, changeCb: s });
  }, i = (d) => {
    e({
      type: "SET_FIELDS",
      payload: typeof d == "function" ? d(t) : d
    });
  }, o = te(() => {
    e({ type: "CLEAR_FORM" });
  }, []);
  return {
    fieldsModels: t,
    handleClearForm: o,
    getFieldModelById: n,
    getFieldModelByType: r,
    setFieldModelById: a,
    setFieldsModels: i
  };
}, A2 = (t) => {
  const e = sr(null), [n, r] = j(!1);
  return ee(() => {
    const a = e.current;
    if (!a || n) return;
    const i = new IntersectionObserver(
      (o) => {
        o.forEach((d) => {
          d.isIntersecting && !n && (t(), r(!0), i.disconnect());
        });
      },
      { threshold: 0.1 }
    );
    return i.observe(a), () => {
      i && i.disconnect();
    };
  }, [t, n]), e;
}, F2 = (t) => {
  const e = sr(null), n = (r) => {
    e.current && !e.current.contains(r.target) && t();
  };
  return ee(() => (document.addEventListener("mousedown", n), () => {
    document.removeEventListener("mousedown", n);
  }), []), e;
}, R2 = ({
  form: t,
  multiform: e
}) => {
  const [n, r] = j(!1);
  return ee(() => {
    if (!t || !t.design) return;
    const a = t.code, i = `${I}-style-client-design-${a}`, o = `${I}-builder-mount-container-${a}`;
    let d = document.getElementById(i);
    if (d) {
      r(!0);
      return;
    }
    d = document.createElement("style"), d.setAttribute("id", i), document.head.appendChild(d);
    const s = `
      ${e ? `.${o}` : ":root"} {
        --${I}-form-layout-border: ${Qe.getBorderRadiusValue(t.design.formLayout.border)};
        --${I}-form-layout-max-width: ${Qe.getMaxWidthValue({ maxWidth: t.design.formLayout.maxWidth, maxWidthEnabled: t.design.formLayout.maxWidthEnabled })};
        --${I}-form-layout-max-height: ${Qe.getMaxHeightValue({ maxHeight: t.design.formLayout.maxHeight, maxHeightEnabled: t.design.formLayout.maxHeightEnabled })};
        --${I}-form-layout-background-color: ${t.design.formLayout.backgroundColor};

        --${I}-header-font-size: ${J1.getFontSizeValue(t.design.header.fontSize)};
        --${I}-header-text-color: ${t.design.header.textColor};
        --${I}-header-orientation: ${t.design.header.orientation};

        --${I}-field-background-color: ${t.design.fields.backgroundColor};
        --${I}-field-label-color: ${t.design.fields.labelColor};
        --${I}-field-label-font-size: ${rn.getLabelFontSizeValue(t.design.fields.labelFontSize)};
        --${I}-field-field-color: ${t.design.fields.fieldColor};
        --${I}-field-field-font-size: ${rn.getFieldFontSizeValue(t.design.fields.fieldFontSize)};
        
        --${I}-form-button-background-color: ${t.design.formButtonDesign.backgroundColor};
        --${I}-form-button-text-color: ${t.design.formButtonDesign.textColor};
        --${I}-form-button-border: ${K1.getBorderRadiusValue(t.design.formButtonDesign.border)};

        --${I}-client-button-background-color: ${t.design.clientButtonDesign.backgroundColor};
        --${I}-client-button-text-color: ${t.design.clientButtonDesign.textColor};
        --${I}-client-button-border: ${X1.getBorderRadiusValue(t.design.clientButtonDesign.border)};

        --${I}-modal-overlay-background-color: ${t.design.modalOverlayDesign.enabled ? yi.getBackgroundColorValue({ backgroundColor: t.design.modalOverlayDesign.backgroundColor, opacity: t.design.modalOverlayDesign.opacity }) : "transparent"};

        /* injected custom CSS rules */
        ${t.design.formCustomCSS.enabled ? t.design.formCustomCSS.customCss : ""}
      }
    `;
    return d && (d.innerHTML = s), setTimeout(() => {
      r(!0);
    }), () => {
      r(!1), d && document.head.removeChild(d);
    };
  }, [t, e]), Ge(() => ({ ready: n }), [n]);
}, L2 = ({
  code: t,
  fieldsModels: e,
  setFieldsModels: n,
  isLoadSpotsQueued: r,
  isLoadDatesQueued: a,
  setFieldModelById: i,
  getFieldModelByType: o,
  setIsLoadSpotsQueued: d,
  setIsLoadDatesQueued: s,
  isLoadPerformersQueued: l,
  setIsLoadPerformersQueued: c,
  areScheduleFieldsInitialized: u,
  setAreScheduleFieldsInitialized: $
}) => {
  ee(() => {
    if (u) return;
    const p = e.find((g) => g.type === A.SCHEDULE);
    if (e.length && !p && $(!0), !p) return;
    n((g) => (p.value = p.settings.options[0].id, g.map(
      (L) => L.siteFormFieldId === p.id ? p : L
    ))), c(!0);
    const C = e.find((g) => g.type === A.SCHEDULE_TIME);
    e.length && !C && $(!0), C && (n((g) => (C.value = null, C.settings = null, C.disabled = !0, g.map((L) => L.siteFormFieldId === C.id ? C : L))), $(!0));
  }, [
    u,
    e,
    n,
    c,
    $
  ]);
  const h = te(async () => {
    const p = o(A.SCHEDULE_DATE), C = o(A.SCHEDULE_TIME);
    if (!(!p || !C || !p.value)) {
      i(C.id, (g) => ({
        ...g,
        value: null,
        settings: null,
        isLoading: !0,
        disabled: !1
      }));
      try {
        const g = await nt.getSiteFormField({
          code: t,
          fieldId: C.id,
          data: tt.fromFieldsModels({ fields: e, analytics: [] })
        });
        i(C.id, (L) => ({
          ...L,
          settings: g.settings ?? null
        }));
      } catch (g) {
        console.log(`${I}: Failed to load spots for schedule`, g);
      } finally {
        i(C.id, (g) => ({
          ...g,
          isLoading: !1
        }));
      }
    }
  }, [t, e, o, i]);
  ee(() => {
    r && (h(), d(!1));
  }, [r, d, h]);
  const v = te(async () => {
    const p = o(A.SCHEDULE_PERFORMER), C = o(A.SCHEDULE_DATE);
    if (!(!p || !C || !p.value)) {
      i(C.id, (g) => ({
        ...g,
        value: null,
        settings: null,
        isLoading: !0,
        disabled: !1
      }));
      try {
        const g = await nt.getSiteFormField({
          code: t,
          fieldId: C.id,
          data: tt.fromFieldsModels({ fields: e, analytics: [] })
        });
        i(C.id, (L) => ({
          ...L,
          settings: g.settings ?? null
        }));
      } catch (g) {
        console.log(`${I}: Failed to load dates for schedule`, g);
      } finally {
        i(C.id, (g) => ({
          ...g,
          isLoading: !1
        }));
      }
    }
  }, [t, e, o, i]);
  ee(() => {
    a && (v(), s(!1));
  }, [a, s, v]);
  const w = te(async () => {
    const p = o(A.SCHEDULE), C = o(A.SCHEDULE_PERFORMER);
    if (!(!p || !C || !p.value)) {
      i(C.id, (g) => ({
        ...g,
        value: null,
        settings: null,
        isLoading: !0,
        disabled: !1
      }));
      try {
        const g = await nt.getSiteFormField({
          code: t,
          fieldId: C.id,
          data: tt.fromFieldsModels({ fields: e, analytics: [] })
        });
        i(C.id, (L) => {
          var H, X;
          return {
            ...L,
            value: ((X = (H = g.settings) == null ? void 0 : H.options) == null ? void 0 : X[0].id) ?? null,
            settings: g.settings ?? null
          };
        }), s(!0);
      } catch (g) {
        console.log(`${I}: Failed to load performer field options`, g);
      } finally {
        i(C.id, (g) => ({
          ...g,
          isLoading: !1
        }));
      }
    }
  }, [t, e, s, o, i]);
  ee(() => {
    l && (w(), c(!1));
  }, [l, c, w]);
}, G = [];
for (let t = 0; t < 256; ++t)
  G.push((t + 256).toString(16).slice(1));
function M2(t, e = 0) {
  return (G[t[e + 0]] + G[t[e + 1]] + G[t[e + 2]] + G[t[e + 3]] + "-" + G[t[e + 4]] + G[t[e + 5]] + "-" + G[t[e + 6]] + G[t[e + 7]] + "-" + G[t[e + 8]] + G[t[e + 9]] + "-" + G[t[e + 10]] + G[t[e + 11]] + G[t[e + 12]] + G[t[e + 13]] + G[t[e + 14]] + G[t[e + 15]]).toLowerCase();
}
let Fn;
const D2 = new Uint8Array(16);
function U2() {
  if (!Fn) {
    if (typeof crypto > "u" || !crypto.getRandomValues)
      throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    Fn = crypto.getRandomValues.bind(crypto);
  }
  return Fn(D2);
}
const H2 = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto), S1 = { randomUUID: H2 };
function V2(t, e, n) {
  var a;
  if (S1.randomUUID && !t)
    return S1.randomUUID();
  t = t || {};
  const r = t.random ?? ((a = t.rng) == null ? void 0 : a.call(t)) ?? U2();
  if (r.length < 16)
    throw new Error("Random bytes length must be >= 16");
  return r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, M2(r);
}
const T1 = 50 * 1024 * 1024, j2 = () => {
  const t = _i(), e = Ge(() => [], []), [n, r] = j([]), [a, i] = j(!1), [o, d] = j(null), s = te(
    async (u) => {
      const $ = new FormData();
      u.forEach((v) => {
        $.append(v.key, v.file, encodeURIComponent(v.file.name));
      });
      const h = await nt.uploadFiles($, t.code);
      r((v) => [...v, ...h]);
    },
    [t.code]
  ), l = te(
    async (u) => {
      var $;
      d(null);
      try {
        i(!0);
        const h = Array.prototype.slice.call(($ = u.target) == null ? void 0 : $.files), v = h.filter((p) => p.size > T1), w = h.filter((p) => p.size <= T1);
        if (v.length > 0 && d(
          v.map((p) => `File "${p.name}" size exceeds the maximum allowed`)
        ), w.length <= 0)
          return;
        e.splice(
          0,
          e.length,
          ...w.map((p) => ({ key: V2(), file: p }))
        ), await s(e);
      } catch (h) {
        console.error("Error while uploading files", h);
      } finally {
        i(!1);
      }
    },
    [e, s]
  ), c = te(() => {
    r([]), d(null);
  }, []);
  return {
    uploadedFiles: n,
    areFilesLoading: a,
    errorMessages: o,
    handleFileEvent: l,
    resetUploadedFiles: c
  };
}, Z2 = "_root_rwtbn_1", B2 = "_checked_rwtbn_16", z2 = "_invalid_rwtbn_23", G2 = "_input_rwtbn_27", Gt = {
  root: Z2,
  checked: B2,
  invalid: z2,
  input: G2
}, W2 = (t) => {
  const { checked: e, invalid: n, onChange: r } = t, a = (i) => r(i.currentTarget.checked);
  return /* @__PURE__ */ f(
    "div",
    {
      className: P(
        T({ componentName: "Checkbox", blockName: "Root" }),
        Gt.root,
        { [Gt.checked]: e },
        { [Gt.invalid]: n && !e }
      ),
      children: [
        e && /* @__PURE__ */ f(m2, {}),
        /* @__PURE__ */ f(
          "input",
          {
            type: "checkbox",
            checked: e,
            "aria-invalid": n,
            className: Gt.input,
            [At]: n || void 0,
            onChange: a
          }
        )
      ]
    }
  );
}, q2 = "_root_5cvnz_1", Y2 = "_content_5cvnz_11", K2 = "_text_5cvnz_22", X2 = "_link_5cvnz_40", Wt = {
  root: q2,
  content: Y2,
  text: K2,
  link: X2
}, J2 = (t) => {
  const { isConsent: e, consent: n, invalid: r, setIsConsent: a } = t;
  return n.isEnabled ? /* @__PURE__ */ f(
    "div",
    {
      className: P(
        T({ componentName: "ConsentBlock", blockName: "Root" }),
        Wt.root
      ),
      children: [
        /* @__PURE__ */ f(W2, { checked: e, invalid: r, onChange: a }),
        /* @__PURE__ */ f(
          "div",
          {
            className: P(
              T({ componentName: "ConsentBlock", blockName: "Content" }),
              Wt.content
            ),
            children: [
              /* @__PURE__ */ f(
                "span",
                {
                  className: P(
                    T({ componentName: "ConsentBlock", blockName: "Text" }),
                    Wt.text
                  ),
                  children: n.text
                }
              ),
              n.linkUrl && n.linkText && /* @__PURE__ */ f(
                "a",
                {
                  href: n.linkUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: P(
                    T({ componentName: "ConsentBlock", blockName: "PoweredByLink" }),
                    Wt.link
                  ),
                  children: n.linkText
                }
              )
            ]
          }
        )
      ]
    }
  ) : null;
}, Q2 = "_root_1f7k2_1", e3 = "_required_1f7k2_14", k1 = {
  root: Q2,
  required: e3
}, Dt = (t) => {
  const { text: e, fieldRequired: n, className: r, htmlFor: a, ...i } = t;
  return /* @__PURE__ */ f(
    "label",
    {
      ...i,
      htmlFor: a,
      className: P(
        T({
          blockName: "FormItemLabel",
          componentName: "Root"
        }),
        k1.root,
        r
      ),
      children: [
        e,
        " ",
        n && /* @__PURE__ */ f(
          "span",
          {
            className: P(
              T({ blockName: "FormItemLabel", componentName: "Required" }),
              k1.required
            ),
            children: "*"
          }
        )
      ]
    }
  );
}, t3 = "_root_197rv_1", n3 = "_placeholder_197rv_100", qe = {
  root: t3,
  "input-wrapper": "_input-wrapper_197rv_11",
  "picker-button": "_picker-button_197rv_79",
  "rounded-dashed-frame": "_rounded-dashed-frame_197rv_91",
  placeholder: n3,
  "clear-button": "_clear-button_197rv_112"
}, r3 = (t) => {
  const {
    value: e,
    required: n,
    labelEnabled: r,
    invalid: a,
    fieldLabel: i,
    fieldName: o,
    placeholder: d,
    placeholderEnabled: s,
    onChange: l
  } = t, c = Rt(), { uploadedFiles: u, handleFileEvent: $, resetUploadedFiles: h } = j2(), v = Ge(() => {
    if (u.length > 0) return u.map((C) => C.fileName).join(", ");
    if (s && d) return d;
    const w = {
      en: "Choose files...",
      es: "Seleccionar archivos...",
      fr: "Choisir des fichiers...",
      pl: "Wybierz pliki...",
      ru: "Выберите файлы..."
    }, p = navigator.language;
    return w[p] || w[p.split("-")[0]] || w.en;
  }, [d, u]);
  return ee(() => {
    l(u.map((w) => w.id));
  }, [u]), ee(() => {
    e || h();
  }, [e]), /* @__PURE__ */ f(
    "div",
    {
      className: P(
        T({
          componentName: "FileField",
          blockName: "Root"
        }),
        qe.root
      ),
      children: [
        r && i && /* @__PURE__ */ f(Dt, { fieldRequired: n, text: i, htmlFor: c }),
        /* @__PURE__ */ f(
          "div",
          {
            className: P(
              T({
                componentName: "FileField",
                blockName: "Input"
              }),
              qe["input-wrapper"]
            ),
            children: [
              /* @__PURE__ */ f("div", { className: qe["picker-button"], children: [
                /* @__PURE__ */ f("div", { className: qe["rounded-dashed-frame"], children: /* @__PURE__ */ f(y2, {}) }),
                /* @__PURE__ */ f(_2, {})
              ] }),
              /* @__PURE__ */ f("div", { className: qe.placeholder, children: v }),
              u.length > 0 && /* @__PURE__ */ f("div", { className: qe["clear-button"], onClick: h, children: /* @__PURE__ */ f(La, {}) }),
              /* @__PURE__ */ f(
                "input",
                {
                  id: c,
                  multiple: !0,
                  type: "file",
                  name: o,
                  "aria-invalid": a,
                  placeholder: d,
                  [At]: a || void 0,
                  onInput: $
                }
              )
            ]
          }
        )
      ]
    }
  );
}, a3 = "_root_1iz7q_1", i3 = {
  root: a3
}, Da = () => /* @__PURE__ */ f(
  "div",
  {
    className: P(
      i3.root,
      T({ componentName: "MiniLoader", blockName: "Root" })
    ),
    children: [
      /* @__PURE__ */ f("div", {}),
      /* @__PURE__ */ f("div", {}),
      /* @__PURE__ */ f("div", {}),
      /* @__PURE__ */ f("div", {})
    ]
  }
), o3 = "_root_487ua_1", d3 = "_content_487ua_11", s3 = "_box_487ua_16", l3 = "_invalid_487ua_40", u3 = "_disabled_487ua_46", c3 = "_value_487ua_50", f3 = "_placeholder_487ua_56", h3 = "_icon_487ua_73", $3 = "_dropdown_487ua_102", Q = {
  root: o3,
  content: d3,
  box: s3,
  invalid: l3,
  disabled: u3,
  value: c3,
  placeholder: f3,
  icon: h3,
  "dropdown-wrapper": "_dropdown-wrapper_487ua_102",
  "fit-content": "_fit-content_487ua_115",
  dropdown: $3
}, Cn = (t) => {
  const {
    children: e,
    valueText: n,
    placeholderEnabled: r,
    placeholder: a,
    labelEnabled: i,
    fieldLabel: o,
    required: d,
    disabled: s,
    invalid: l,
    fitContent: c,
    Icon: u,
    opened: $,
    setOpened: h
  } = t, [v, w] = j(!1), p = $ === void 0 ? v : $, C = h === void 0 ? w : h, g = Rt(), L = () => {
    C(!p);
  }, H = F2(() => C(!1));
  return /* @__PURE__ */ f(
    "div",
    {
      className: P(
        T({
          componentName: "DropdownField",
          blockName: "Root"
        }),
        Q.root,
        { [Q["transparent-placeholder"]]: !r }
      ),
      children: [
        i && o && /* @__PURE__ */ f(Dt, { fieldRequired: d, text: o, htmlFor: g }),
        /* @__PURE__ */ f(
          "div",
          {
            ref: H,
            className: P(
              T({
                componentName: "DropdownField",
                blockName: "Content"
              }),
              Q.content
            ),
            children: [
              /* @__PURE__ */ f(
                "div",
                {
                  title: n,
                  className: P(
                    T({
                      componentName: "DropdownField",
                      blockName: "Box"
                    }),
                    Q.box,
                    { [Q.disabled]: s },
                    { [Q.invalid]: l }
                  ),
                  onClick: L,
                  tabIndex: 0,
                  children: [
                    n ? /* @__PURE__ */ f(
                      "span",
                      {
                        className: P(
                          T({
                            componentName: "DropdownField",
                            blockName: "Value"
                          }),
                          Q.value
                        ),
                        children: n
                      }
                    ) : r ? /* @__PURE__ */ f(
                      "span",
                      {
                        className: P(
                          T({
                            componentName: "DropdownField",
                            blockName: "Placeholder"
                          }),
                          Q.placeholder
                        ),
                        children: a
                      }
                    ) : "",
                    /* @__PURE__ */ f(
                      "div",
                      {
                        className: P(
                          T({
                            componentName: "DropdownField",
                            blockName: "Icon"
                          }),
                          Q.icon
                        ),
                        children: u
                      }
                    )
                  ]
                }
              ),
              p && /* @__PURE__ */ f(
                "div",
                {
                  className: P(
                    T({
                      componentName: "DropdownField",
                      blockName: "DropdownWrapper"
                    }),
                    Q["dropdown-wrapper"],
                    { [Q["fit-content"]]: c }
                  ),
                  children: /* @__PURE__ */ f(
                    "div",
                    {
                      class: P(
                        T({
                          componentName: "DropdownField",
                          blockName: "Dropdown"
                        }),
                        Q.dropdown,
                        { [Q["fit-content"]]: c }
                      ),
                      children: e
                    }
                  )
                }
              )
            ]
          }
        )
      ]
    }
  );
}, m3 = "_option_1gzfr_1", p3 = "_active_1gzfr_18", O1 = {
  option: m3,
  active: p3
}, en = (t) => {
  var c;
  const { value: e, options: n, isLoading: r, disabled: a, onChange: i } = t, [o, d] = j(!1), s = (u) => {
    i(u), d(!1);
  }, l = ((c = n.find((u) => u.id === e)) == null ? void 0 : c.label) ?? void 0;
  return /* @__PURE__ */ f(
    Cn,
    {
      valueText: l,
      Icon: r ? /* @__PURE__ */ f(Da, {}) : /* @__PURE__ */ f(Ra, {}),
      ...t,
      opened: o,
      setOpened: d,
      disabled: a || n.length === 0,
      children: n.map((u) => /* @__PURE__ */ f(
        "div",
        {
          tabindex: u.id,
          class: P(
            T({
              componentName: "SelectField",
              blockName: "Option"
            }),
            O1.option,
            { [O1.active]: e === u.id }
          ),
          onClick: () => s(u.id),
          children: [
            e === u.id && /* @__PURE__ */ f(Ma, {}),
            u.label
          ]
        },
        u.id
      ))
    }
  );
}, _3 = (t) => {
  var c;
  const { value: e, spots: n, isLoading: r, onChange: a, ...i } = t, o = navigator.language, d = Ge(
    () => n.map((u, $) => ({
      id: $,
      label: `${new Date(u.from).toLocaleTimeString(o, { hour: "2-digit", minute: "2-digit" })} — ${new Date(u.to).toLocaleTimeString(o, { hour: "2-digit", minute: "2-digit" })}`,
      color: null,
      sortOrder: $,
      extra: u.from
    })),
    [n, o]
  ), s = ((c = d.find((u) => u.extra === e)) == null ? void 0 : c.id) ?? null, l = te(
    (u) => {
      var $;
      a((($ = d.find((h) => h.id === u)) == null ? void 0 : $.extra) ?? null);
    },
    [d, a]
  );
  return /* @__PURE__ */ f(
    en,
    {
      value: s,
      isLoading: r,
      options: d,
      onChange: l,
      ...i
    }
  );
}, g3 = "_root_qssql_1", v3 = "_header_qssql_11", y3 = "_prev_qssql_37", C3 = "_next_qssql_40", b3 = "_month_qssql_50", N3 = "_calendar_qssql_62", w3 = "_day_qssql_86", x3 = "_selectable_qssql_90", E3 = "_selected_qssql_90", P3 = "_disabled_qssql_97", ie = {
  root: g3,
  header: v3,
  "change-month-button": "_change-month-button_qssql_18",
  prev: y3,
  next: C3,
  month: b3,
  calendar: N3,
  day: w3,
  selectable: x3,
  selected: E3,
  disabled: P3
}, Ua = ({
  value: t,
  currentDate: e,
  onChange: n,
  setCurrentDate: r,
  onMonthChange: a,
  includeDate: i
}) => {
  const o = navigator.language, d = te(
    (u) => {
      r(($) => {
        const h = new Date($.getFullYear(), $.getMonth() + u, 1), v = new Date(h.getFullYear(), h.getMonth(), 1);
        v.setHours(0, 0, 0, 0);
        const w = v.toISOString(), p = new Date(h.getFullYear(), h.getMonth() + 1, 0);
        p.setHours(23, 59, 59, 999);
        const C = p.toISOString();
        return a == null || a({ min: w, max: C }), h;
      });
    },
    [r, a]
  ), l = (() => {
    const u = new Date(e.getFullYear(), e.getMonth(), 1), $ = new Date(e.getFullYear(), e.getMonth() + 1, 0), h = u.getDay(), v = $.getDate(), w = new Array(h).fill(null);
    for (let p = 1; p <= v; p++)
      w.push(new Date(e.getFullYear(), e.getMonth(), p));
    for (; w.length % 7 !== 0; )
      w.push(void 0);
    return w;
  })(), c = Array.from({ length: 7 }, (u, $) => new Date(2024, 0, $ + 1).toLocaleDateString(o, { weekday: "short" }));
  return /* @__PURE__ */ f("div", { className: ie.root, children: [
    /* @__PURE__ */ f("div", { className: ie.header, children: [
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: P(ie["change-month-button"], ie.prev),
          onClick: () => d(-1),
          children: /* @__PURE__ */ f(P1, {})
        }
      ),
      /* @__PURE__ */ f("p", { className: ie.month, children: e.toLocaleDateString(o, { month: "long", year: "numeric" }) }),
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          className: P(ie["change-month-button"], ie.next),
          onClick: () => d(1),
          children: /* @__PURE__ */ f(P1, {})
        }
      )
    ] }),
    /* @__PURE__ */ f("table", { className: ie.calendar, children: [
      /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ f("tr", { children: c.map((u) => /* @__PURE__ */ f("th", { children: u }, u)) }) }),
      /* @__PURE__ */ f("tbody", { children: Array.from({ length: l.length / 7 }).map((u, $) => /* @__PURE__ */ f("tr", { children: l.slice($ * 7 + 1, $ * 7 + 8).map((h, v) => /* @__PURE__ */ f(
        "td",
        {
          className: P(
            ie.day,
            h && i(h) ? ie.selectable : ie.disabled,
            h && t && h.toDateString() === t.toDateString() ? ie.selected : null
          ),
          onClick: () => h && i(h) && n(h),
          children: h ? h.getDate() : ""
        },
        v
      )) }, $)) })
    ] })
  ] });
}, S3 = (t) => {
  const { value: e, onChange: n } = t, r = /* @__PURE__ */ new Date(), [a, i] = j(
    new Date(r.getFullYear(), r.getMonth(), 1)
  ), o = e ? new Date(e) : void 0, d = (u) => {
    n(u.toISOString());
  }, s = te(() => !0, []), l = navigator.language, c = e ? new Date(e).toLocaleString(l, {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }) : void 0;
  return /* @__PURE__ */ f(Cn, { fitContent: !0, valueText: c, Icon: /* @__PURE__ */ f(h2, {}), ...t, children: /* @__PURE__ */ f(
    Ua,
    {
      value: o,
      currentDate: a,
      onChange: d,
      includeDate: s,
      setCurrentDate: i
    }
  ) });
}, T3 = "_root_15glu_1", k3 = {
  root: T3
}, O3 = () => /* @__PURE__ */ f(
  "hr",
  {
    className: P(
      T({
        componentName: "FieldDelimiter",
        blockName: "Root"
      }),
      k3.root
    )
  }
), I3 = "_option_1gzfr_1", A3 = "_active_1gzfr_18", I1 = {
  option: I3,
  active: A3
}, F3 = (t) => {
  const { value: e, options: n, onChange: r } = t, a = e ?? [], i = (d) => {
    a.includes(d) ? r(a.filter((s) => s !== d)) : r([...a, d]);
  }, o = a.map((d) => {
    var s;
    return (s = n.find((l) => l.id === d)) == null ? void 0 : s.label;
  }).join(", ");
  return /* @__PURE__ */ f(Cn, { valueText: o, Icon: /* @__PURE__ */ f(w2, {}), ...t, children: n.map((d) => /* @__PURE__ */ f(
    "div",
    {
      tabindex: d.id,
      class: P(
        T({
          componentName: "MultiselectField",
          blockName: "Option"
        }),
        I1.option,
        { [I1.active]: a.includes(d.id) }
      ),
      onClick: () => i(d.id),
      children: [
        a.includes(d.id) && /* @__PURE__ */ f(Ma, {}),
        d.label
      ]
    },
    d.id
  )) });
}, R3 = "_root_669js_1", L3 = "_input_669js_11", M3 = "_invalid_669js_29", qt = {
  root: R3,
  input: L3,
  invalid: M3,
  "transparent-placeholder": "_transparent-placeholder_669js_35"
}, D3 = (t) => {
  const {
    value: e,
    required: n,
    labelEnabled: r,
    placeholderEnabled: a,
    invalid: i,
    fieldLabel: o,
    fieldName: d,
    placeholder: s,
    onChange: l
  } = t, c = Rt(), u = ($) => {
    $.preventDefault();
    let { value: h } = $.target;
    h.startsWith("8") && (h = `+7${h.slice(1)}`), !h.startsWith("+") && h !== "" && (h = `+${h}`);
    const w = new dn().input(h), p = Od(h);
    if (p === "TOO_LONG" || p === "INVALID_LENGTH") {
      $.currentTarget.value = e;
      return;
    }
    l(w);
  };
  return /* @__PURE__ */ f(
    "div",
    {
      className: P(
        T({
          componentName: "TextInput",
          blockName: "Root"
        }),
        qt.root
      ),
      children: [
        r && o && /* @__PURE__ */ f(Dt, { fieldRequired: n, text: o, htmlFor: c }),
        /* @__PURE__ */ f(
          "input",
          {
            id: c,
            type: "tel",
            name: d,
            "aria-invalid": i,
            value: e,
            placeholder: s,
            className: P(
              T({
                componentName: "PhoneInput",
                blockName: "Input"
              }),
              [qt.input],
              {
                [qt.invalid]: i,
                [qt["transparent-placeholder"]]: !a
              }
            ),
            [At]: i || void 0,
            onInput: u
          }
        )
      ]
    }
  );
}, U3 = (t) => {
  const { value: e, availableDates: n, isLoading: r, onChange: a, onMonthChange: i } = t, o = /* @__PURE__ */ new Date(), [d, s] = j(
    new Date(o.getFullYear(), o.getMonth(), 1)
  ), l = e ? new Date(e) : void 0, c = (v) => {
    a(v.toISOString());
  }, u = (v) => {
    for (const w of n) {
      const p = new Date(w);
      if (p.getDate() === v.getDate() && p.getMonth() === v.getMonth() && p.getFullYear() === v.getFullYear())
        return !0;
    }
    return !1;
  }, $ = navigator.language, h = e ? new Date(e).toLocaleString($, {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }) : void 0;
  return /* @__PURE__ */ f(
    Cn,
    {
      fitContent: !0,
      valueText: h,
      Icon: r ? /* @__PURE__ */ f(Da, {}) : /* @__PURE__ */ f(Ra, {}),
      ...t,
      children: /* @__PURE__ */ f(
        Ua,
        {
          value: l,
          currentDate: d,
          onChange: c,
          includeDate: u,
          onMonthChange: i,
          setCurrentDate: s
        }
      )
    }
  );
}, H3 = "_root_zyz43_1", V3 = "_label_zyz43_12", j3 = "_slider_zyz43_16", Z3 = "_invalid_zyz43_37", st = {
  root: H3,
  label: V3,
  slider: j3,
  invalid: Z3,
  switch: "_switch_zyz43_41"
}, B3 = (t) => {
  const { value: e, required: n, placeholder: r, invalid: a, onChange: i } = t, o = Rt(), d = () => {
    i(!e);
  };
  return /* @__PURE__ */ f(
    "div",
    {
      className: P(
        T({
          componentName: "SwitchField",
          blockName: "Root"
        }),
        st.root
      ),
      children: [
        r && /* @__PURE__ */ f(
          Dt,
          {
            className: st.label,
            fieldRequired: n,
            text: r,
            htmlFor: o
          }
        ),
        /* @__PURE__ */ f(
          "label",
          {
            className: P(
              T({
                componentName: "SwitchField",
                blockName: "Switch"
              }),
              st.switch
            ),
            children: [
              /* @__PURE__ */ f("input", { id: o, type: "checkbox", checked: !!e, onChange: d }),
              /* @__PURE__ */ f(
                "span",
                {
                  className: P(
                    T({
                      componentName: "SwitchField",
                      blockName: "Slider"
                    }),
                    st.slider,
                    { [st.invalid]: a }
                  )
                }
              )
            ]
          }
        )
      ]
    }
  );
}, z3 = "_root_jsmwt_1", G3 = "_textarea_jsmwt_11", W3 = "_input_jsmwt_17", q3 = "_invalid_jsmwt_36", lt = {
  root: z3,
  textarea: G3,
  input: W3,
  invalid: q3,
  "transparent-placeholder": "_transparent-placeholder_jsmwt_45"
}, Y3 = (t) => {
  const {
    value: e,
    required: n,
    labelEnabled: r,
    placeholderEnabled: a,
    invalid: i,
    fieldLabel: o,
    fieldName: d,
    as: s = "input",
    type: l = "text",
    placeholder: c,
    onChange: u
  } = t, $ = Rt(), h = (w) => {
    const { value: p } = w.target;
    u(p);
  }, v = {
    id: $,
    type: l,
    value: e ?? "",
    placeholder: c,
    name: d,
    "aria-invalid": i,
    [At]: i || void 0,
    className: P(
      T({
        componentName: "TextInput",
        blockName: s === "textarea" ? "TextArea" : "Input"
      }),
      {
        [lt.input]: s === "input",
        [lt.textarea]: s === "textarea"
      },
      {
        [lt.invalid]: i,
        [lt["transparent-placeholder"]]: !a
      }
    )
  };
  return /* @__PURE__ */ f(
    "div",
    {
      className: P(
        T({
          componentName: "TextInput",
          blockName: "Root"
        }),
        lt.root
      ),
      children: [
        r && o && /* @__PURE__ */ f(Dt, { fieldRequired: n, text: o, htmlFor: $ }),
        s === "textarea" ? /* @__PURE__ */ f("textarea", { ...v, rows: 3, onChange: h }) : /* @__PURE__ */ f("input", { ...v, onChange: h })
      ]
    }
  );
}, K3 = (t) => {
  var d, s, l, c, u, $, h, v, w, p, C, g, L, H, X, $e, Ae;
  const {
    fieldModel: e,
    fieldLabelEnabled: n,
    fieldPlaceholderEnabled: r,
    handleChangeDateRange: a,
    handleChangeFieldModelValue: i
  } = t, o = {
    id: e.id,
    value: e.value ?? "",
    labelEnabled: n,
    required: e.isRequired ?? !1,
    fieldLabel: e.label ?? void 0,
    placeholderEnabled: r,
    placeholder: e.placeholder ?? void 0,
    invalid: !e.isValid,
    fieldName: ((s = (d = e.settings) == null ? void 0 : d.fieldType) == null ? void 0 : s.toLocaleLowerCase()) ?? ((l = e.label) == null ? void 0 : l.toLocaleLowerCase()) ?? void 0,
    onChange: (xe) => i({ siteFormFieldId: e.siteFormFieldId, value: xe })
  };
  switch (e.type) {
    case A.ENTITY_NAME:
    case A.ENTITY_FIELD:
      switch ((c = e.settings) == null ? void 0 : c.fieldType) {
        case Z.DATE:
          return /* @__PURE__ */ f(S3, { ...o, value: e.value });
        case Z.SELECT:
        case Z.COLORED_SELECT:
          return /* @__PURE__ */ f(
            en,
            {
              ...o,
              value: e.value,
              options: ((u = e.settings) == null ? void 0 : u.options) ?? []
            }
          );
        case Z.MULTISELECT:
        case Z.COLORED_MULTISELECT:
          return /* @__PURE__ */ f(
            F3,
            {
              ...o,
              options: (($ = e.settings) == null ? void 0 : $.options) ?? [],
              value: e.value
            }
          );
        case Z.SWITCH:
          return /* @__PURE__ */ f(B3, { ...o, value: e.value });
        case Z.PHONE:
          return /* @__PURE__ */ f(D3, { ...o, value: e.value });
        case Z.FILE:
          return /* @__PURE__ */ f(r3, { ...o, value: e.value });
        default:
          return /* @__PURE__ */ f(
            Y3,
            {
              ...o,
              value: e.value,
              type: Ei(
                ((h = e.settings) == null ? void 0 : h.fieldType) ?? null
              ),
              as: ((w = (v = e.settings) == null ? void 0 : v.meta) == null ? void 0 : w.view) === Y1.TEXTAREA ? "textarea" : "input"
            }
          );
      }
    case A.DELIMITER:
      return /* @__PURE__ */ f(O3, {});
    case A.SCHEDULE:
      return ((C = (p = e.settings) == null ? void 0 : p.options) == null ? void 0 : C.length) === 1 ? null : /* @__PURE__ */ f(
        en,
        {
          ...o,
          value: e.value,
          options: ((g = e.settings) == null ? void 0 : g.options) ?? []
        }
      );
    case A.SCHEDULE_PERFORMER:
      return ((H = (L = e.settings) == null ? void 0 : L.options) == null ? void 0 : H.length) === 1 ? null : /* @__PURE__ */ f(
        en,
        {
          ...o,
          disabled: e.disabled,
          isLoading: e.isLoading,
          value: e.value,
          options: ((X = e.settings) == null ? void 0 : X.options) ?? []
        }
      );
    case A.SCHEDULE_DATE:
      return /* @__PURE__ */ f(
        U3,
        {
          ...o,
          isLoading: e.isLoading,
          availableDates: (($e = e.settings) == null ? void 0 : $e.dates) ?? [],
          onMonthChange: a
        }
      );
    case A.SCHEDULE_TIME:
      return /* @__PURE__ */ f(
        _3,
        {
          ...o,
          isLoading: e.isLoading,
          spots: ((Ae = e.settings) == null ? void 0 : Ae.spots) ?? []
        }
      );
    default:
      return null;
  }
}, X3 = "_root_1e236_1", J3 = {
  root: X3
}, Ha = (t) => {
  const { text: e } = t;
  return /* @__PURE__ */ f(
    "p",
    {
      class: P(
        T({
          componentName: "FormTitle",
          blockName: "Root"
        }),
        J3.root
      ),
      children: e
    }
  );
}, Q3 = "_root_e1spk_1", el = "_small_e1spk_33", tl = "_large_e1spk_47", Rn = {
  root: Q3,
  small: el,
  large: tl
}, nl = (t) => {
  const { children: e, sizeVariant: n, ...r } = t;
  return /* @__PURE__ */ f(
    "button",
    {
      className: P(
        T({
          componentName: "SubmitButton",
          blockName: "Root"
        }),
        Rn.root,
        { [Rn.small]: n === K.SMALL },
        { [Rn.large]: n === K.LARGE }
      ),
      ...r,
      type: "submit",
      children: e
    }
  );
}, rl = "_root_10xts_1", al = "_logo_10xts_47", Ln = {
  root: rl,
  "fields-wrapper": "_fields-wrapper_10xts_27",
  logo: al
}, Va = (t) => {
  const {
    siteForm: e,
    companyName: n,
    fieldsModels: r,
    isConsent: a,
    className: i,
    isConsentInvalid: o,
    setIsConsent: d,
    handleSubmitForm: s,
    handleChangeFieldModelValue: l,
    handleChangeDateRange: c
  } = t, u = A2(() => {
    De.sendFormViewEvent(e.code);
  });
  if (!e.design)
    return console.error(
      `${I}: Failed to build workspace form, form design does not exist`
    ), null;
  const $ = e.fieldLabelEnabled ?? !1, h = e.fieldPlaceholderEnabled ?? !1, v = e.design.poweredByLogoEnabled ?? !1;
  return /* @__PURE__ */ f(
    "form",
    {
      ref: u,
      className: P(
        T({
          componentName: "Form",
          blockName: "Root"
        }),
        Ln.root,
        i
      ),
      children: [
        e.title && /* @__PURE__ */ f(Ha, { text: e.title }),
        /* @__PURE__ */ f(
          "div",
          {
            className: P(
              T({ componentName: "Form", blockName: "FieldsWrapper" }),
              Ln["fields-wrapper"]
            ),
            children: r.map((w) => /* @__PURE__ */ f(
              K3,
              {
                fieldModel: w,
                fieldLabelEnabled: $,
                handleChangeDateRange: c,
                fieldPlaceholderEnabled: h,
                handleChangeFieldModelValue: l
              },
              w.siteFormFieldId
            ))
          }
        ),
        e.consent && /* @__PURE__ */ f(
          J2,
          {
            isConsent: a,
            consent: e.consent,
            invalid: o,
            setIsConsent: d
          }
        ),
        /* @__PURE__ */ f(
          nl,
          {
            sizeVariant: e.design.formButtonDesign.buttonSize,
            onClick: s,
            children: e.design.formButtonDesign.buttonText
          }
        ),
        v && /* @__PURE__ */ f(
          "a",
          {
            target: "_blank",
            className: Ln.logo,
            title: `${n} Forms v1.3.3`,
            rel: "noopener noreferrer",
            href: n === "Mywork" ? "https://mywork.app" : n === "Platforma500" ? "https://platforma500.ru" : "https://amwork.com",
            children: n === "Mywork" ? /* @__PURE__ */ f(E2, {}) : n === "Platforma500" ? /* @__PURE__ */ f(T2, {}) : /* @__PURE__ */ f(l2, {})
          }
        )
      ]
    }
  );
}, il = "_root_qybil_53", rr = {
  root: il,
  "built-in-form-wrapper": "_built-in-form-wrapper_qybil_67"
}, ol = "_opened_1kdna_14", Le = {
  "modal-overlay": "_modal-overlay_1kdna_1",
  opened: ol,
  "modal-content-wrapper": "_modal-content-wrapper_1kdna_19",
  "modal-content": "_modal-content_1kdna_19",
  "smaller-bottom-padding": "_smaller-bottom-padding_1kdna_77",
  "modal-close": "_modal-close_1kdna_92"
}, ja = (t) => {
  const {
    isOpen: e,
    children: n,
    contentClassName: r,
    smallerBottomPadding: a,
    contentWrapperClassName: i,
    onClose: o
  } = t, [d, s] = j(!1), [l, { open: c, close: u }] = nr(!1);
  ee(() => {
    e ? (s(!0), setTimeout(() => c(), 10)) : (u(), setTimeout(() => s(!1), 200));
  }, [e, c, u]), ee(() => {
    e ? document.body.style.overflow = "hidden" : document.body.style.overflow = "";
  }, [e]);
  const $ = (h) => h.stopPropagation();
  return d ? Xs(
    /* @__PURE__ */ f(
      "div",
      {
        className: P(
          T({
            componentName: "Modal",
            blockName: "Overlay"
          }),
          // we need this because styles are applied to app root and modal is opened in portal
          rr.root,
          Le["modal-overlay"],
          { [Le.opened]: l }
        ),
        onClick: o,
        children: /* @__PURE__ */ f(
          "article",
          {
            className: P(
              T({
                componentName: "Modal",
                blockName: "ContentWrapper"
              }),
              Le["modal-content-wrapper"],
              { [Le.opened]: l },
              i
            ),
            onClick: $,
            children: [
              /* @__PURE__ */ f(
                "button",
                {
                  type: "button",
                  className: P(
                    T({
                      componentName: "Modal",
                      blockName: "Close"
                    }),
                    Le["modal-close"]
                  ),
                  onClick: o,
                  children: /* @__PURE__ */ f(La, {})
                }
              ),
              /* @__PURE__ */ f(
                "div",
                {
                  className: P(
                    T({
                      componentName: "Modal",
                      blockName: "Content"
                    }),
                    Le["modal-content"],
                    {
                      [Le["smaller-bottom-padding"]]: a,
                      contentClassName: r
                    },
                    r
                  ),
                  children: n
                }
              )
            ]
          }
        )
      }
    ),
    document.body
  ) : null;
}, dl = "_form_1ykwo_1", sl = {
  form: dl
}, ll = (t) => {
  const {
    children: e,
    isModalOpened: n,
    siteForm: r,
    companyName: a,
    openModal: i,
    closeModal: o,
    handleSubmitForm: d,
    ...s
  } = t;
  return /* @__PURE__ */ f(He, { children: [
    /* @__PURE__ */ f(Gs, { onClick: i, sizeVariant: r.design.clientButtonDesign.buttonSize, children: e }),
    /* @__PURE__ */ f(
      ja,
      {
        isOpen: n,
        smallerBottomPadding: r.design.poweredByLogoEnabled,
        onClose: o,
        children: /* @__PURE__ */ f(
          Va,
          {
            ...s,
            siteForm: r,
            className: sl.form,
            companyName: a,
            handleSubmitForm: d
          }
        )
      }
    )
  ] });
}, ul = "_root_a85b5_1", cl = "_content_a85b5_17", Yt = {
  root: ul,
  content: cl,
  "content-wrapper": "_content-wrapper_a85b5_33",
  "gratitude-text": "_gratitude-text_a85b5_71"
}, fl = (t) => {
  const { isOpen: e, gratitude: n, onClose: r } = t;
  return /* @__PURE__ */ f(
    ja,
    {
      isOpen: e,
      contentClassName: Yt.content,
      contentWrapperClassName: Yt["content-wrapper"],
      onClose: r,
      children: /* @__PURE__ */ f(
        "div",
        {
          className: P(
            T({ componentName: "GratitudeModal", blockName: "Root" }),
            Yt.root
          ),
          children: [
            /* @__PURE__ */ f(b2, {}),
            n.header && /* @__PURE__ */ f(Ha, { text: n.header }),
            /* @__PURE__ */ f(
              "p",
              {
                className: P(
                  T({
                    componentName: "GratitudeModal",
                    blockName: "GratitudeText"
                  }),
                  Yt["gratitude-text"]
                ),
                children: n.text
              }
            )
          ]
        }
      )
    }
  );
}, hl = (t) => {
  const {
    code: e,
    baseUrl: n,
    companyName: r,
    appOptions: { isSubmittable: a, multiform: i }
  } = t, [o, d] = j(null), {
    fieldsModels: s,
    setFieldsModels: l,
    handleClearForm: c,
    getFieldModelById: u,
    getFieldModelByType: $,
    setFieldModelById: h
  } = I2(), [v, w] = j(!0), [p, { open: C, close: g }] = nr(!1), [L, H] = j(!1), [X, $e] = j(!1), [Ae, xe] = j(!1), [Ut, Fe] = j(!1), [dt, J] = j(!1), [Re, bn] = j(!1), [Ba, hr] = j(!1), [za, { open: Ga, close: $r }] = nr(!1), { ready: Wa } = R2({ form: o, multiform: i });
  ee(() => (ct.setBaseUrl(n), (async () => {
    var oe, de;
    try {
      w(!0);
      const U = await nt.getSiteForm(e), se = (oe = U.pages) == null ? void 0 : oe[0];
      se && l(Si(se)), d(U), H(((de = U == null ? void 0 : U.consent) == null ? void 0 : de.defaultValue) ?? !1);
    } catch (U) {
      console.error(`${I}: Failed to load workspace form ${e}`, U);
    } finally {
      w(!1);
    }
  })(), () => g()), [e, n, g]);
  const mr = ({ min: ae, max: oe }) => {
    const de = $(A.SCHEDULE_DATE);
    if (!de) {
      console.error(
        `${I}: Failed to change schedule date range: no date field found in models`
      );
      return;
    }
    h(de.id, (U) => ({
      ...U,
      min: ae,
      max: oe
    })), bn(!0);
  };
  L2({
    code: e,
    fieldsModels: s,
    setFieldsModels: l,
    isLoadSpotsQueued: Ba,
    isLoadDatesQueued: Re,
    setFieldModelById: h,
    getFieldModelByType: $,
    setIsLoadSpotsQueued: hr,
    setIsLoadDatesQueued: bn,
    isLoadPerformersQueued: dt,
    setIsLoadPerformersQueued: J,
    areScheduleFieldsInitialized: Ut,
    setAreScheduleFieldsInitialized: Fe
  });
  const pr = ({
    siteFormFieldId: ae,
    value: oe
  }) => {
    var de, U, se;
    l((wn) => {
      const ve = wn.find((Vt) => Vt.siteFormFieldId === ae);
      if (!ve)
        return console.warn(
          `${I}: Failed to update field model value by siteFormFieldId ${ae}, field model was not found`
        ), wn;
      const Ya = ve.value;
      ve.value = oe, ve.isValid = Vs({ value: oe, fieldModel: ve });
      const Ka = wn.map(
        (Vt) => Vt.siteFormFieldId === ae ? ve : Vt
      ), Xa = !Ya || !ve.isValid, Ja = ve.value && ve.isValid;
      return Xa && Ja && De.sendFormFieldEvent({ formCode: e, fieldId: ae }), Ka;
    }), !Ae && (o != null && o.code) && (De.sendFormStartEvent(o.code), xe(!0)), ((de = u(ae)) == null ? void 0 : de.type) === A.SCHEDULE && J(!0), ((U = u(ae)) == null ? void 0 : U.type) === A.SCHEDULE_PERFORMER && bn(!0), ((se = u(ae)) == null ? void 0 : se.type) === A.SCHEDULE_DATE && hr(!0);
  }, Nn = sr();
  ee(() => () => {
    Nn.current && clearTimeout(Nn.current);
  }, []);
  const qa = Ge(
    () => ({
      code: e
    }),
    [e]
  ), _r = async (ae) => {
    var de;
    if (ae.preventDefault(), !a) return;
    if (!o) {
      console.error(`${I}: Failed to submit form, site form was not loaded`);
      return;
    }
    let oe = !0;
    if (l(
      (U) => U.map((se) => (!se.value && se.isRequired && (se.isValid = !1), se.isValid || (oe = !1), se))
    ), L || ($e(!0), oe = !1), !oe) {
      setTimeout(() => {
        const U = document.querySelector(
          `[${At}]`
        );
        U && (U.focus && U.focus(), U.scrollIntoView({ behavior: "auto", block: "center" }));
      });
      return;
    }
    try {
      nt.submitSiteForm({
        code: e,
        dto: tt.fromFieldsModels({
          fields: s,
          analytics: Ci()
        })
      }), $r(), De.sendFormSubmitEvent(o.code), c(), Fe(!1), (de = o.gratitude) != null && de.isEnabled && (C(), Nn.current = setTimeout(() => g(), 2500));
    } catch (U) {
      console.error(`${I}: Failed to submit form`, U);
    }
  };
  if (v || !Wa || !o) return null;
  if (!o.design)
    return console.error(
      `${I}: Failed to build workspace form, form design does not exist`
    ), null;
  const { view: Ht } = o.design.formLayout;
  return [ut.BUILT_IN, ut.MODAL].includes(Ht) || console.log(`Failed to build workspace form, unknown form view ${Ht}`), /* @__PURE__ */ f(B1.Provider, { value: qa, children: /* @__PURE__ */ f(
    "div",
    {
      className: P(T({ componentName: "App", blockName: "Root" }), rr.root),
      children: [
        o.gratitude && /* @__PURE__ */ f(
          fl,
          {
            isOpen: p,
            gratitude: o.gratitude,
            onClose: g
          }
        ),
        Ht === ut.BUILT_IN ? /* @__PURE__ */ f(
          "section",
          {
            className: P(
              T({
                componentName: "App",
                blockName: "BuiltInFormWrapper"
              }),
              rr["built-in-form-wrapper"]
            ),
            children: /* @__PURE__ */ f(
              Va,
              {
                siteForm: o,
                companyName: r,
                fieldsModels: s,
                isConsent: L,
                isConsentInvalid: X,
                setIsConsent: H,
                handleSubmitForm: _r,
                handleChangeDateRange: mr,
                handleChangeFieldModelValue: pr
              }
            )
          }
        ) : Ht === ut.MODAL ? /* @__PURE__ */ f(
          ll,
          {
            siteForm: o,
            isConsent: L,
            companyName: r,
            fieldsModels: s,
            isModalOpened: za,
            isConsentInvalid: X,
            openModal: Ga,
            closeModal: $r,
            setIsConsent: H,
            handleSubmitForm: _r,
            handleChangeDateRange: mr,
            handleChangeFieldModelValue: pr,
            children: o.design.clientButtonDesign.buttonText
          }
        ) : null
      ]
    }
  ) });
}, Ee = document.currentScript, $l = ({
  code: t,
  multiform: e
}) => {
  var i;
  if (e)
    return Array.from(
      document.getElementsByClassName(`workspace-form-builder-mount-container-${t}`)
    ).length ? `.workspace-form-builder-mount-container-${t}` : void 0;
  if (Array.from(
    document.getElementsByClassName("workspace-form-builder-mount-container")
  ).length) return ".workspace-form-builder-mount-container";
  if (Array.from(
    document.querySelectorAll("[class^='workspace-form-builder-mount-container-']")
  ).length || !Ee) return;
  const a = document.createElement("div");
  return a.classList.add("workspace-form-builder-mount-container"), (i = Ee.parentNode) == null || i.insertBefore(a, Ee.nextSibling), ".workspace-form-builder-mount-container";
}, Za = ({
  code: t,
  baseUrl: e,
  companyName: n,
  appOptions: r
}) => {
  const a = $l({ code: t, multiform: r.multiform });
  if (!a) return;
  const { render: i } = fi(hl);
  i({
    selector: a,
    defaultProps: {
      code: t,
      baseUrl: e,
      companyName: n,
      appOptions: r
    },
    inline: !1,
    clean: !1
  });
}, ml = (t) => {
  let e = window.location.href;
  const n = () => {
    e !== window.location.href && (e = window.location.href, Za(t));
  }, r = new MutationObserver(n);
  return r.observe(document.body, {
    childList: !0,
    subtree: !0
  }), r;
};
if (Ee) {
  const t = new URL(Ee.src), e = {
    isSubmittable: !0
  }, n = t.searchParams.get("c"), r = t.searchParams.get("b"), a = t.searchParams.get("cn"), i = JSON.parse(
    t.searchParams.get("o") || JSON.stringify(e)
  );
  if (!n)
    console.error(
      `${I}: No code was provided in the script URL. It is essential to build the form. Received: ${Ee.src}, code: ${n}`
    );
  else if (!r)
    console.error(
      `${I}: No baseUrl was provided in the script URL. It is essential to build the form. Received: ${Ee.src}, baseUrl: ${r}`
    );
  else if (!a)
    console.error(
      `${I}: No companyName was provided in the script URL. It is essential to build the form. Received: ${Ee.src}, companyName: ${a}`
    );
  else {
    const o = {
      code: n,
      baseUrl: r,
      companyName: a,
      appOptions: i
    };
    Za(o);
    const d = ml(o);
    window.addEventListener("beforeunload", () => d.disconnect());
  }
}
