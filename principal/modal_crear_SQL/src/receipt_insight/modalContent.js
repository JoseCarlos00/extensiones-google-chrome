import { getButtonCopy } from '../utils/getButtonCopy';
import { ModalCreateHTML } from '../ModaCreateHTML';

const buttonCopy = getButtonCopy().buttonCopyHTML;

export async function getHtmlContent({ sectionContainerClass, modalId }) {
	const contentModal = /*html*/ `<pre class="position-relative">
${buttonCopy}
<code class="language-sql hljs" data-highlighted="yes" style="padding-top: 2px;"><span class="hljs-keyword">UPDATE</span> UOM
<span class="hljs-keyword">SET</span> UOM.conversion_qty = RD.open_qty
<span class="hljs-keyword">FROM</span> Item_unit_of_measure UOM
<span class="hljs-keyword">INNER JOIN</span> RECEIPT_DETAIL RD 
&nbsp;&nbsp;&nbsp;&nbsp;<span class="hljs-keyword">ON</span> UOM.item = RD.item 
&nbsp;&nbsp;&nbsp;&nbsp;<span class="hljs-keyword">AND</span> UOM.company = RD.company
<span class="hljs-keyword">WHERE</span> UOM.sequence = <span class="hljs-number">3</span>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="hljs-keyword">AND</span> RD.open_qty > <span class="hljs-number">0</span>
&nbsp;&nbsp;&nbsp;&nbsp;<span class="hljs-keyword">AND</span> RD.INTERNAL_RECEIPT_NUM = <span class="hljs-string" id="internal_receipt_num">'INTERNAL_RECEIPT_NUMBER'</span>;
</code></pre>
`;

	const modal = new ModalCreateHTML({ sectionContainerClass, modalId });
	const modalHTML = await modal.createModaElement();

	await modal.insertContentModal(contentModal);

	return modalHTML;
}
