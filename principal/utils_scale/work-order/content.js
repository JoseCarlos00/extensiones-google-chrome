(() => {
	const validFromLocs = ['PREPACK-01', 'ASCENSOR'];

	const FORM1 = document.forms.namedItem('FORM1');
	const TRANSCONTID = FORM1?.elements.namedItem('TRANSCONTID');

	if (FORM1 && TRANSCONTID instanceof HTMLInputElement) {
		const isValidTRANSCONTID = () => /^FMA\d{10}$/.test(TRANSCONTID.value.trim());

		const rejectInvalidTRANSCONTID = (event) => {
			event?.preventDefault();
			event?.stopImmediatePropagation();
			alert('LPN no valido.');
			
			if (TRANSCONTID.value.trim() !== '') TRANSCONTID.select();
			TRANSCONTID.focus();
		};
		const validateBeforeRejectingTRANSCONTID = () => {
			if (
				typeof window.ValidateEditBoxValue === 'function' &&
				!window.ValidateEditBoxValue(0)
			) {
				return false;
			}
			if (
				typeof window.valSpecialFields === 'function' &&
				!window.valSpecialFields()
			) {
				return false;
			}
			return typeof window.valQty !== 'function' || window.valQty();
		};
		const pageSubmitForm = window.submitForm;

		if (typeof pageSubmitForm === 'function') {
			window.submitForm = function (...args) {
				if (!isValidTRANSCONTID()) {
					rejectInvalidTRANSCONTID();
					return false;
				}
				return pageSubmitForm.apply(this, args);
			};
		}

		FORM1.addEventListener(
			'submit',
			(event) => {
				if (!isValidTRANSCONTID()) {
					rejectInvalidTRANSCONTID(event);
				}
			},
			true,
		);

		document.addEventListener(
			'keydown',
			(event) => {
				const target = event.target;
				const enterPressed =
					event.key === 'Enter' || event.key === 'LineFeed' || event.keyCode === 13 || event.keyCode === 10;

				if (
					enterPressed &&
					target instanceof HTMLInputElement &&
					target.form === FORM1 &&
					target.type !== 'button' &&
					target.type !== 'reset' &&
					!isValidTRANSCONTID()
				) {
					if (target.name === 'itemNum' && !validateBeforeRejectingTRANSCONTID()) {
						event.preventDefault();
						event.stopImmediatePropagation();
						return;
					}

					rejectInvalidTRANSCONTID(event);
				}
			},
			true,
		);
	}

	const FORM_LOC = document?.FORM1?.loc;
	const HIDDENFROMLOC = document?.getElementById('HIDDENFROMLOC');

	const FORM_CHECKDIG = document?.FORM1?.CHECKDIG;
	const HIDDENcheckDigit = document?.getElementById('HIDDENcheckDigit');

	// console.log({ FORM_LOC, validFromLocs, FORM_CHECKDIG, HIDDENFROMLOC, HIDDENcheckDigit });

	if (FORM_CHECKDIG && HIDDENcheckDigit && HIDDENcheckDigit.value !== 'ETIQUETADO') {
		console.log('Setting FORM_CHECKDIG value to HIDDENcheckDigit value');
		FORM_CHECKDIG.value = HIDDENcheckDigit.value;
		return;
	}

	if (FORM_LOC && HIDDENFROMLOC && validFromLocs.includes(HIDDENFROMLOC.value)) {
		console.log('Setting FORM_LOC value to HIDDENFROMLOC value');
		FORM_LOC.value = HIDDENFROMLOC.value;
		return;
	}
})();
