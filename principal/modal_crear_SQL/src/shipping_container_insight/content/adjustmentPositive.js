import { getButtonCopy } from '../../utils/getButtonCopy';

const btnCopyAjsPositive = getButtonCopy({ className: 'btn-copy-code-adj-pos' }).buttonCopyHTML;

export const contentModalAjtPositive = `
<pre class="position-relative adjustment-positive">
${btnCopyAjsPositive}
<textarea id="adjustment-positive-form" style="width: 470px; height: 150px; border-color: #c4c3c9; border-radius: 8px; padding: 8px;"></textarea>
</pre>
`;
