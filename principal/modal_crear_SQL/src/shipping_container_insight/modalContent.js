import { TabsComponent } from "../TabsComponent";
import { ModalCreateHTML } from "../ModaCreateHTML";

export async function getHtmlContent({ sectionContainerClass, modalId }) {
	const modal = new ModalCreateHTML({ sectionContainerClass, modalId, widthContent: '1200px' });
	const modalHTML = await modal.createModaElement();

	const tabs = [
		{ tab: 'Cambio de Contenedor', content: contentModal },
		{ tab: 'Cambio de Status', content: contentModalSts },
		{ tab: 'Ajuste Positivo', content: contentModalAjtPositive },
	];

	const tabsContainer = TabsComponent.getTabs({ tabs });

	await modal.insertContentModal(tabsContainer);

	return modalHTML;
}
