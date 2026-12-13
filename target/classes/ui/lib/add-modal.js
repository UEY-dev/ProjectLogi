(function () {
  var SCHEMAS = {
    warehouse: {
      title: 'New Warehouse', sub: 'Warehouse class', submit: 'Add Warehouse', java: 'addWarehouse',
      fields: [
        { key: 'warehouseId', label: 'Warehouse ID', type: 'int', hint: 'int' },
        { key: 'name', label: 'Name', type: 'text', hint: 'String' },
        { key: 'location', label: 'Location', type: 'text', hint: 'String' },
        { key: 'capacity', label: 'Capacity', type: 'int', hint: 'int' }
      ]
    },
    product: {
      title: 'New Product', sub: 'Product class', submit: 'Add Product', java: 'addProduct',
      fields: [
        { key: 'productId', label: 'Product ID', type: 'int', hint: 'int' },
        { key: 'name', label: 'Name', type: 'text', hint: 'String' },
        { key: 'price', label: 'Price ($)', type: 'double', hint: 'double' },
        { key: 'quantity', label: 'Quantity', type: 'int', hint: 'int' },
        { key: 'weight', label: 'Weight (kg)', type: 'double', hint: 'double' }
      ]
    },
    vehicle: {
      title: 'New Vehicle', sub: 'Vehicle class', submit: 'Add Vehicle', java: 'addVehicle',
      fields: [
        { key: 'vehicleId', label: 'Vehicle ID', type: 'int', hint: 'int' },
        { key: 'vehicleType', label: 'Vehicle type', type: 'select', options: ['Truck', 'Ship', 'Plane'], hint: 'String' },
        { key: 'capacity', label: 'Capacity (t)', type: 'double', hint: 'double' },
        { key: 'currentLocation', label: 'Current location', type: 'text', hint: 'String' },
        { key: 'available', label: 'Available', type: 'bool', hint: 'boolean' }
      ]
    },
    shipment: {
      title: 'New Shipment', sub: 'Shipment class', submit: 'Create Shipment', java: 'addShipment',
      fields: [
        { key: 'shipmentId', label: 'Shipment ID', type: 'int', hint: 'int' },
        { key: 'origin', label: 'Origin', type: 'text', hint: 'String' },
        { key: 'destination', label: 'Destination', type: 'text', hint: 'String' },
        { key: 'status', label: 'Status', type: 'select', options: ['Preparing', 'In Transit', 'Delivered'], hint: 'String' },
        { key: 'totalWeight', label: 'Total weight (kg)', type: 'double', hint: 'double' }
      ]
    }
  };

  var css = '' +
    '#am-overlay{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(17,24,39,.45);display:none;align-items:center;justify-content:center;z-index:99999;font-family:Inter,Arial,sans-serif}' +
    '#am-overlay.am-open{display:flex}' +
    '#am-box{width:460px;max-width:92%;max-height:92%;overflow:auto;background:#fff;border-radius:20px;padding:26px;box-shadow:0 24px 60px rgba(15,23,42,.28)}' +
    '.am-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px}' +
    '.am-title{margin:0;font-size:22px;font-weight:600;letter-spacing:-.02em;color:#111827}' +
    '.am-sub{margin-top:4px;font-size:12px;color:#5A6478}' +
    '.am-x{width:36px;height:36px;border:0;border-radius:10px;background:#DCE5F0;color:#1D2A41;font-size:18px;cursor:pointer}' +
    '.am-field{display:block;margin-bottom:14px;font-size:13px;color:#5A6478}' +
    '.am-field span.am-t{display:block;margin-bottom:6px}' +
    '.am-field em{font-style:normal;font-size:11px;color:#8A93A6;margin-left:6px}' +
    '.am-in{width:100%;height:44px;box-sizing:border-box;padding:0 12px;border:1px solid #E4EAF3;border-radius:12px;background:#EEF2F8;font-size:14px;color:#111827;font-family:inherit}' +
    '.am-in:focus{outline:2px solid #FF8A4B;outline-offset:0;background:#fff}' +
    '.am-in.am-bad{border-color:#DC2626;background:#FEF2F2}' +
    '.am-err{display:none;margin-top:5px;font-size:12px;color:#DC2626}' +
    '.am-seg{display:flex;gap:8px}' +
    '.am-seg button{flex:1;height:44px;border:0;border-radius:12px;background:#DCE5F0;color:#1D2A41;font-size:14px;font-weight:500;cursor:pointer;font-family:inherit}' +
    '.am-seg button.am-on{background:#1D2A41;color:#fff;font-weight:600}' +
    '.am-actions{display:flex;gap:10px;margin-top:20px}' +
    '.am-actions button{height:46px;border:0;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit}' +
    '.am-cancel{flex:1;background:#DCE5F0;color:#1D2A41}' +
    '.am-ok{flex:2;background:#1D2A41;color:#fff}' +
    '#am-toast{position:fixed;right:24px;bottom:24px;background:#1D2A41;color:#fff;padding:12px 18px;border-radius:12px;font:600 14px Inter,Arial,sans-serif;z-index:100000;display:none}';

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var overlay, box, state;

  function ensure() {
    if (overlay) return;
    var st = document.createElement('style'); st.appendChild(document.createTextNode(css)); document.head.appendChild(st);
    overlay = el('div'); overlay.id = 'am-overlay';
    box = el('div'); box.id = 'am-box';
    overlay.appendChild(box); document.body.appendChild(overlay);
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function (e) { if (e.keyCode === 27) close(); });
    var t = el('div'); t.id = 'am-toast'; document.body.appendChild(t);
  }
  function close() { if (overlay) overlay.className = ''; }
  function toast(msg) {
    var t = document.getElementById('am-toast'); t.textContent = msg; t.style.display = 'block';
    setTimeout(function () { t.style.display = 'none'; }, 2600);
  }

  function open(type) {
    var sc = SCHEMAS[type]; if (!sc) return;
    ensure(); state = {}; box.innerHTML = '';
    var head = el('div', 'am-head'), left = el('div');
    left.appendChild(el('h2', 'am-title', sc.title)); left.appendChild(el('div', 'am-sub', sc.sub));
    var x = el('button', 'am-x', '✕'); x.type = 'button'; x.onclick = close;
    head.appendChild(left); head.appendChild(x); box.appendChild(head);

    var inputs = {};
    sc.fields.forEach(function (f) {
      var wrap = el('label', 'am-field'), t = el('span', 'am-t', f.label);
      t.appendChild(el('em', '', f.hint)); wrap.appendChild(t);
      var inp;
      if (f.type === 'select') {
        inp = el('select', 'am-in');
        f.options.forEach(function (o) { var op = el('option', '', o); op.value = o; inp.appendChild(op); });
      } else if (f.type === 'bool') {
        state[f.key] = true; inp = el('div', 'am-seg');
        var yes = el('button', 'am-on', 'Available'), no = el('button', '', 'Not available');
        yes.type = no.type = 'button';
        yes.onclick = function () { state[f.key] = true; yes.className = 'am-on'; no.className = ''; };
        no.onclick = function () { state[f.key] = false; no.className = 'am-on'; yes.className = ''; };
        inp.appendChild(yes); inp.appendChild(no);
      } else {
        inp = el('input', 'am-in');
        inp.type = f.type === 'text' ? 'text' : 'number';
        if (f.type === 'int') { inp.step = '1'; inp.min = '0'; }
        if (f.type === 'double') { inp.step = 'any'; inp.min = '0'; }
      }
      wrap.appendChild(inp);
      var err = el('div', 'am-err'); wrap.appendChild(err);
      inputs[f.key] = { inp: inp, err: err, f: f };
      box.appendChild(wrap);
    });

    var act = el('div', 'am-actions');
    var cancel = el('button', 'am-cancel', 'Cancel'); cancel.type = 'button'; cancel.onclick = close;
    var ok = el('button', 'am-ok', sc.submit); ok.type = 'button';
    ok.onclick = function () {
      var data = {}, good = true;
      sc.fields.forEach(function (f) {
        var o = inputs[f.key], v;
        o.err.style.display = 'none'; if (o.inp.className.indexOf('am-in') > -1) o.inp.className = o.inp.className.replace(' am-bad', '');
        if (f.type === 'bool') { data[f.key] = state[f.key]; return; }
        v = o.inp.value; var msg = '';
        if (f.type === 'text' || f.type === 'select') { v = v.replace(/^\s+|\s+$/g, ''); if (!v) msg = 'Required'; }
        else {
          if (v === '') msg = 'Required';
          else {
            var n = Number(v);
            if (isNaN(n) || n < 0) msg = 'Enter a valid positive number';
            else if (f.type === 'int' && Math.floor(n) !== n) msg = 'Whole number only';
            else v = n;
          }
        }
        if (msg) { good = false; o.err.textContent = msg; o.err.style.display = 'block'; o.inp.className += ' am-bad'; }
        data[f.key] = v;
      });
      if (!good) return;
      try {
        if (window.javaConnector && typeof window.javaConnector[sc.java] === 'function') {
          var a = []; sc.fields.forEach(function (f) { a.push(data[f.key]); });
          window.javaConnector[sc.java].apply(window.javaConnector, a);
        }
      } catch (e) { window.console && console.log(e); }
      if (typeof window.onItemAdded === 'function') window.onItemAdded(type, data);
      close(); toast(sc.title.replace('New ', '') + ' added');
    };
    act.appendChild(cancel); act.appendChild(ok); box.appendChild(act);
    overlay.className = 'am-open';
    var first = box.querySelector('.am-in'); if (first && first.focus) first.focus();
  }
  window.openAddModal = open;
})();
