import { TabsComponent } from '../TabsComponent';
import { ModalCreateHTML } from '../ModaCreateHTML';
import { contentModalAjtPositive } from './content/adjustmentPositive';
import { contentModalWorkUnit } from './content/updateWorkUnit';

export async function getHtmlContent({ sectionContainerClass, modalId }) {
	const modal = new ModalCreateHTML({ sectionContainerClass, modalId, widthContent: '650px' });
	const modalHTML = await modal.createModaElement();

	const tabs = [
		{ tab: 'Ajuste Positivo', content: contentModalAjtPositive },
		{ tab: 'Actualizar Work Unit', content: contentModalWorkUnit },
	];

	const tabsContainer = TabsComponent.getTabs({ tabs });

	await modal.insertContentModal(tabsContainer);

	return modalHTML;
}
