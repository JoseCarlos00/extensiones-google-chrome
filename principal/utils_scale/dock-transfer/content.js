function handleTransferContainer(httpResponse) {
	if (httpResponse.statusCode == 200) {
		//read success message from server response
		manh.ils.utilities.statusBox.show(httpResponse.responseObject.Message);

		var currentTime = new Date().getTime();
		_processStartTime = '\/Date(' + currentTime + '+0000)\/';

		reInitialize();
	} else {
		var error = httpResponse.responseObject;

		if (error.ErrorType == manh.ils.errorType.toLocation) reInitialize();
		else focusContainerId();

		manh.ils.form.handleError(error.Message);
	}
}
