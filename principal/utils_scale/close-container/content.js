let _uriPrintDefaultDocs;
let _currentInternalContainerNumber;
let _currentStatusContainer;

/** Métodos ILS SCALE */
function handleGetContainer(httpResponse) {
	_containerExists = false;
	if (httpResponse.statusCode == 200) {
		_wgtObj.value = manh.ils.utilities.valueFormatter.formatNumber(
			httpResponse.responseObject.weight,
			manh.ils.clientSession.weightDecimalPosition,
		);
		_approximateWeightObj.value = _wgtObj.value;
		_originalWeightObj.value = httpResponse.responseObject.weight;
		_wgtObj.focus();
		_wgtObj.select();
		_containerExists = true;
		_currentInternalContainerNumber = httpResponse.responseObject.internalContainerNumber; // new line added to store the current internal container number
		_currentStatusContainer = httpResponse.responseObject.status; // new line added to store the current container status
	} else {
		alert(httpResponse.responseObject.Message);
		resetFields();
	}
}

function resetFields() {
	_lstRetrContId = '';
	_contIdObj.value = '';
	_wgtObj.value = '';
	_currentInternalContainerNumber = ''; // new line added to reset the current internal container number
	_uriPrintDefaultDocs = ''; // new line added to reset the URI for printing default documents
	_currentStatusContainer = ''; // new line added to reset the current container status
	_containerExists = false;
	_suppressZeroWeightValidation = false;
	_suppressWeightToleranceValidation = false;
	_suppressRemanifestFedExContainerValidation = false;
	_suppressVasConfirmationValidation = false;
	setTimeout(function () {
		_contIdObj.focus();
	}, 10);
	setReturnVal(false);
}
/** END */

document.querySelector('#wrapper').style.position = 'relative';

const buttonReprint = document.createElement('input');
buttonReprint.id = 'buttonReprint';
buttonReprint.type = 'button';
buttonReprint.value = 'Reprint';
buttonReprint.className = 'button';

const buttonsE = document.querySelector('#wrapper > div.buttons');
buttonsE.style.width = 'max-content';
buttonsE.appendChild(buttonReprint);

buttonReprint.addEventListener('click', function () {
	if (_currentStatusContainer <= 401) {
		alert('Container is not closed. Cannot reprint documents.');
		return;
	}

	if (_currentInternalContainerNumber) {
		handleReprint();
	} else {
		alert('No container selected to reprint documents.');
	}
});

function handleReprint() {
	var offset = new Date().getTimezoneOffset() * -60000;
	var dateTime = new Date().getTime();
	var pro = dateTime - offset;

	_uriPrintDefaultDocs = `/general/scaleapi/PrintApi?internalNum=${_currentInternalContainerNumber}&printProcess=80&_=${pro}`;

	console.log('Utils SCALE: Starting PrintApi GET.');
	try {
		_httpRequest.performGet(_uriPrintDefaultDocs, function (httpResponse) {
			var statusCode = httpResponse && httpResponse.statusCode;
			console.log('Utils SCALE: PrintApi callback invoked. statusCode=' + statusCode);

			if (statusCode == 200) {
				showMessage(httpResponse);
			} else {
				var message = httpResponse && httpResponse.responseObject && httpResponse.responseObject.Message;
				console.error('Utils SCALE: PrintApi returned a non-200 response.');
				alert(message || 'The reprint request failed. Check the server response.');
			}
		});
	} catch (error) {
		console.error('Utils SCALE: PrintApi performGet threw an error.', error);
		alert('Could not start the reprint request. Check the application logs.');
	}
}

function showMessage(httpResponse) {
	var message = httpResponse && httpResponse.responseObject && httpResponse.responseObject.Message;
	if (typeof message !== 'string' || !message.trim()) {
		console.error('Utils SCALE: Reprint response did not include a message.');
		alert('Reprint completed, but the server did not return a message.');
		return;
	}

	var statusBox = window.manh && window.manh.ils && window.manh.ils.utilities && window.manh.ils.utilities.statusBox;
	if (statusBox && typeof statusBox.show === 'function') {
		try {
			console.log('Utils SCALE: Displaying the reprint message in the status box.');
			personalizeStatusBox(message);
			return;
		} catch (error) {
			console.error('Utils SCALE: Could not display the reprint message in the status box.', error);
		}
	} else {
		console.error('Utils SCALE: Status box is unavailable; using an alert for the reprint message.');
	}

	alert(message);
}

function personalizeStatusBox(message) {
	var sb = document.createElement('div');
	sb.setAttribute('id', 'statusBox');
	sb.style.position = 'absolute';
	sb.style.bottom = '-20px';
	sb.innerHTML = message;

	$('#wrapper').append(sb);
	manh.ils.form.registerEvent('document', 'keydown', manh.ils.utilities.statusBox.hide);
	manh.ils.form.registerEvent('document', 'mousedown', manh.ils.utilities.statusBox.hide);
}
