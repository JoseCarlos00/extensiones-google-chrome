export class ModalManager {
	constructor({
		modalHandler,
		contentModalHtml,
		modalId,
		sectionContainerClass,
		buttonOpenModal,
		buttonOpenModalId,
		initialTabIndex = 0,
	}) {
		this.modalId = modalId;
		this.sectionContainerClass = sectionContainerClass;
		this.modalElement = null;
		this.buttonOpenModal = buttonOpenModal;
		this.buttonOpenModalId = buttonOpenModalId;
		this.initialTabIndex = initialTabIndex;
		this.btnOpen = null;
		this.btnClose = null;
		this.modalHandler = modalHandler;
		this.contentModalHtml = contentModalHtml;
	}

	async initialize() {
		try {
			await this.insertBtnOpenModal();
			await this.insertModal();
			this.modalFunction();
		} catch (error) {
			console.error('Error al crear el modal:', error);
		}
	}

	async insertBtnOpenModal() {
		return new Promise((resolve) => {
			const ul = document.querySelector('#topNavigationBar > nav > ul.collapsepane.nav.navbar-nav');

			if (!ul) {
				throw new Error('No se encontró el elemento ul');
			}

			if (!(this.buttonOpenModal instanceof Element)) {
				throw new Error('El elemento buttonOpenModal no es un elemento <li> HTML');
			}

			ul.insertAdjacentElement('beforeend', this.buttonOpenModal);

			setTimeout(resolve, 50);
		});
	}

	async insertModal() {
		return new Promise((resolve, reject) => {
			const body = document.querySelector('body');
			const { contentModalHtml } = this;

			if (!body) return reject('No se encontró elemento <body> a insertar el Modal');

			if (!(contentModalHtml instanceof Element)) {
				return reject('[insertModal] contentModalHtml no es un un elemento html');
			}

			body.appendChild(contentModalHtml);
			setTimeout(resolve, 50);
		});
	}

	async modalFunction() {
		try {
			this.modalElement = document.getElementById(this.modalId);
			this.btnOpen = document.getElementById(this.buttonOpenModalId);
			this.btnClose = document.querySelector(`.${this.sectionContainerClass} #${this.modalId} .close`);

			if (!this.modalElement) {
				console.warn(`No se encontró el elemento con id: [${this.modalId}]`);
			}
			if (!this.btnOpen) {
				console.warn(`No se encontró el elemento con id: [${this.buttonOpenModalId}]`);
			}
			if (!this.btnClose) {
				console.warn(
					`No se encontró el elemento con clase: [${this.sectionContainerClass}] y id: [${this.modalId}] y clase close`,
				);
			}

			if (!this.modalElement || !this.btnOpen || !this.btnClose) {
				throw new Error('No se encontraron los elementos necesarios para inicializar el modal');
			}

			// Intanciar y guardar el manegador del Modal
			if (!this.modalHandler) {
				throw new Error('No se proporcionó un manejador de modal.');
			}

			await this.modalHandler.setModalElement(this.modalElement);
			this.setEventListeners();
		} catch (error) {
			console.error('Error al inicializar los eventos del modal:', error);
		}
	}

	setEventListeners() {
		this.btnOpen.addEventListener('click', async () => {
			await this.modalHandler.handleOpenModal();
			this.activateTab(this.initialTabIndex);
		});

		this.btnClose.addEventListener('click', () => {
			this.closeModal();
		});

		window.addEventListener('click', (e) => {
			if (e.target === this.modalElement) {
				this.closeModal();
			}
		});

		window.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && this.modalElement.style.display === 'block') {
				this.closeModal();
			}
		});

		// Event to copy
		const btnCopy = document.querySelector('.btn-copy-code');
		if (btnCopy) {
			btnCopy.addEventListener('click', () => {
				try {
					this.modalHandler.handleCopyToClipBoar();
				} catch (error) {
					console.error('Ha ocurrido un error al ejecutar la acción de copiado');
				}
			});
		}

		this.initEventsTabs();
	}

	initEventsTabs() {
		const tabsContainer = this.modalElement.querySelector('.MuiTabs-container-principal');
		const tabs = tabsContainer?.querySelectorAll('.MuiTabs-list button');

		if (!tabs?.length) return;

		tabs.forEach((tab, index) => {
			tab.addEventListener('click', () => {
				this.activateTab(index);
			});
		});

		this.activateTab(this.initialTabIndex);
	}

	activateTab(index) {
		const tabsContainer = this.modalElement?.querySelector('.MuiTabs-container-principal');
		const tabs = tabsContainer?.querySelectorAll('.MuiTabs-list button');
		const panels = tabsContainer?.querySelectorAll("[role='tabpanel']");
		const indicator = tabsContainer?.querySelector('.MuiTabs-indicator');

		if (!tabsContainer || !tabs?.length || tabs.length !== panels?.length || !indicator) {
			throw new Error('No se encontraron los elementos necesarios para activar el tab');
		}

		if (!Number.isInteger(index) || index < 0 || index >= tabs.length || index >= panels.length) {
			throw new RangeError(`El índice del tab no es válido: ${index}`);
		}

		tabs.forEach((tab, tabIndex) => {
			const isSelected = tabIndex === index;
			tab.classList.toggle('Mui-selected', isSelected);
			tab.setAttribute('aria-selected', String(isSelected));
			tab.tabIndex = isSelected ? 0 : -1;
			panels[tabIndex].hidden = !isSelected;
		});

		const selectedTab = tabs[index];
		indicator.style.left = `${selectedTab.offsetLeft}px`;
		indicator.style.width = `${selectedTab.offsetWidth}px`;
	}

	closeModal() {
		this.modalElement.style.display = 'none';
	}
}
