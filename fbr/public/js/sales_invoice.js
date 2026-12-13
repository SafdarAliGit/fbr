frappe.ui.form.on("Sales Invoice", {
	refresh(frm) {
		calculate_total_weight(frm);
	},
	items_remove(frm) {
		calculate_total_weight(frm);
	},
});

frappe.ui.form.on("Sales Invoice Item", {
	weight(frm) {
		calculate_total_weight(frm);
	},
	items_remove(frm) {
		calculate_total_weight(frm);
	},
});

function calculate_total_weight(frm) {
	if (frm.doc.docstatus !== 0) return;
	const total = (frm.doc.items || []).reduce((sum, row) => sum + flt(row.weight), 0);
	if (flt(frm.doc.custom_total_weight) !== total) {
		frm.set_value("custom_total_weight", total);
	}
}
