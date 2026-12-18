import { getButtonCopy } from '../utils/getButtonCopy';
import { ModalCreateHTML } from '../ModaCreateHTML';

const buttonCopy = getButtonCopy().buttonCopyHTML;

export async function getHtmlContent({ sectionContainerClass, modalId }) {
	const contentModal = /*html*/ `
  <pre class="position-relative">${buttonCopy}
    <code class="language-sql hljs" data-highlighted="yes"><span class="hljs-keyword">UPDATE</span> shipment_detail
    <span class="hljs-keyword">SET</span> 
      status1 <span class="hljs-operator">=</span> <span class="hljs-number input" id="status1" contenteditable="true"></span>
  <span class="hljs-keyword">WHERE</span> internal_shipment_line_num 
    <span class="hljs-keyword">IN</span> (<span class="hljs-string" id="internal_shipment_line_num" contenteditable="true"></span>
    );</code>
  </pre>
  `;

	const modal = new ModalCreateHTML({ sectionContainerClass, modalId });
	const modalHTML = await modal.createModaElement();

	await modal.insertContentModal(contentModal);

	return modalHTML;
}
